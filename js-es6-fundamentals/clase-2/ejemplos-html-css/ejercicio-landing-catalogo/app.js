// ============================================================
// app.js — arma dinámicamente el grid de cards de la landing
// ============================================================
// Depende de catalogo.js, que debe estar cargado ANTES que este archivo
// (ver el <script src="catalogo.js"> en index.html, ubicado antes que
// <script src="app.js">). Por eso podemos usar directamente acá abajo
// las funciones y datos definidos ahí: productosIniciales,
// obtenerDisponibles(), formatearProducto(), etc.

// 1. Filtrar solo los productos con stock disponible (concepto: filter)
const productosDisponibles = obtenerDisponibles(productosIniciales);

// 2. Transformar cada producto disponible en un string de HTML para su card
//    (concepto: map + template literals). Podés usar formatearProducto()
//    para el texto, o armar el template directo con los campos del producto.
const cardsHTML = productosDisponibles.map((producto) => {
  return `
    <article class="card-producto">
      <h3>${producto.nombre}</h3>
      <p class="precio">$${producto.precio}</p>
      <p class="categoria">${producto.categoria}</p>
    </article>
  `;
});

// TODO: Insertar las cards dentro del contenedor del grid usando el DOM.
// Pistas:
//   - Buscar el contenedor con document.querySelector("#grid-productos")
//   - Unir el array cardsHTML en un solo string (cardsHTML.join(""))
//   - Asignar ese string al contenedor con .innerHTML
//   - Alternativa más "manual": recorrer productosDisponibles con un for
//     y usar document.createElement("article") + .append() por cada card
