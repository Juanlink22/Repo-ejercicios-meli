# 05-async-await.js — Explicación

Notas de apoyo para explicar en vivo el archivo [05-async-await.js](05-async-await.js).

## 1. ¿De dónde sale `"Usuario 1"` en el resultado?

```js
function obtenerUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error("id inválido"));
      } else {
        resolve({ id, nombre: `Usuario ${id}` }); // <-- acá se arma
      }
    }, 500);
  });
}
```

No está escrito literal en ningún lado, se arma con un **template literal**:

1. Se llama `obtenerUsuario(1)` → `id` vale `1` dentro de la función.
2. Como `id <= 0` es falso, entra al `else` y resuelve la Promise con `{ id, nombre: \`Usuario ${id}\` }`.
3. `` `Usuario ${id}` `` interpola el valor de `id` (`1`) dentro del string → resultado: `"Usuario 1"`.
4. `{ id, nombre: ... }` usa **shorthand de propiedades**: como ya existe una variable `id`, escribir `id` dentro del objeto es un atajo de `id: id`.
5. El objeto final resuelto es `{ id: 1, nombre: "Usuario 1" }`, y por eso `.then((usuario) => {...})` (o `await`) lo recibe tal cual.

`"Usuario 1"` no viene de ningún dato externo (es una API simulada) — sale de concatenar el string fijo `"Usuario "` con el `id` que se le pasó a la función.

## 2. ¿Siempre hace falta un `resolve` Y un `reject`?

No, depende de si la operación puede fallar o no.

### Qué son `resolve` y `reject`

Al hacer `new Promise((resolve, reject) => {...})`, JS pasa automáticamente esas dos funciones. Vos decidís si las usás, cuándo, y cuáles.

### Ejemplo que nunca falla (sin reject)

```js
function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("listo"), ms);
  });
}
```

Válido: si la operación no tiene ningún caso de error posible, no hace falta declarar `reject`.

### Por qué en `obtenerUsuario` sí se usa

Se usa a propósito, para simular que una API real puede fallar (`id` inválido). Es justo lo que permite mostrar el bloque 2b del archivo (`obtenerUsuario(-1)`), donde `try/catch` captura ese error.

### Lo que sí es un error: no llamar a ninguno de los dos

```js
new Promise((resolve, reject) => {
  console.log("hago algo...");
  // me olvidé de llamar resolve o reject
});
```

Esa Promise queda **colgada para siempre** (`pending`). Cualquier `.then()`, `.catch()` o `await` que dependa de ella nunca se resuelve. Ese es el bug real a evitar: no que falte `reject`, sino que la Promise nunca "avise" que terminó (ni bien ni mal).

### Para quienes vienen de Java

Parecido a `CompletableFuture`:

```java
CompletableFuture<Usuario> future = new CompletableFuture<>();
future.complete(usuario);           // equivalente a resolve()
future.completeExceptionally(err);  // equivalente a reject()
```

Si no se completa el future de ninguna forma, quien esté esperando (`.get()`) se queda esperando para siempre.

## 3. Diferencia entre la forma antigua y la moderna

### Forma antigua: `.then()` / `.catch()`

```js
obtenerUsuario(1)
  .then((usuario) => {
    console.log("Resultado con .then():", usuario);
  })
  .catch((error) => {
    console.log("Error capturado con .catch():", error.message);
  });
```

- `.then(callback)` registra qué hacer cuando se resuelve con éxito.
- `.catch(callback)` registra qué hacer si falla.
- El código que depende del resultado vive **adentro** del callback — código anidado en cascada.

### Forma moderna: `async/await` + `try/catch`

```js
try {
  const usuario = await obtenerUsuario(2);
  console.log("Resultado con await:", usuario);
} catch (error) {
  console.log("Error capturado con try/catch:", error.message);
}
```

- `await` "pausa" la función (sin bloquear el hilo) hasta que la Promise se resuelve, y devuelve el valor directo, como código síncrono.
- El resultado queda disponible como variable normal, no atrapado en un callback.
- Los errores se manejan con `try/catch`, igual que errores síncronos.

### Tabla comparativa

| | `.then()/.catch()` | `async/await` |
|---|---|---|
| Estructura | Callbacks anidados | Se lee de arriba a abajo, como código síncrono |
| Manejo de errores | `.catch()` por separado | `try/catch`, igual que código normal |
| Encadenar varios pasos | Cada paso agrega otro `.then()` (riesgo de "callback hell") | Cada paso es otra línea con `await` |
| Requiere | Nada especial | La función tiene que estar marcada `async` |

### Ejemplo con 2 pasos encadenados

```js
// Con .then()
obtenerUsuario(1)
  .then((usuario) => obtenerPedidos(usuario.id))
  .then((pedidos) => console.log(pedidos))
  .catch((error) => console.log(error));

// Con async/await
try {
  const usuario = await obtenerUsuario(1);
  const pedidos = await obtenerPedidos(usuario.id);
  console.log(pedidos);
} catch (error) {
  console.log(error);
}
```

Con 2 pasos casi no se nota diferencia, pero con 4 o 5 pasos la versión con `.then()` se vuelve difícil de leer (anidación creciente), mientras `async/await` sigue leyéndose como una lista de pasos secuenciales. Por eso es la forma preferida hoy — `.then()/.catch()` sigue siendo válido (por ejemplo con `Promise.all`), pero para lógica secuencial se usa mucho menos.

## 4. `Promise.all()` — ¿cuántas llamadas se pueden agregar?

```js
const [usuario, pedidos] = await Promise.all([obtenerUsuario(3), obtenerPedidos(3)]);
```

No hay límite de 2 — acepta un **array con la cantidad de Promises que quieras**:

```js
const [usuario, pedidos, historial, favoritos] = await Promise.all([
  obtenerUsuario(3),
  obtenerPedidos(3),
  obtenerHistorial(3),
  obtenerFavoritos(3),
]);
```

### Relación array de Promises ↔ array de resultados

`Promise.all([p1, p2, ...])` devuelve los resultados **en el mismo orden** en que se pasaron las Promises, no en el orden en que van terminando. Por eso `usuario` siempre es el resultado de `obtenerUsuario(3)` (posición 0) y `pedidos` siempre el de `obtenerPedidos(3)` (posición 1) — mismo destructuring de array por posición que en [03-destructuring-spread-template.js](03-destructuring-spread-template.js).

### Todas corren en paralelo, sin importar cuántas sean

Todas las Promises del array arrancan al mismo tiempo. `Promise.all` espera a que **todas** terminen antes de devolver el resultado. Con 4 llamadas de 500ms cada una, el tiempo total sigue siendo ~500ms (paralelo), no 2000ms (que sería `await` secuencial, una por una).

### El "pero"

Si **una sola** Promise del array rechaza, `Promise.all` rechaza inmediatamente con ese error, aunque las demás sigan corriendo o hayan tenido éxito — se pierde el resultado de las que sí funcionaron. Para esos casos existe `Promise.allSettled()`, que espera a todas y devuelve el resultado de cada una (éxito o error) sin abortar.
