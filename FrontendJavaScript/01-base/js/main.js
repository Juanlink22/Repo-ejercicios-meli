const mensaje = document.querySelector("#mensaje");
const btnCambiar = document.querySelector("#btnCambiar");
const btnReiniciar = document.querySelector("#btnReiniciar");

const textoInicial = "Haz clic en el boton para cambiar este mensaje.";
const textoNuevo = "Muy bien. JavaScript ya esta funcionando.";

btnCambiar.addEventListener("click", () => {
  mensaje.textContent = textoNuevo;
});

btnReiniciar.addEventListener("click", () => {
  mensaje.textContent = textoInicial;
});
