# 04-array-methods.js — Explicación

Notas de apoyo para explicar en vivo el archivo [04-array-methods.js](04-array-methods.js).

## El dataset

```js
const productos = [
  { id: 1, nombre: "Notebook", precio: 800, stock: 5 },
  { id: 2, nombre: "Mouse", precio: 20, stock: 50 },
  { id: 3, nombre: "Teclado", precio: 45, stock: 0 },
  { id: 4, nombre: "Monitor", precio: 300, stock: 8 },
  { id: 5, nombre: "Auriculares", precio: 60, stock: 15 },
];
```

`productos` es un **array literal** (`[ ]`) que contiene 5 objetos.

## ¿De dónde salen `map`, `filter`, `reduce`, `find`?

No están definidos en el archivo. **Son métodos que JavaScript le da a TODOS los arrays automáticamente**, ni bien se crea uno con `[ ]`. Viven en `Array.prototype`, es decir, son parte del lenguaje — igual que en Java todo `ArrayList` ya trae `.add()`, `.get()`, `.size()` sin que el programador los escriba.

```js
productos.filter(...)
// productos es un array → todo array "hereda" estos métodos automáticamente
```

Sintaxis para llamarlos: `variable.metodo(argumentos)`.

```js
const conStock = productos.filter((producto) => producto.stock > 0);
//               ^^^^^^^^^ ^^^^^^  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
//               el array   método   la condición que se le pasa
```

Cada uno de estos métodos recorre el array **internamente** (no hace falta escribir un `for`) y le aplica, a cada elemento, la función que se le pasa como argumento.

### Para quienes vienen de Java

Es el equivalente al Stream API:

```java
List<Producto> conStock = productos.stream()
    .filter(p -> p.getStock() > 0)
    .collect(Collectors.toList());
```

La diferencia es que en JS no hace falta `.stream()`: el array mismo ya tiene esos métodos incorporados, listos para encadenar directamente.

## `map()` — transformar cada elemento

```js
const nombres = productos.map((producto) => producto.nombre);
```

Recorre `productos` y, por cada objeto, devuelve `producto.nombre`. El resultado es un **array nuevo** del mismo largo (5 nombres), sin tocar `productos` original.

## `filter()` — quedarse con los que cumplen una condición

```js
const conStock = productos.filter((producto) => producto.stock > 0);
```

Recorre `productos`, evalúa la condición (`stock > 0`) en cada elemento, y arma un **array nuevo** solo con los que dieron `true`. Puede ser más corto que el original (acá descarta el Teclado, que tiene `stock: 0`).

## `reduce()` — acumular todo en un único valor

```js
const valorTotal = productos.reduce(
  (total, producto) => total + producto.precio * producto.stock,
  0
);
```

Recorre `productos` arrastrando un acumulador (`total`), que arranca en `0` (segundo argumento de `reduce`). En cada vuelta, le suma `precio * stock` del producto actual. Al final, `total` es un único número: el valor total del inventario.

## `find()` — buscar el primer elemento que cumple una condición

```js
const monitor = productos.find((producto) => producto.nombre === "Monitor");
```

Recorre `productos` y devuelve el **primer objeto completo** que cumple la condición (no un array, un solo objeto). Si nada cumple, devuelve `undefined`.

## `sort()` — ordenar (usado en el ejemplo final)

```js
.sort((a, b) => b.precio - a.precio)
```

`sort` recibe una función que compara pares de elementos (`a` y `b`) y espera que devuelva un número:

- **negativo** → `a` va antes que `b`
- **positivo** → `a` va después que `b`
- **cero** → quedan en el mismo orden relativo

Con `b.precio - a.precio`: si `b` tiene más precio que `a`, el resultado es positivo → `a` va después → el más caro queda primero. Resultado: orden **descendente** por precio.

Trucos mentales:

- `a.precio - b.precio` → ascendente (de menor a mayor)
- `b.precio - a.precio` → descendente (de mayor a menor)

## Comparación final: `for` tradicional vs array methods encadenados

Objetivo: nombres en mayúsculas de los productos con stock, ordenados de más caro a más barato.

```js
// Con for loop tradicional
const resultadoForLoop = [];
for (let i = 0; i < productos.length; i++) {
  if (productos[i].stock > 0) {
    resultadoForLoop.push(productos[i].nombre.toUpperCase());
  }
}
// El for loop no ordena solo: hace falta un sort aparte
const productosConStockOrdenados = productos
  .filter((p) => p.stock > 0)
  .sort((a, b) => b.precio - a.precio);
```

```js
// Con array methods encadenados
const resultadoEncadenado = productos
  .filter((producto) => producto.stock > 0)
  .sort((a, b) => b.precio - a.precio)
  .map((producto) => producto.nombre.toUpperCase());
```

Ambos llegan al mismo resultado (`["NOTEBOOK", "MONITOR", "AURICULARES", "MOUSE"]`), pero:

- El `for` loop necesita variables intermedias (`resultadoForLoop`, `productosConStockOrdenados`) y mezcla la lógica de filtrado con el `push` dentro del mismo bloque.
- La versión encadenada lee **de izquierda a derecha como una receta**: "de productos, quedate con los que tienen stock, ordenalos por precio descendente, y sacame el nombre en mayúsculas de cada uno". Cada método devuelve un array nuevo que el siguiente método puede volver a encadenar.

Este es el valor principal de los array methods: expresan **qué** querés obtener, en vez de **cómo** recorrer manualmente el array paso a paso.
