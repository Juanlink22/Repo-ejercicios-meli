// ============================================================
// 07-dom-basico.js
// ============================================================

// ------------------------------------------------------------
// 1. querySelector: seleccionar un elemento y reaccionar a un click
// ------------------------------------------------------------
const parrafoDemo = document.querySelector("#parrafo-demo");
const botonCambiarTexto = document.querySelector("#boton-cambiar-texto");

botonCambiarTexto.addEventListener("click", () => {
  parrafoDemo.textContent = "¡Listo, el texto cambió!";
});

// ------------------------------------------------------------
// 2. textContent vs innerHTML
// ------------------------------------------------------------
const conTextContent = document.querySelector("#con-textcontent");
const conInnerHTML = document.querySelector("#con-innerhtml");
const botonComparar = document.querySelector("#boton-comparar");

botonComparar.addEventListener("click", () => {
  const fragmento = "Texto <strong>en negrita</strong>";

  // textContent: pone el string TAL CUAL, como texto plano.
  // Va a mostrar literalmente "Texto <strong>en negrita</strong>" en pantalla.
  conTextContent.textContent = "textContent: " + fragmento;

  // innerHTML: interpreta el HTML. El <strong> se convierte en un
  // elemento real, y el texto se muestra efectivamente en negrita.
  conInnerHTML.innerHTML = "innerHTML: " + fragmento;
});

// ------------------------------------------------------------
// 3. classList.toggle
// ------------------------------------------------------------
const cajaToggle = document.querySelector("#caja-toggle");

cajaToggle.addEventListener("click", () => {
  // Si "activa" no está en la lista de clases, la agrega.
  // Si ya está, la saca. El CSS define cómo se ve la clase "activa".
  cajaToggle.classList.toggle("activa");
});

// ------------------------------------------------------------
// 4. Crear elementos dinámicamente desde un array
//    (mismo patrón que necesitás para el TODO de la landing)
// ------------------------------------------------------------
const frutas = [
  { nombre: "Manzana", emoji: "🍎" },
  { nombre: "Banana", emoji: "🍌" },
  { nombre: "Uva", emoji: "🍇" },
];

const contenedorLista = document.querySelector("#contenedor-lista");
const botonGenerarLista = document.querySelector("#boton-generar-lista");

botonGenerarLista.addEventListener("click", () => {
  // 1. Transformar el array de datos en un array de strings HTML (map)
  const itemsHTML = frutas.map((fruta) => {
    return `<li>${fruta.emoji} ${fruta.nombre}</li>`;
  });

  // 2. Unir todos los strings en uno solo (join) e insertarlos de una vez
  contenedorLista.innerHTML = `<ul>${itemsHTML.join("")}</ul>`;
});
