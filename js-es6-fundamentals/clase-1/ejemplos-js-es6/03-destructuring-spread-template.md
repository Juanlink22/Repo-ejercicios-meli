# 03-destructuring-spread-template.js — Explicación

Notas de apoyo para explicar en vivo el archivo [03-destructuring-spread-template.js](03-destructuring-spread-template.js).

## 1. Destructuring de objeto

```js
const usuario = {
  nombre: "Ana",
  edad: 28,
  direccion: { ciudad: "Buenos Aires", pais: "Argentina" },
};

const { nombre, edad } = usuario;
```

Crea dos variables nuevas (`nombre` y `edad`) sacando esos valores directamente de dentro del objeto `usuario`, en un solo paso. Es un atajo para no repetir `usuario.` cada vez:

```js
// Equivalente sin destructuring:
const nombre = usuario.nombre;
const edad = usuario.edad;
```

### ¿Las variables se tienen que llamar igual que las propiedades?

Sí, por defecto. JS busca una propiedad con **exactamente ese nombre** dentro del objeto:

```js
const { apellido } = usuario;
console.log(apellido); // undefined — usuario no tiene esa propiedad, no da error
```

### Cómo renombrar la variable

Con la sintaxis `propiedadOriginal: nuevoNombre`:

```js
const { nombre: nombreUsuario, edad: edadUsuario } = usuario;
console.log(nombreUsuario); // "Ana"
```

Le decís: "buscá la propiedad `nombre` del objeto, pero guardala en una variable llamada `nombreUsuario`". Útil cuando el nombre de la propiedad choca con otra variable ya existente, o para usar un nombre más descriptivo.

### Para quienes vienen de Java

Se parece a llamar a varios getters de una sola vez:

```java
String nombre = usuario.getNombre();
int edad = usuario.getEdad();
```

En vez de un getter por campo, con destructuring se "desempaquetan" varios campos en una sola línea.

## 2. Destructuring de array

```js
const colores = ["rojo", "verde", "azul", "amarillo"];

const [primero, segundo] = colores;
```

### Diferencia clave con el destructuring de objeto

Con objetos (`{ }`) importa el **nombre** de la propiedad. Con arrays (`[ ]`) importa la **posición** — el nombre de la variable es arbitrario, vos elegís cómo llamarla:

```js
const [primero, segundo] = colores;
// Equivalente a:
const primero = colores[0]; // "rojo"
const segundo = colores[1]; // "verde"
```

### Saltear elementos con comas vacías

```js
const [uno, , tres] = colores;
```

La coma vacía entre `uno` y `tres` le dice a JS "ignorá esa posición". Entonces:

- `uno` → posición 0 → `"rojo"`
- posición 1 se salta (`"verde"` se descarta)
- `tres` → posición 2 → `"azul"`

### Para quienes vienen de Java

Es como acceder por índice a un array/List (`colores.get(0)`, `colores.get(2)`), pero en una sola línea y sin repetir `colores.get(...)` cada vez.

## 3. Rest operator

```js
const { nombre: nombrePrincipal, ...restoDeDatos } = usuario;
```

```js
const [ganador, ...restoDeColores] = colores;
```

### ¿Qué es `ganador` y dónde se asigna?

Se asigna ahí mismo, combinando destructuring de array con rest operator sobre `colores = ["rojo", "verde", "azul", "amarillo"]`:

- `ganador` → toma la posición 0 → `"rojo"` (el nombre `ganador` es arbitrario, elegido para el ejemplo — podría llamarse `primero`, `top`, etc.)
- `...restoDeColores` → el `...` agrupa **todo lo que sobra** (lo no asignado antes) en un array nuevo → `["verde", "azul", "amarillo"]`

Es equivalente a:

```js
const ganador = colores[0];              // "rojo"
const restoDeColores = colores.slice(1); // ["verde", "azul", "amarillo"]
```

Lo mismo pasa arriba con objetos: `nombrePrincipal` saca la propiedad `nombre` (renombrada), y `...restoDeDatos` agrupa **todas las demás propiedades** del objeto (`edad`, `direccion`) en un objeto nuevo.

### Regla importante

El rest operator (`...`) siempre va **al final** del patrón (`[a, ...resto]` o `{ a, ...resto }`), nunca al principio ni en el medio — agarra "todo lo que quede" después de los elementos ya nombrados.
