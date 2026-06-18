import styles from "./DatosFactura.module.css";

export default function DatosFactura({
  facturaNum,
  descuento,
  setDescuento,
  onAplicarDescuento,
  descuentoAplicado,
  notas,
  setNotas,
  onNuevaFactura,
  onImprimir,
}) {
  return (
    <div className="card border-0 shadow-sm">
      <div className={`card-header ${styles.cardHeader}`}>
        Datos de la factura
      </div>
      <div className="card-body">
        <div className={styles.row}>
          {/* Numero de factura -- solo lectura */}
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Numero de factura</label>
            <div className={styles.fieldInline}>
              {/* padStart(4,'0') formatea: 1 -> '0001' */}
              <input
                className={`form-control form-control-sm ${styles.inputNarrow}`}
                value={`FAC-${String(facturaNum).padStart(4, "0")}`}
                readOnly
              />
              <span className="badge bg-primary">auto</span>
            </div>
          </div>

          {/* Descuento con boton Aplicar */}
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Descuento global (%)</label>
            <div className={styles.fieldInline}>
              <input
                className={`form-control form-control-sm ${styles.inputXnarrow}`}
                type="number"
                min="0"
                max="100"
                value={descuento}
                onChange={(e) => setDescuento(Number(e.target.value))}
              />
              {descuentoAplicado > 0 && (
                <span className={styles.descBadge}>-{descuentoAplicado}%</span>
              )}
              <button
                className="btn btn-success btn-sm"
                onClick={onAplicarDescuento}
              >
                Aplicar
              </button>
            </div>
          </div>

          {/* Notas */}
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Notas / observaciones</label>
            <input
              className={`form-control form-control-sm ${styles.inputWide}`}
              placeholder="Ej: Pago a 30 dias..."
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
            />
          </div>

          {/* Botones de accion */}
          <div className={styles.actions}>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={onImprimir}
            >
              Imprimir
            </button>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={onNuevaFactura}
            >
              + Nueva factura
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
