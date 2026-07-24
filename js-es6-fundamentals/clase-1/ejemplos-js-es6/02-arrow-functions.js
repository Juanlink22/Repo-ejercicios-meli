// ============================================================
// TEMA 2: ARROW FUNCTIONS
// ============================================================

// ------------------------------------------------------------
// 1. Function tradicional vs arrow function (mismo resultado)
// ------------------------------------------------------------
console.log("--- Function tradicional vs Arrow function ---");

function sumarTradicional(a, b) {
  return a + b;
}

const sumarArrow = (a, b) => a + b;

console.log("Resultado function tradicional:", sumarTradicional(2, 3));
console.log("Resultado arrow function:", sumarArrow(2, 3));

// ------------------------------------------------------------
// 2. Parámetros por defecto
// ------------------------------------------------------------
console.log("\n--- Parámetros por defecto ---");

const saludar = (nombre = "invitado") => `Hola, ${nombre}!`;

console.log("Saludo sin argumento:", saludar());
console.log("Saludo con argumento:", saludar("Julián"));

// ------------------------------------------------------------
// 3. Rest parameters
// ------------------------------------------------------------
console.log("\n--- Rest parameters ---");

const sumarTodos = (...numeros) => numeros.reduce((total, n) => total + n, 0);

console.log("Suma de (1, 2, 3):", sumarTodos(1, 2, 3));
console.log("Suma de (1, 2, 3, 4, 5):", sumarTodos(1, 2, 3, 4, 5));

// ------------------------------------------------------------
// 4. El problema del "this" perdido en function tradicional
// ------------------------------------------------------------
console.log("\n--- El problema de 'this' en callbacks ---");

const contadorRoto = {
  valor: 0,
  incrementar() {
    // "function" tradicional crea su PROPIO "this", que dentro de
    // setTimeout ya NO apunta al objeto "contadorRoto".
    setTimeout(function () {
      this.valor++;
      console.log(
        "Con function tradicional, 'this' no es el objeto. valor:",
        this.valor // undefined++ -> NaN, y no es el valor esperado
      );
    }, 100);
  },
};

const contadorArreglado = {
  valor: 0,
  incrementar() {
    // La arrow function NO tiene su propio "this": usa el "this"
    // del contexto donde fue definida (el método incrementar),
    // que sí apunta a "contadorArreglado".
    setTimeout(() => {
      this.valor++;
      console.log("Con arrow function, 'this' sigue siendo el objeto. valor:", this.valor);
    }, 200);
  },
};

contadorRoto.incrementar();
contadorArreglado.incrementar();
