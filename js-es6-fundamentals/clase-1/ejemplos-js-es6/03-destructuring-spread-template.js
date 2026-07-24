// ============================================================
// TEMA 3: DESTRUCTURING, SPREAD, REST Y TEMPLATE LITERALS
// ============================================================

// ------------------------------------------------------------
// 1. Destructuring de objeto (incluyendo anidado)
// ------------------------------------------------------------
console.log("--- Destructuring de objeto ---");

const usuario = {
  nombre: "Ana",
  edad: 28,
  direccion: {
    ciudad: "Buenos Aires",
    pais: "Argentina",
  },
};

const { nombre, edad } = usuario;
console.log("nombre extraído:", nombre);
console.log("edad extraída:", edad);

// Destructuring anidado: extraemos "ciudad" desde "direccion"
const {
  direccion: { ciudad, pais },
} = usuario;
console.log("ciudad extraída (anidado):", ciudad);
console.log("pais extraído (anidado):", pais);

// ------------------------------------------------------------
// 2. Destructuring de array (incluyendo skip de elementos)
// ------------------------------------------------------------
console.log("\n--- Destructuring de array ---");

const colores = ["rojo", "verde", "azul", "amarillo"];

const [primero, segundo] = colores;
console.log("primero:", primero, "| segundo:", segundo);

// La coma vacía "salta" el elemento en esa posición (verde se ignora)
const [uno, , tres] = colores;
console.log("uno:", uno, "| tres (saltando el segundo):", tres);

// ------------------------------------------------------------
// 3. Template literals: interpolación de variables y expresiones
// ------------------------------------------------------------
console.log("\n--- Template literals ---");

const precio = 100;
const cantidad = 3;

console.log(`El usuario ${nombre} tiene ${edad} años.`);
console.log(`Total: ${precio} x ${cantidad} = ${precio * cantidad}`); // expresión dentro del template

// ------------------------------------------------------------
// 4. Spread operator: copiar objetos y arrays sin mutar el original
// ------------------------------------------------------------
console.log("\n--- Spread operator (copias sin mutar) ---");

const usuarioOriginal = { nombre: "Carlos", activo: true };
const usuarioCopia = { ...usuarioOriginal, activo: false }; // copia y sobrescribe "activo"

console.log("Objeto original (sin mutar):", usuarioOriginal);
console.log("Copia modificada:", usuarioCopia);

const numerosOriginal = [1, 2, 3];
const numerosCopia = [...numerosOriginal, 4, 5]; // copia y agrega elementos

console.log("Array original (sin mutar):", numerosOriginal);
console.log("Copia extendida:", numerosCopia);

// ------------------------------------------------------------
// 5. Rest operator: agrupar el resto de los elementos
// ------------------------------------------------------------
console.log("\n--- Rest operator ---");

const { nombre: nombrePrincipal, ...restoDeDatos } = usuario;
console.log("nombre separado:", nombrePrincipal);
console.log("resto de las propiedades:", restoDeDatos);

const [ganador, ...restoDeColores] = colores;
console.log("ganador:", ganador);
console.log("resto de los colores:", restoDeColores);
