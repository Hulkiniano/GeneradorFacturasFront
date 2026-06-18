import { useState } from "react";
import { ordenarLineas } from "./utils/facturaUtils/facturas.js";
import { finalizarFactura } from "./services/api";
import DatosFactura from "./components/DatosFactura/DatosFactura.jsx";
import AnadirLinea from "./components/AnadirLinea/AnadirLinea.jsx";
import TablaLineas from "./components/TablaLineas/TablaLineas.jsx";
import ResumenEconomico from "./components/ResumenEconomico/ResumenEconomico.jsx";
import styles from "./App.module.css";

export default function App({ usuario, onLogout }) {
  // Estado
  const [lineas, setLineas] = useState([]);
  const [descuento, setDescuento] = useState(0);

  // descuentoAplicado solo cambia al pulsar el boton Aplicar
  const [descuentoAplicado, setDescuentoAplicado] = useState(0);
  const [notas, setNotas] = useState("");
  const [criterioOrden, setCriterioOrden] = useState("precio-desc");
  const [mensaje, setMensaje] = useState(null);

  // facturaNum emula el contador static de Java
  const [facturaNum, setFacturaNum] = useState(1);

  // Estado sobre la finalización de la factura.
  const [finalizando, setFinalizando] = useState(false);

  // Handlers

  function handleAgregarLinea(nuevaLinea, errorMsg) {
    if (errorMsg) {
      setMensaje({ texto: errorMsg, tipo: "danger" });
      return;
    }
    setLineas((prev) => {
      const existe = prev.find((l) => l.productoId === nuevaLinea.productoId);
      if (existe) {
        return prev.map((l) =>
          l.productoId === nuevaLinea.productoId ? nuevaLinea : l,
        );
      } else {
        return [...prev, nuevaLinea];
      }
    });
    setMensaje({
      texto: `Anadido: ${nuevaLinea.nombreProducto}`,
      tipo: "success",
    });
  }

  function handleEliminarLinea(id) {
    setLineas((prev) => prev.filter((l) => l.id !== id));
    setMensaje(null);
  }

  function handleAplicarDescuento() {
    setDescuentoAplicado(descuento);
    setMensaje({
      texto: `Descuento del ${descuento}% aplicado.`,
      tipo: "info",
    });
  }

  function handleOrdenar() {
    setLineas((prev) => ordenarLineas(prev, criterioOrden));
  }

  function handleNuevaFactura() {
    setLineas([]);
    setDescuento(0);
    setDescuentoAplicado(0);
    setNotas("");
    setMensaje(null);
    setFacturaNum((prev) => prev + 1);
  }

  async function handleFinalizarFactura() {
    if (lineas.length === 0) {
      setMensaje({ texto: "No hay lineas en la factura.", tipo: "danger" });
      return;
    }
    setFinalizando(true);
    try {
      const lineasParaApi = lineas.map((l) => ({
        productoId: l.productoId,
        cantidad: l.cantidad,
        precioUnitario: l.precioUnitario,
      }));
      const resultado = await finalizarFactura(lineasParaApi, descuentoAplicado);
      setMensaje({ texto: resultado.mensaje, tipo: "success" });
      window.print();
      handleNuevaFactura();
    } catch (err) {
      setMensaje({ texto: err.message, tipo: "danger" });
    } finally {
      setFinalizando(false);
    }
  }

  // Render
  return (
    <div className={styles.wrapper}>
      <div className={styles.topbar}>
        <span className={styles.topbarTitle}>Generador de facturas</span>

        <div className={styles.topbarRight}>
          {usuario && (
            <span className={styles.topbarUser}>{usuario.dni}</span>
          )}
          <button className={styles.btnLogout} onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className={styles.content}>
        <DatosFactura
          facturaNum={facturaNum}
          descuento={descuento}
          setDescuento={setDescuento}
          onAplicarDescuento={handleAplicarDescuento}
          descuentoAplicado={descuentoAplicado}
          notas={notas}
          setNotas={setNotas}
          onNuevaFactura={handleNuevaFactura}
          onImprimir={() => window.print()}
        />

        {mensaje && (
          <div
            className={`alert alert-${mensaje.tipo} alert-dismissible py-2 px-3`}
          >
            <small>{mensaje.texto}</small>
            <button
              className="btn-close btn-sm"
              onClick={() => setMensaje(null)}
            />
          </div>
        )}

        <AnadirLinea onAgregarLinea={handleAgregarLinea} lineas={lineas} />

        <TablaLineas
          lineas={lineas}
          onEliminarLinea={handleEliminarLinea}
          criterioOrden={criterioOrden}
          setCriterioOrden={setCriterioOrden}
          onOrdenar={handleOrdenar}
        />

        <ResumenEconomico
          lineas={lineas}
          descuentoAplicado={descuentoAplicado}
          finalizando={finalizando}
          onFinalizar={handleFinalizarFactura}
        />
      </div>
    </div>
  );
}
