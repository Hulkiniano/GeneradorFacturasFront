import {
  calcularTotalRecursivo,
  calcularIVA,
  calcularDescuento,
  formatearEUR,
} from "../../utils/facturaUtils/facturas.js";

import styles from "./ResumenEconomico.module.css";

export default function ResumenEconomico({
  lineas, descuentoAplicado, finalizando, onFinalizar
}) {

  const base = calcularTotalRecursivo(lineas);
  const descImporte = calcularDescuento(base, descuentoAplicado);
  const baseConDesc = base - descImporte;
  const iva = calcularIVA(baseConDesc);
  const totalConIva = baseConDesc + iva;

  return (
    <div className="card border-0 shadow-sm">
      <div className={`card-header ${styles.cardHeader}`}>
        Resumen economico
      </div>
      <div className="card-body">
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardLabel}>Base imponible</div>
            <div className={styles.cardValue}>{formatearEUR(base)}</div>
          </div>

          {descuentoAplicado > 0 ? (
            <div className={`${styles.card} ${styles.cardDiscount}`}>
              <div className={styles.cardLabel}>
                Descuento ({descuentoAplicado}%)
              </div>
              <div className={styles.cardValue}>
                - {formatearEUR(descImporte)}
              </div>
            </div>
          ) : (
            <div className={`${styles.card} ${styles.cardEmpty}`}>
              <div className={styles.cardLabel}>Descuento</div>
              <div className={styles.cardValue}>
                {String.fromCharCode(8212)}
              </div>
            </div>
          )}

          <div className={styles.card}>
            <div className={styles.cardLabel}>IVA (21%)</div>
            <div className={`${styles.cardValue} ${styles.ivaValue}`}>
              {formatearEUR(iva)}
            </div>
          </div>

          <div className={`${styles.card} ${styles.cardGrand}`}>
            <div className={styles.cardLabel}>Total con IVA</div>
            <div className={styles.cardValue}>{formatearEUR(totalConIva)}</div>
          </div>
        </div>

        <div className="row">
          <div className="col-12 d-flex justify-content-end">
            <button
              type="button"
              className="btn btn-warning"
              onClick={onFinalizar}
              disabled={finalizando || lineas.length === 0}
            >
              {finalizando ? "Procesando..." : "Finalizar e imprimir factura"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}