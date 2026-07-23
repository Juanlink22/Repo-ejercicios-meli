// ============================================================
// TEMA 1: SCOPE - var vs let vs const
// ============================================================

// ------------------------------------------------------------
// 1. El bug clásico: var dentro de un loop con setTimeout
// ------------------------------------------------------------
// "var" no tiene scope de bloque, tiene scope de función.
// Cuando el setTimeout se ejecuta (después de que el loop terminó),
// la variable "i" ya vale 3 para las 3 callbacks, porque es
// LA MISMA variable compartida por todas las iteraciones.
console.log("--- Bug clásico con var ---");
console.log("Esperado: se imprime '3' tres veces (el mismo valor)");

for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var i:", i);
  }, 100);
}

// ------------------------------------------------------------
// 2. El mismo ejemplo arreglado con let
// ------------------------------------------------------------
// "let" sí tiene scope de bloque: en cada vuelta del loop se crea
// una nueva variable "i", y cada callback "recuerda" la suya propia.
setTimeout(() => {
  console.log("\n--- Mismo ejemplo arreglado con let ---");
  console.log("Esperado: se imprime 0, 1, 2 (cada callback conserva su valor)");

  for (let j = 0; j < 3; j++) {
    setTimeout(() => {
      console.log("let j:", j);
    }, 100);
  }
}, 500);

// ------------------------------------------------------------
// 3. var vs let vs const: reasignación y scope de bloque vs función
// ------------------------------------------------------------
setTimeout(() => {
  console.log("\n--- Reasignación: var y let permiten, const no ---");

  var a = 1;
  a = 2;
  console.log("var a reasignada:", a); // 2, sin problema

  let b = 1;
  b = 2;
  console.log("let b reasignada:", b); // 2, sin problema

  const c = 1;
  try {
    c = 2; // Esto lanza un TypeError
  } catch (error) {
    console.log("const c no se puede reasignar. Error:", error.message);
  }

  console.log("\n--- Scope de bloque (let/const) vs scope de función (var) ---");

  if (true) {
    var varEnBloque = "soy var, escapo del bloque";
    let letEnBloque = "soy let, muero al cerrar el bloque";
    const constEnBloque = "soy const, muero al cerrar el bloque";
    console.log("Dentro del bloque:", varEnBloque, "/", letEnBloque, "/", constEnBloque);
  }

  // "var" sigue existiendo fuera del bloque if
  console.log("Fuera del bloque, varEnBloque SÍ existe:", varEnBloque);

  // "let" y "const" ya no existen fuera del bloque -> ReferenceError
  try {
    console.log(letEnBloque);
    console.log(constEnBloque);
  } catch (error) {
    console.log("Fuera del bloque, letEnBloque NO existe. Error:", error.message);
  }
}, 1000);
