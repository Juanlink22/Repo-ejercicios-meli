const titulo = document.querySelector("#titulo");
const descripcion = document.querySelector("#descripcion");
const btnTexto = document.querySelector("#btnTexto");
const btnColor = document.querySelector("#btnColor");
const btnReiniciar = document.querySelector("#btnReiniciar");

btnTexto.addEventListener("click", () => {
  descripcion.textContent= "Tu nuevo texto.";
  // RETO 1:
  // Cambia el texto de la descripcion usando:
  // descripcion.textContent = "Tu nuevo texto";
});

btnColor.addEventListener("click", () => {
  titulo.classList.toggle("titulo-activo");
  // RETO 2:
  // Agrega o quita la clase titulo-activo usando:
  // titulo.classList.toggle("titulo-activo");
});

btnReiniciar.addEventListener("click", () =>{
  descripcion.textContent= "Este texto cambiara cuando uses JavaScript.";

});
