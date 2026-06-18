// parsearLinea
// Recibe: 'Teclado mecanico;2;49.99'
// Devuelve: objeto { id, nombreProducto, cantidad, precioUnitario } o null si el formato es incorrecto
export function parsearLinea(texto) {
  // 1. Limpiamos caracteres no deseados (equivale a replace() en Java)
  const limpio = texto.replace(/EUR/gi, "").replace(",", ".").replace('ñ', ';').trim();

  // 2. Dividimos por ';' (equivale a split(';') en Java)
  const partes = limpio.split(";");

  // 3. Validamos que hay exactamente 3 partes
  if (partes.length !== 3) return null;

  const nombre = partes[0].trim();
  const cantidad = parseInt(partes[1].trim(), 10);
  const precio = parseFloat(partes[2].trim());

  // 4. Validamos que los numeros son validos
  if (!nombre || isNaN(cantidad) || isNaN(precio)) return null;

  // 5. Date.now() genera un id unico para cada linea (necesario para key en React)
  return {
    id: Date.now(),
    nombreProducto: nombre,
    cantidad,
    precioUnitario: precio,
  };
}

// calcularSubtotal
export function calcularSubtotal(linea) {
  return linea.cantidad * linea.precioUnitario;
}

// calcularTotal
export function calcularTotal(lineas) {
  return lineas.reduce((acum, linea) => acum + calcularSubtotal(linea), 0);
}

// calcularTotalRecursivo
// Misma logica que en calcularTotal: caso base + caso recursivo
export function calcularTotalRecursivo(lineas, indice = 0) {
  if (indice >= lineas.length) return 0; // caso base
  return (
    calcularSubtotal(lineas[indice]) +
    calcularTotalRecursivo(lineas, indice + 1)
  );
}

// calcularIVA
export function calcularIVA(base) {
  return base * 0.21;
}

// calcularDescuento
export function calcularDescuento(base, porcentaje) {
  return base * (porcentaje / 100);
}

// ordenarLineas
// IMPORTANTE: [...lineas] crea una copia del array.
// En React nunca mutamos el estado directamente.
export function ordenarLineas(lineas, criterio) {
  const copia = [...lineas];
  switch (criterio) {
    case "precio-desc":
      return copia.sort((a, b) => b.precioUnitario - a.precioUnitario);
    case "precio-asc":
      return copia.sort((a, b) => a.precioUnitario - b.precioUnitario);
    case "nombre-az":
      return copia.sort((a, b) =>
        a.nombreProducto.localeCompare(b.nombreProducto),
      );
    case "nombre-za":
      return copia.sort((a, b) =>
        b.nombreProducto.localeCompare(a.nombreProducto),
      );
    default:
      return copia;
  }
}

// formatearEUR
export function formatearEUR(numero) {
  return (
    numero.toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " EUR"
  );
}
