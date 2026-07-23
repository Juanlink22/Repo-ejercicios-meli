# Proyecto: Mini Catálogo de Productos

Completar las 6 funciones de [catalogo-enunciado.js](catalogo-enunciado.js) siguiendo los comentarios `TODO`. Cada una practica un concepto puntual de ES6+.

| # | Función | Concepto ES6+ |
|---|---|---|
| 1 | `agregarProducto()` | Suma un producto nuevo al array sin mutar el original. Usá el spread operator. |
| 2 | `formatearProducto()` | Destructuring + template literal para armar un string legible con los datos. |
| 3 | `obtenerDisponibles()` | Filtrá los productos con stock mayor a 0 usando `filter()`. |
| 4 | `calcularValorInventario()` | Sumá precio × stock de todos los productos usando `reduce()`. |
| 5 | `obtenerNombres()` | Devolvé un array solo con los nombres de los productos usando `map()`. |
| 6 | `simularFetchProductos()` | Promise + async/await + try/catch, simulando una API con `setTimeout`. |

## Cómo probarlo

A medida que completás cada función, volvé a correr el archivo y vas a ver el resultado pasar de `undefined` al valor real:

```
node catalogo-enunciado.js
```
