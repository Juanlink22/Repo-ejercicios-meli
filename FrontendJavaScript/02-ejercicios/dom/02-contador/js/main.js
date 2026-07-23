const numero = document.querySelector("#numero");
const btnRestar = document.querySelector("#btnRestar");
const btnReiniciar = document.querySelector("#btnReiniciar");
const btnSumar = document.querySelector("#btnSumar");

let contador = 0;

function actualizarPantalla(){
    if(contador === 0){
  numero.classList.add("minimo");
  }else{
  numero.classList.remove("minimo");
  }
  if(contador === 10){
  numero.classList.add("limite");
  }else{
  numero.classList.remove("limite");
  }
  numero.textContent = contador;
}
actualizarPantalla();

btnSumar.addEventListener("click", () => {
    if (contador < 10){
    contador = contador + 1;
    actualizarPantalla();
  // RETO 1:
  // Suma 1 a la variable contador.
  // Luego muestra el nuevo valor en pantalla.
  }
});

btnRestar.addEventListener("click", () => {
    if(contador > 0){
    contador = contador - 1;
    actualizarPantalla();

  // RETO 2:
  // Resta 1 a la variable contador.
  // Luego muestra el nuevo valor en pantalla.
  }
});

btnReiniciar.addEventListener("click", () => {
    //contador = contador - contador;
    contador = 0;
    actualizarPantalla();
  // RETO 3:
  // Cambia contador a 0.
  // Luego muestra el nuevo valor en pantalla.
});
