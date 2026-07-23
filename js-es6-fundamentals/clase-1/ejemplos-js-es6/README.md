# Ejemplos JS ES6+ — Workshop

Demos en vivo de JavaScript ES6+. Cada archivo es independiente y se puede correr por separado con Node.

## Archivos

1. **01-scope.js** — `var` vs `let` vs `const`, scope de bloque vs función, el bug clásico de `var` en loops con `setTimeout`.
   ```
   node 01-scope.js
   ```

2. **02-arrow-functions.js** — function tradicional vs arrow function, parámetros por defecto, rest parameters, y el problema de `this` perdido.
   ```
   node 02-arrow-functions.js
   ```

3. **03-destructuring-spread-template.js** — destructuring de objetos y arrays, template literals, spread y rest operator.
   ```
   node 03-destructuring-spread-template.js
   ```

4. **04-array-methods.js** — `map()`, `filter()`, `reduce()`, `find()`, y comparación con for loop tradicional.
   ```
   node 04-array-methods.js
   ```

5. **05-async-await.js** — simulación de llamada a API, `.then()/.catch()` vs `async/await` + `try/catch`, y `Promise.all()` en paralelo.
   ```
   node 05-async-await.js
   ```

No requieren dependencias externas, solo Node.js.
