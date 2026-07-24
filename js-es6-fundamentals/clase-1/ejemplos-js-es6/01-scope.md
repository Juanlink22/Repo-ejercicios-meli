# 01-scope.js — Explicación

Notas de apoyo para explicar en vivo el archivo [01-scope.js](01-scope.js).

## 1. El bug clásico: `var` en un loop con `setTimeout`

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var i:", i);
  }, 100);
}
```

Esto imprime `3, 3, 3` en vez de `0, 1, 2`. Hay dos cosas que pasan juntas:

### a) `var` no tiene scope de bloque

Con `var` existe **una sola variable `i`**, compartida por todo el loop (scope de función, no de bloque). No se crea una `i` nueva en cada vuelta — es la misma casilla de memoria todo el tiempo.

### b) El loop termina ANTES de que corra cualquier callback

`setTimeout` no pausa el código: agenda la función para más adelante y sigue. JavaScript es de un solo hilo, así que mientras el `for` corre, nada más puede ejecutarse. Orden real:

```
Vuelta 1: i=0 → se agenda el setTimeout #1 (todavía no corre)
Vuelta 2: i=1 → se agenda el setTimeout #2 (todavía no corre)
Vuelta 3: i=2 → se agenda el setTimeout #3 (todavía no corre)
i++ → i=3 → condición i<3 falla → el for TERMINA
... pasan ~100ms ...
Recién ahora se ejecutan los 3 callbacks, uno por uno
```

El `for` completo corre en microsegundos, de forma síncrona. Cuando finalmente se ejecutan los callbacks, todos leen el valor que `i` tiene **en ese momento** — y ya es `3`.

### ¿Y si aumento el delay del setTimeout?

No cambia nada, y esa es la parte contraintuitiva. El problema no es de velocidad, es estructural: **el loop siempre termina por completo antes de que corra el primer callback**, sea el delay `0`, `100` o `5000`ms. Incluso con `setTimeout(fn, 0)` el resultado sigue siendo `3, 3, 3`, porque igual se manda al final de la cola, después de que termine todo el código síncrono pendiente (las 3 vueltas del loop).

## 2. La solución moderna: `let`

```js
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j:", j), 100);
}
```

`let` sí tiene **scope de bloque**: en cada vuelta del `for` se crea una variable `j` nueva e independiente. Cada callback queda "atado" (closure) a su propia `j`, no a una compartida. Por eso, al ejecutarse, cada uno recuerda el valor que tenía en su propia vuelta: `0`, `1`, `2`.

## 3. La solución clásica (pre-ES6): IIFE

Antes de que existiera `let`, se arreglaba con `var` usando una función que se invoca inmediatamente (IIFE) para crear un scope nuevo en cada vuelta:

```js
for (var i = 0; i < 3; i++) {
  (function (valorCapturado) {
    setTimeout(() => {
      console.log("var i (con IIFE):", valorCapturado);
    }, 100);
  })(i); // le pasamos el valor ACTUAL de i en esta vuelta
}
```

Por qué funciona:

- La IIFE se ejecuta **inmediatamente y de forma síncrona** en cada vuelta, mientras `i` todavía tiene el valor correcto de esa iteración.
- Al invocarla con `(i)`, el valor de `i` en ese instante se **copia** dentro del parámetro `valorCapturado`.
- Cada llamada crea su **propio scope de función**, con su propia copia de `valorCapturado`, independiente de las otras vueltas.
- El `setTimeout` de adentro hace closure sobre `valorCapturado` (distinto en cada vuelta), no sobre la `i` compartida del loop.

Resultado: imprime `0, 1, 2`, igual que con `let`.

**Idea central:** para que cada iteración "recuerde" su propio valor, necesita su **propia variable/copia**, en vez de compartir una sola. `let` lo da gratis (scope de bloque); con `var` había que fabricarlo a mano con una función que capture el valor por parámetro.

## 4. `var` vs `let` vs `const`: reasignación

- `var` y `let` permiten reasignación (`a = 2`).
- `const` no permite reasignación: lanza `TypeError: Assignment to constant variable.`

## 5. Scope de bloque vs scope de función

```js
if (true) {
  var varEnBloque = "...";   // escapa del bloque
  let letEnBloque = "...";   // muere al cerrar el bloque
  const constEnBloque = "..."; // muere al cerrar el bloque
}
```

- `var` tiene scope de **función** (o global): sigue existiendo fuera del `if`.
- `let` y `const` tienen scope de **bloque**: dejan de existir al cerrarse el `{ }` y acceder a ellas afuera lanza `ReferenceError`.
