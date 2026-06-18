import { calcularSubtotal, formatearEUR } from "../../utils/facturaUtils/facturas.js";
import styles from "./TablaLineas.module.css";

// Array de criterios de ordenacion -- fuera del componente para no recrearlo en cada render
const CRITERIOS = [
  { value: "precio-desc", label: "Precio desc" },
  { value: "precio-asc", label: "Precio asc" },
  { value: "nombre-az", label: "Nombre A-Z" },
  { value: "nombre-za", label: "Nombre Z-A" },
];

export default function TablaLineas({
  lineas,
  onEliminarLinea,
  criterioOrden,
  setCriterioOrden,
  onOrdenar,
}) {
  // reduce() para sumar unidades y total bruto -- sin usar el estado
  const totalUnidades = lineas.reduce((acc, l) => acc + l.cantidad, 0);
  const totalBruto = lineas.reduce((acc, l) => acc + calcularSubtotal(l), 0);

  return (
    <div className="card border-0 shadow-sm">
      <div className={`card-header ${styles.cardHeader}`}>
        <span>
          Lineas de la factura
          <span className={`badge bg-primary ${styles.badge}`}>
            {lineas.length}
          </span>
        </span>

        {/* Radio buttons de ordenacion */}
        <div className={styles.sortControls}>
          <span className={styles.sortLabel}>Ordenar por:</span>
          {CRITERIOS.map((c) => (
            <label key={c.value} className={styles.radioOpt}>
              <input
                type="radio"
                name="sort"
                value={c.value}
                checked={criterioOrden === c.value}
                onChange={() => setCriterioOrden(c.value)}
              />
              {c.label}
            </label>
          ))}
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={onOrdenar}
          >
            Aplicar
          </button>
        </div>
      </div>

      <div className="card-body p-0">
        <table
          className={`table table-sm table-hover table-bordered mb-0 ${styles.table}`}
        >
          <thead className={styles.thead}>
            <tr>
              <th>Producto</th>
              <th className={styles.center}>Cantidad</th>
              <th className={styles.right}>Precio unit.</th>
              <th className={styles.right}>Subtotal</th>
              <th className={styles.center}>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {lineas.length === 0 ? (
              <tr>
                <td colSpan={5} className={styles.empty}>
                  No hay lineas. Anade la primera arriba.
                </td>
              </tr>
            ) : (
              // key={l.id} es obligatorio en listas React
              // le dice al DOM que fila cambio, se anadio o elimino
              lineas.map((l) => (
                <tr key={l.id}>
                  <td>{l.nombreProducto}</td>
                  <td className={styles.center}>{l.cantidad}</td>
                  <td className={styles.right}>
                    {formatearEUR(l.precioUnitario)}
                  </td>
                  <td className={`${styles.right} ${styles.subtotal}`}>
                    {formatearEUR(calcularSubtotal(l))}
                  </td>
                  <td className={styles.center}>
                    {/* onClick pasa el id al handler del padre */}
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onEliminarLinea(l.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {lineas.length > 0 && (
            <tfoot>
              <tr>
                <td colSpan={2} className={styles.footerLabel}>
                  {totalUnidades} unidades en total
                </td>
                <td />
                <td className={`${styles.right} ${styles.footerTotal}`}>
                  {formatearEUR(totalBruto)}
                </td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
