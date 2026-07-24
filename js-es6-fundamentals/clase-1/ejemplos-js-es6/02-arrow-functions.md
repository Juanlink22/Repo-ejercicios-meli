# 02-arrow-functions.js — Explicación

Notas de apoyo para explicar en vivo el archivo [02-arrow-functions.js](02-arrow-functions.js).

## 1. Parámetros por defecto

```js
const saludar = (nombre = "invitado") => `Hola, ${nombre}!`;
```

### ¿Qué pasa si se saca el valor por defecto?

```js
const saludar = (nombre) => `Hola, ${nombre}!`;

saludar(); // "Hola, undefined!"
```

Si llamás a la función **sin pasar argumentos**, el parámetro toma el valor `undefined` (JS no lanza error por argumentos faltantes, a diferencia de otros lenguajes). El template literal interpola lo que sea que tenga la variable, así que el resultado es literalmente `"Hola, undefined!"`.

El valor por defecto (`= "invitado"`) le da un valor de respaldo **solo cuando el argumento es `undefined`** (no se activa con `null`, `0`, `""` u otros valores "falsy" — dato interesante para profundizar si da el tiempo).

## 2. Rest parameters

```js
const sumarTodos = (...numeros) => numeros.reduce((total, n) => total + n, 0);
```

### ¿Dónde está definido `numeros`?

Se define ahí mismo, en la lista de parámetros: `(...numeros)`. Eso es el **rest parameter** — el `...` le dice a JS "agrupá todos los argumentos que reciba la función en un array llamado `numeros`".

```js
sumarTodos(1, 2, 3);       // numeros = [1, 2, 3]
sumarTodos(1, 2, 3, 4, 5); // numeros = [1, 2, 3, 4, 5]
```

No es magia: `numeros` termina siendo un array común, con la cantidad de elementos que se hayan pasado como argumentos.

### ¿Hay más métodos además de `reduce`?

Sí — como `numeros` es un array común, tiene todos los métodos de array disponibles:

```js
numeros.map(n => n * 2);              // transformar cada elemento
numeros.filter(n => n > 2);           // quedarte con los que cumplen una condición
numeros.find(n => n > 2);             // el primero que cumple una condición
numeros.forEach(n => console.log(n)); // recorrer sin devolver nada nuevo
numeros.sort((a, b) => a - b);        // ordenar
numeros.includes(3);                  // true/false si existe el valor
numeros.some(n => n > 2);             // true si AL MENOS UNO cumple
numeros.every(n => n > 0);            // true si TODOS cumplen
numeros.length;                       // cantidad de elementos (propiedad, no método)
```

Esto conecta directo con [04-array-methods.js](04-array-methods.js), donde se muestran `map`, `filter`, `reduce` y `find` en detalle.

## 3. El objeto `contadorRoto` / `contadorArreglado`

```js
const contadorRoto = {
  valor: 0,
  incrementar() {
    // ...
  },
};
```

### ¿Por qué se define así, con `valor:` y una función?

Es un objeto literal con dos propiedades: una es un dato (`valor`) y la otra es una función asociada al objeto (un **método**).

- `valor: 0` → propiedad normal: `nombre: valor`.
- `incrementar() { ... }` → método, usando **method shorthand** de ES6.

### ¿Por qué no dice `incrementar: function() {...}`?

Antes de ES6, había que escribir:

```js
const contadorViejo = {
  valor: 0,
  incrementar: function () {
    // ...
  },
};
```

ES6 agregó el **method shorthand**: se puede omitir `: function` y escribir directamente el nombre seguido de `()`. Es exactamente lo mismo, más corto.

Una vez definido, el método se llama con `objeto.metodo()`, por ejemplo `contadorRoto.incrementar()`. Dentro del método, `this` hace referencia al objeto que lo llamó (`contadorRoto`), por eso adentro se puede escribir `this.valor`.

### Para quienes vienen de Java

```js
const contadorRoto = {
  valor: 0,
  incrementar() { /* ... */ },
};
```

es parecido a:

```java
class Contador {
  int valor = 0;
  void incrementar() { /* ... */ }
}
Contador contadorRoto = new Contador();
```

pero en JS te salteás la clase: creás el objeto (la "instancia") directamente con `{ }`, sin `new`, sin definir un tipo aparte. `valor` es como el campo de instancia, `incrementar()` es como el método.

La diferencia grosa (y la razón del bug del ejemplo) es que en Java `this` **siempre** apunta a la instancia, sin importar desde dónde se use. En JS, `this` depende de **cómo se llama la función**, no de dónde está escrita — por eso una `function` tradicional dentro de un callback (`setTimeout`) puede "perder" el `this` del objeto, algo que en Java no pasaría nunca. Justamente por eso `contadorArreglado` usa una arrow function dentro del `setTimeout`: la arrow function no tiene `this` propio, así que "hereda" el `this` del método `incrementar` (que sí apunta a `contadorArreglado`).

## 4. ¿Por qué son `const contadorRoto` y `const contadorArreglado`?

`const` no significa "objeto inmutable", significa que **la variable no se puede reasignar a otra cosa**:

```js
const contadorRoto = { valor: 0, incrementar() { /* ... */ } };

contadorRoto = {};       // ❌ Error: Assignment to constant variable.
contadorRoto.valor = 5;  // ✅ esto SÍ funciona
contadorRoto.valor++;    // ✅ esto también
```

`const` congela la **referencia** (la variable siempre apunta al mismo objeto), pero no congela el **contenido** del objeto. Se pueden seguir modificando sus propiedades libremente — que es justo lo que hace `this.valor++` dentro de `incrementar()`.

### Para quienes vienen de Java

Es como declarar una referencia `final`:

```java
final Contador contadorRoto = new Contador();
contadorRoto = new Contador(); // ❌ no compila
contadorRoto.valor++;          // ✅ esto sí, el objeto en sí no es final
```

`final` en Java tampoco hace inmutable al objeto — solo impide reasignar la variable a otra instancia. `const` en JS es el mismo concepto aplicado a `let`/`var`.

Si se quisiera un objeto realmente inmutable en JS (que ni sus propiedades se puedan tocar), haría falta algo extra como `Object.freeze(contadorRoto)` — eso no es lo que hace `const` por sí solo.
