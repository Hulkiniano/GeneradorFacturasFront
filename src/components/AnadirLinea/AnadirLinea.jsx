import { useState } from "react";
import { buscarProducto } from "../../services/api";
import styles from "./AnadirLinea.module.css";

export default function AnadirLinea({ onAgregarLinea, lineas }) {
  const [idProducto, setIdProducto] = useState("");
  const [cargando, setCargando] = useState(false);

  async function handleAnadir() {
    const id = parseInt(idProducto, 10);

    if (isNaN(id)) {
      onAgregarLinea(null, "El id del producto debe ser un numero entero.");
      return;
    }

    setCargando(true);
    try {
      // 1. Producto ya existente.
      const lineaExistente = lineas.find((l) => l.productoId === id);
      if (lineaExistente) {
        // 2. Si existe, creamos una copia modificada.
        const lineaActualizada = {
          ...lineaExistente,
          cantidad: lineaExistente.cantidad + 1,
        };

        // 3. Enviamos la línea modificada y un flag o aviso de que es una actualización.
        onAgregarLinea(lineaActualizada, null);
      } else {
        const producto = await buscarProducto(id);

        const nuevaLinea = {
          id: Date.now(), // clave unica para React
          productoId: producto.id,
          nombreProducto: producto.nombre,
          cantidad: 1, // siempre 1 por insert
          precioUnitario: producto.precio,
          stockDisponible: producto.stock,
        };

        onAgregarLinea(nuevaLinea, null);
      }

      setIdProducto("");
    } catch (err) {
      onAgregarLinea(null, err.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className={`card-header ${styles.cardHeader}`}>
        Anadir linea por ID de producto
      </div>
      <div className="card-body">
        <div className={styles.row}>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>ID del producto</label>
            <input
              className={`form-control form-control-sm ${styles.inputId}`}
              type="number"
              placeholder="Ej: 1"
              value={idProducto}
              onChange={(e) => setIdProducto(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAnadir()}
              disabled={cargando}
            />
          </div>
          <button
            className={`btn btn-primary btn-sm ${styles.btnAnadir}`}
            onClick={handleAnadir}
            disabled={cargando}
          >
            {cargando ? "Buscando..." : "+ Anadir"}
          </button>
        </div>
        <small className={styles.nota}>
          Introduce el ID del producto. Se anadira 1 unidad por cada insert.
        </small>
      </div>
    </div>
  );
}
