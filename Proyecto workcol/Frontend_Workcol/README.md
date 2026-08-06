# Frontend Workcol

Frontend en React + Vite que consume la API real de [Workcol](../Workcol/README.md)
para gestionar productos y usuarios. Los datos que se crean, editan o eliminan
desde esta interfaz quedan guardados de verdad en la base de datos MySQL del
backend, no son datos simulados.

## Tecnologías

- React 19
- Vite 8
- `fetch` nativo del navegador (sin Axios)
- CSS plano (sin Tailwind ni librerías de componentes)
- Oxlint para linting

A propósito no se usan React Router, Axios ni librerías de UI: el objetivo de
este proyecto es practicar peticiones HTTP, manejo de estado con
`useState`/`useEffect` y CSS directamente.

## Requisitos previos

Para que la aplicación funcione de verdad (no solo se vea) necesitas tener
corriendo, además de este frontend:

1. **MySQL** activo en `localhost:3306`.
2. El backend **Workcol** corriendo en `http://localhost:8082`:

   ```bash
   cd ../Workcol
   ./mvnw spring-boot:run
   ```

Si el backend no está corriendo, la aplicación igual carga y se puede navegar,
pero cualquier acción (listar, crear, editar, eliminar) mostrará un mensaje de
error de conexión.

## Cómo ejecutar el frontend

```bash
npm install
npm run dev
```

La aplicación queda disponible en:

```text
http://localhost:5173
```

Otros scripts disponibles:

```bash
npm run build     # build de producción
npm run preview   # sirve el build de producción localmente
npm run lint      # revisa el código con Oxlint
```

## Cómo se conecta con el backend (sin CORS)

Workcol no tiene ninguna configuración de CORS, así que el navegador
bloquearía las peticiones directas desde `localhost:5173` hacia
`localhost:8082`. En vez de modificar el backend, `vite.config.js` configura
un proxy de desarrollo:

```js
server: {
  proxy: {
    '/api': { target: 'http://localhost:8082', changeOrigin: true },
  },
}
```

Por eso en el código nunca se escribe `http://localhost:8082`: todas las
llamadas usan rutas relativas como `/api/productos`, y Vite las reenvía al
backend por detrás. Si el frontend se despliega en un origen distinto al de
desarrollo, este proxy ya no aplica y habría que agregar CORS en Workcol.

## Estructura del proyecto

```text
src/
├── App.jsx                  # Encabezado y pestañas (Productos / Usuarios)
├── App.css                  # Estilos de toda la aplicación
├── api/
│   ├── http.js               # Cliente fetch centralizado y manejo de errores
│   ├── productos.js           # Funciones que llaman a /api/productos/*
│   └── usuarios.js            # Funciones que llaman a /api/usuarios/*
└── components/
    ├── ProductosPage.jsx       # Página de Productos (orquesta todo)
    ├── ProductoForm.jsx        # Formulario de crear/editar producto
    ├── ProductoTable.jsx       # Tabla de productos con columnas ordenables
    ├── UsuariosPage.jsx        # Página de Usuarios (orquesta todo)
    ├── UsuarioForm.jsx         # Formulario de crear usuario
    ├── Pagination.jsx          # Controles de paginación de productos
    └── ConfirmDialog.jsx       # Modal de confirmación (reemplaza confirm())
```

## Manejo de errores

`src/api/http.js` traduce las respuestas de error de Workcol
(`400`, `404`, `409`) en una clase `ApiError` con dos datos útiles:

- `error.message`: el texto general del error (por ejemplo, un `409` por
  nombre duplicado).
- `error.errores`: un mapa de campo → mensaje cuando falla la validación de
  Bean Validation (por ejemplo, `{ precio: "El precio debe ser mayor que cero" }`).

Los formularios usan esto para mostrar el error exacto que devuelve el
backend: junto al campo correspondiente si es un error de validación, o en un
mensaje general si es un conflicto (nombre duplicado).

## Funcionalidades

### Productos

- Listado paginado (consume `GET /api/productos/pagina`).
- Filtro por categoría (enviado al backend).
- Búsqueda por nombre y orden por columna (Nombre, Categoría, Precio) —
  **solo sobre los productos ya cargados en la página actual**, ya que el
  backend no soporta búsqueda ni orden en este endpoint.
- Crear, editar y eliminar, con modal de confirmación propio antes de borrar.

### Usuarios

- Listado completo (consume `GET /api/usuarios`, sin paginar).
- Búsqueda por nombre y orden por ID o por Nombre — sobre la lista completa,
  ya que aquí sí se carga todo de una vez.
- Crear usuario.
- No hay edición ni eliminación de usuarios porque el backend no expone esos
  endpoints todavía.

## Limitaciones conocidas

- La búsqueda y el orden de Productos están acotados a la página cargada
  (ver sección de Funcionalidades). No es un bug: es una consecuencia de usar
  el endpoint paginado del backend.
- No hay recurso de **Pedidos** en la interfaz porque Workcol tampoco lo
  expone vía API (la entidad existe en la base de datos, pero sin
  controller).
- La pestaña activa (Productos/Usuarios) no se conserva al recargar la
  página; siempre vuelve a "Productos".
