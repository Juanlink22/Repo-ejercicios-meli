// ============================================================
// TEMA 4: ARRAY METHODS - map, filter, reduce, find
// ============================================================

// Dataset compartido para todos los ejemplos
const productos = [
  { id: 1, nombre: "Notebook", precio: 800, stock: 5 },
  { id: 2, nombre: "Mouse", precio: 20, stock: 50 },
  { id: 3, nombre: "Teclado", precio: 45, stock: 0 },
  { id: 4, nombre: "Monitor", precio: 300, stock: 8 },
  { id: 5, nombre: "Auriculares", precio: 60, stock: 15 },
];

console.log("--- Dataset original ---");
console.log(productos);

// ------------------------------------------------------------
// 1. map(): transformar los datos (generamos un array nuevo)
// ------------------------------------------------------------
console.log("\n--- map(): solo los nombres ---");
const nombres = productos.map((producto) => producto.nombre);
console.log("Resultado con map:", nombres);

// ------------------------------------------------------------
// 2. filter(): quedarnos solo con los que cumplen una condición
// ------------------------------------------------------------
console.log("\n--- filter(): productos con stock disponible ---");
const conStock = productos.filter((producto) => producto.stock > 0);
console.log("Resultado con filter:", conStock);

// ------------------------------------------------------------
// 3. reduce(): acumular un único valor (suma total del stock)
// ------------------------------------------------------------
console.log("\n--- reduce(): valor total del inventario ---");
const valorTotal = productos.reduce(
  (total, producto) => total + producto.precio * producto.stock,
  0
);
console.log("Resultado con reduce:", valorTotal);

// ------------------------------------------------------------
// 4. find(): buscar el primer elemento que cumple una condición
// ------------------------------------------------------------
console.log("\n--- find(): buscar el producto 'Monitor' ---");
const monitor = productos.find((producto) => producto.nombre === "Monitor");
console.log("Resultado con find:", monitor);

// ------------------------------------------------------------
// 5. Comparación: for loop tradicional vs array methods encadenados
// ------------------------------------------------------------
// Objetivo: nombres (en mayúsculas) de los productos con stock,
// ordenados de más caro a más barato.

console.log("\n--- Con for loop tradicional ---");
const resultadoForLoop = [];
for (let i = 0; i < productos.length; i++) {
  if (productos[i].stock > 0) {
    resultadoForLoop.push(productos[i].nombre.toUpperCase());
  }
}
// El for loop no ordena solo: hace falta un sort aparte
const productosConStockOrdenados = productos
  .filter((p) => p.stock > 0)
  .sort((a, b) => b.precio - a.precio);
const resultadoForLoopOrdenado = [];
for (let i = 0; i < productosConStockOrdenados.length; i++) {
  resultadoForLoopOrdenado.push(productosConStockOrdenados[i].nombre.toUpperCase());
}
console.log("Resultado con for loop:", resultadoForLoopOrdenado);

console.log("\n--- Con array methods encadenados ---");
const resultadoEncadenado = productos
  .filter((producto) => producto.stock > 0)
  .sort((a, b) => b.precio - a.precio)
  .map((producto) => producto.nombre.toUpperCase());
console.log("Resultado con map/filter/sort encadenados:", resultadoEncadenado);
