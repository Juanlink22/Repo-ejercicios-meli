const productos = [
  {
    id: 1,
    nombre: "Teclado",
    precio: 120000,
    stock: 4
  },
  {
    id: 2,
    nombre: "Mouse",
    precio: 80000,
    stock: 0
  },
  {
    id: 3,
    nombre: "Monitor",
    precio: 650000,
    stock: 2
  }
];

function agregarProducto(listaProductos, nuevoProducto) {
  const productos = [...listaProductos, nuevoProducto];

  // RETO 1:
  // Devuelve un array nuevo con todos los productos anteriores
  // y el nuevo producto al final.
  // Pista: usa spread operator.
  return productos;
}

function formatearProducto(producto) {
  const { nombre, precio, stock } = producto;
  // RETO 2:
  // Usa destructuring para sacar nombre, precio y stock.
  // Luego devuelve un texto usando template literal.
  // Ejemplo: "Teclado - $120000 - Stock: 4"
  return `${nombre} - $${precio} - Stock: ${stock}`;
}

function obtenerDisponibles(listaProductos) {
  return listaProductos.filter(producto => producto.stock > 0);
  // RETO 3:
  // Devuelve solo los productos con stock mayor a 0.
  // Pista: usa filter.
}

function calcularValorInventario(listaProductos) {
  return listaProductos.reduce((total, producto) => total + (producto.precio * producto.stock), 0);
  // RETO 4:
  // Suma precio * stock de todos los productos.
  // Pista: usa reduce.

}

function obtenerNombres(listaProductos) {
  return listaProductos.map(producto => producto.nombre);
  // RETO 5:
  // Devuelve un array solo con los nombres.
  // Pista: usa map.
}

function simularFetchProductos() {
  return new Promise((resolve)=>{
      setTimeout(() => {
      resolve(productos);
      }, 1000);
    });
  // RETO 6:
  // Devuelve una Promise que despues de 1 segundo resuelva productos.
  // Pista: usa new Promise, setTimeout y resolve.
}
