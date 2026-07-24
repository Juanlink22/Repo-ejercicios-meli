# Ejemplos HTML Semántico y CSS Moderno — Workshop

Demos en vivo de HTML semántico, Flexbox, CSS Grid y diseño responsive. Cada ejemplo se abre directo en el navegador, sin servidor (doble click en el `.html` o "Abrir con navegador").

## Archivos

1. **01-html-semantico.html** — `header`, `nav`, `main`, `article`, `section`, `aside`, `footer` y jerarquía correcta de headings.
2. **02-formularios-accesibles.html** — `label` + `for`, `fieldset` + `legend`, `aria-label`, y comparación con un input sin label.
3. **03-modelo-de-caja.html** — `content-box` vs `border-box`, y las capas margin/border/padding/content.
4. **04-flexbox.html** — navbar con `justify-content`, cards centradas con `align-items` + `gap`, y `flex-wrap`.
5. **05-css-grid.html** — layout de página con `grid-template-areas`, grid de cards con `repeat()`, y `grid-column: span`.
6. **06-responsive.html** — el grid de cards del ejemplo 5, ahora responsive con media queries (mobile-first) y `clamp()` para tipografía fluida.
7. **07-dom-basico.html** — `querySelector`, `textContent` vs `innerHTML`, `classList.toggle`, crear elementos desde un array con `map()` + `join()`, y `addEventListener`. Base necesaria para resolver el ejercicio integrador.

## Cómo abrirlos

Todos son HTML+CSS(+JS) puro, sin dependencias ni build: alcanza con abrir el `.html` directo en el navegador.

## Ejercicio: Landing Page Responsive (ejercicio-landing-catalogo/)

Ejercicio para llevarse y resolver por cuenta propia (no se completa en clase). Usa exactamente los conceptos de DOM mostrados en `07-dom-basico.html`, así que conviene ver esa demo antes de encararlo.

### Antes de empezar

`catalogo.js` ya está incluido en la carpeta, pero **sin resolver** (mismo enunciado del workshop de JavaScript ES6+: `agregarProducto`, `formatearProducto`, `obtenerDisponibles`, `calcularValorInventario`, `obtenerNombres`, `simularFetchProductos`). Hay que completar esas 6 funciones antes de que el grid funcione.

Mientras `catalogo.js` no esté resuelto, al abrir `index.html` la consola del navegador va a mostrar un error (`productosDisponibles.map is not a function`), porque `obtenerDisponibles()` todavía no devuelve nada. Es esperado: recién anda una vez completadas las funciones de `catalogo.js` **y** el `TODO` de `app.js`.

### Paso a paso para levantarlo

1. Abrí `ejercicio-landing-catalogo/index.html` haciendo doble click (o clic derecho → "Abrir con" → tu navegador). No hace falta servidor ni build.
2. Abrí la consola del navegador (F12, o clic derecho → "Inspeccionar" → pestaña "Console") para ver los errores mientras resolvés el ejercicio.
3. Completá las 6 funciones de `catalogo.js` (mismas del workshop de JS). Guardá el archivo.
4. Recargá `index.html` en el navegador (F5). El error de consola debería desaparecer, pero el grid de "Productos" todavía se ve **vacío** — falta el paso 4 de la consigna.
5. Completá el `// TODO` de `app.js` (ver instrucciones más abajo). Guardá.
6. Recargá de nuevo el navegador: ahora las cards de productos disponibles deberían aparecer en el grid.
7. Para confirmar que quedó responsive (punto 6), achicá la ventana del navegador o abrí las herramientas de desarrollador en modo mobile: el grid debería pasar de 3 columnas a 2 y luego a 1.

### Consigna

| # | Punto | Detalle |
|---|---|---|
| 1 | Header con nav semántico | Etiqueta `header` con `nav` y logo. Debe verse bien tanto en mobile como en desktop. |
| 2 | Sección Hero centrada | `main > section` con título, texto y botón, centrado con Flexbox. |
| 3 | Grid de cards | Una grilla de al menos 3 tarjetas (productos) armada con CSS Grid. |
| 4 | Renderizado dinámico con catalogo.js | Usá `obtenerDisponibles()` y `map()` para insertar las cards en el DOM. Ver instrucciones abajo. |
| 5 | Footer semántico | Etiqueta `footer` con información de contacto y copyright. |
| 6 | Responsive real | El layout se adapta con media queries: cards en columna en mobile, en fila en desktop. |

**Qué ya está resuelto:** el HTML y el CSS de `index.html`/`styles.css` cumplen los puntos 1, 2, 3, 5 y 6 completos. `app.js` ya filtra los productos disponibles y arma el HTML de cada card — lo único que falta (punto 4) es **insertarlas en el DOM**.

### Instrucciones para la ejercitación

Buscá el comentario `// TODO` en [ejercicio-landing-catalogo/app.js](ejercicio-landing-catalogo/app.js). Ahí ya tenés:

- `productosDisponibles` → el resultado de `obtenerDisponibles(productosIniciales)`.
- `cardsHTML` → un array de strings HTML, uno por card, armado con `.map()`.

Falta tomar ese array y ponerlo dentro de `<div id="grid-productos">` (ver `index.html`). Pistas (mismo patrón que `07-dom-basico.html`, sección 4):

- Buscar el contenedor con `document.querySelector("#grid-productos")`.
- Unir `cardsHTML` en un solo string con `cardsHTML.join("")`.
- Asignarlo al contenedor con `.innerHTML`.
- Alternativa más manual: recorrer `productosDisponibles` con un `for` y usar `document.createElement("article")` + `.append()` por cada card.
