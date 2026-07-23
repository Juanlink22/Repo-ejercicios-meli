// ==========================================================
// Workshop JavaScript ES6+ — Catálogo de productos
// ==========================================================
// Completar las 6 funciones siguiendo los comentarios TODO.
// Cada función está pensada para practicar un concepto puntual
// de ES6+ (spread, destructuring, filter, reduce, map, async/await).
// ==========================================================

const productosIniciales = [
  { id: 1, nombre: "Mouse", precio: 8000, categoria: "Periféricos", stock: 15 },
  { id: 2, nombre: "Teclado mecánico", precio: 25000, categoria: "Periféricos", stock: 8 },
  { id: 3, nombre: "Monitor 24\"", precio: 90000, categoria: "Monitores", stock: 0 },
  { id: 4, nombre: "Auriculares", precio: 12000, categoria: "Audio", stock: 20 },
  { id: 5, nombre: "Webcam HD", precio: 15000, categoria: "Periféricos", stock: 0 },
];

// 1. agregarProducto
// Debe devolver un ARRAY NUEVO que contenga todos los productos originales
// más el nuevoProducto agregado al final, sin mutar el array recibido.
// Concepto ES6+: spread operator
function agregarProducto(productos, nuevoProducto) {
  // TODO: usar el operador spread (...) para crear un nuevo array
  // que combine "productos" y "nuevoProducto" sin modificar "productos"
}

// 2. formatearProducto
// Debe devolver un string con el formato: "Mouse - $8000 (Periféricos)"
// Concepto ES6+: destructuring + template literals
function formatearProducto(producto) {
  // TODO: desestructurar "nombre", "precio" y "categoria" del objeto producto
  // y armar el string usando un template literal
}

// 3. obtenerDisponibles
// Debe devolver solo los productos cuyo stock sea mayor a 0.
// Concepto ES6+: Array.prototype.filter
function obtenerDisponibles(productos) {
  // TODO: usar filter() para quedarse solo con los productos con stock > 0
}

// 4. calcularValorInventario
// Debe devolver la suma total de (precio * stock) de todos los productos.
// Concepto ES6+: Array.prototype.reduce
function calcularValorInventario(productos) {
  // TODO: usar reduce() para acumular la suma de precio * stock de cada producto
}

// 5. obtenerNombres
// Debe devolver un array con únicamente los nombres de los productos.
// Concepto ES6+: Array.prototype.map
function obtenerNombres(productos) {
  // TODO: usar map() para transformar el array de productos en un array de nombres
}

// 6. simularFetchProductos / cargarCatalogo
// simularFetchProductos debe devolver una Promise que, luego de 1000ms
// (usando setTimeout), se resuelva con "productosIniciales".
// cargarCatalogo es una función async que debe consumir esa Promise
// con await dentro de un try/catch, y loguear el resultado en consola
// (loguear el error en el catch si algo falla).
// Concepto ES6+: Promise + async/await
function simularFetchProductos() {
  // TODO: devolver "new Promise((resolve, reject) => {...})"
  // y dentro, con setTimeout de 1000ms, resolver con "productosIniciales"
}

async function cargarCatalogo() {
  // TODO: usar try/catch, hacer "await simularFetchProductos()"
  // y loguear el resultado (console.log). Loguear el error en el catch.
}

// --- Área de pruebas ---
// Todo descomentado: a medida que se va completando cada función,
// volver a correr "node catalogo-enunciado.js" y ver cómo el resultado
// pasa de "undefined" al valor real.

console.log("\n1) agregarProducto — agregando un producto nuevo sin mutar el original (spread)");
const nuevoProducto = { id: 6, nombre: "Alfombrilla", precio: 3000, categoria: "Accesorios", stock: 10 };
const productosActualizados = agregarProducto(productosIniciales, nuevoProducto);
console.log("Resultado:", productosActualizados);
console.log("Original sigue intacto:", productosIniciales);

console.log("\n2) formatearProducto — armando el string de un producto (destructuring + template literal)");
console.log("Resultado:", formatearProducto(productosIniciales[0]));

console.log("\n3) obtenerDisponibles — filtrando productos con stock > 0 (filter)");
console.log("Resultado:", obtenerDisponibles(productosIniciales));

console.log("\n4) calcularValorInventario — sumando precio * stock de todo el catálogo (reduce)");
console.log("Resultado:", calcularValorInventario(productosIniciales));

console.log("\n5) obtenerNombres — extrayendo solo los nombres (map)");
console.log("Resultado:", obtenerNombres(productosIniciales));

console.log("\n6) cargarCatalogo — pidiendo el catálogo simulando un fetch de 1000ms (async/await)");
console.log("Esto se imprime ANTES de que llegue la respuesta (await no bloquea)");
cargarCatalogo();
