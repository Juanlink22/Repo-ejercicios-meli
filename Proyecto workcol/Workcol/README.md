# Workcol - API de productos y usuarios

API REST construida con Spring Boot para practicar una arquitectura en capas, persistencia con JPA y conexión con MySQL.

## Tecnologías

- Java 21
- Spring Boot 4.1.0
- Spring Web MVC
- Spring Data JPA
- MySQL
- Maven Wrapper
- H2 para las pruebas automáticas
- Lombok para generar getters, setters y `toString`

El proyecto usa DTOs `record`, Bean Validation, excepciones propias y un
`@RestControllerAdvice` para mantener respuestas HTTP consistentes.

## Cómo ejecutar el proyecto

1. Verificar que MySQL esté iniciado.
2. Revisar las credenciales en `src/main/resources/application.properties`.
3. Ejecutar la aplicación desde la carpeta del proyecto:

```bash
./mvnw spring-boot:run
```

La aplicación se inicia en:

```text
http://localhost:8082
```

La configuración usa la base de datos `workshop`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/workshop?createDatabaseIfNotExist=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=
```

Para este ejercicio la contraseña local está vacía. En un entorno real, las
credenciales deben configurarse fuera del código y nunca deben subirse al
repositorio.

## Arquitectura del proyecto

```text
Petición HTTP
     |
     v
Controller
     |
     v
Service
     |
     v
Repository
     |
     v
MySQL
```

- `controllers`: recibe las peticiones HTTP y devuelve las respuestas.
- `services`: contiene la lógica de la aplicación.
- `repositories`: comunica las entidades con la base de datos mediante JPA.
- `model`: contiene las entidades `Producto`, `Usuario` y `Pedido`.

La inyección de dependencias se realiza por constructor usando campos `final`.

## DTO y validaciones

La API no recibe ni devuelve directamente las entidades JPA `Producto` o `Usuario`.

- `ProductoRequestDTO`: record con los datos que el cliente puede enviar.
- `ProductoResponseDTO`: record con los datos que la API devuelve.
- `UsuarioRequestDTO`: record validado para crear usuarios.
- `UsuarioResponseDTO`: record que evita exponer la relación de pedidos.
- `Producto`: representa la entidad que se guarda en MySQL.

Esta separación evita exponer directamente la estructura de la base de datos y permite validar la información antes de guardarla.

Validaciones actuales para crear y actualizar productos:

- `nombre`: obligatorio y máximo 100 caracteres.
- `categoria`: obligatoria y máximo 100 caracteres.
- `precio`: obligatorio y mayor que `0.00`.

Los nombres duplicados de productos por categoría y los nombres duplicados de usuarios se rechazan con `409 Conflict`.

Cuando una petición no cumple las validaciones, la API responde `400 Bad Request` con un formato como este:

```json
{
  "errores": {
    "precio": "El precio debe ser mayor que cero"
  }
}
```

## Endpoints de productos

### Listar productos

```http
GET /api/productos
```

Devuelve únicamente la lista de productos, sin los metadatos de paginación.

Ejemplo:

```bash
curl http://localhost:8082/api/productos
```

Respuesta:

```json
[
  {
    "id": 1,
    "nombre": "Teclado",
    "categoria": "Tecnologia",
    "precio": 80000.00
  }
]
```

Si no hay productos, la respuesta es un arreglo vacío:

```json
[]
```

### Listar productos con paginación

```http
GET /api/productos/pagina?page=0&size=10
```

Parámetros:

- `page`: número de página. Empieza en `0`.
- `size`: cantidad máxima de productos por página.
- `categoria`: filtro opcional por categoría.

Ejemplo:

```bash
curl "http://localhost:8082/api/productos/pagina?page=0&size=10&categoria=Tecnologia"
```

Este endpoint devuelve información adicional como `totalElements`, `totalPages`, `pageable` y `content`. Es útil cuando un frontend necesita construir botones de páginas.

### Buscar producto por id

```http
GET /api/productos/{id}
```

Ejemplos:

```bash
curl http://localhost:8082/api/productos/1
curl http://localhost:8082/api/productos/99
```

- `200 OK`: el producto existe.
- `404 Not Found`: no existe un producto con ese id.

### Crear producto

```http
POST /api/productos
Content-Type: application/json
```

Petición:

```bash
curl -X POST http://localhost:8082/api/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Mouse","categoria":"Tecnologia","precio":45000}'
```

Cuerpo esperado:

```json
{
  "nombre": "Mouse",
  "categoria": "Tecnologia",
  "precio": 45000
}
```

El `id` no se envía porque MySQL lo genera automáticamente.

- `201 Created`: producto creado correctamente.
- La respuesta incluye el producto guardado y su `id`.
- El `nombre`, la `categoria` y el `precio` se validan antes de guardar.

### Actualizar producto

```http
PUT /api/productos/{id}
Content-Type: application/json
```

Ejemplo:

```bash
curl -X PUT http://localhost:8082/api/productos/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Teclado mecanico","categoria":"Tecnologia","precio":120000}'
```

- `200 OK`: producto actualizado.
- `404 Not Found`: no existe el id indicado.

### Eliminar producto

```http
DELETE /api/productos/{id}
```

Ejemplo:

```bash
curl -X DELETE http://localhost:8082/api/productos/1
```

- `204 No Content`: producto eliminado.
- `404 Not Found`: no existe el id indicado.

## Endpoints de usuarios

### Listar usuarios

```http
GET /api/usuarios
```

### Buscar usuario por id

```http
GET /api/usuarios/{id}
```

Devuelve `200 OK` si existe y `404 Not Found` si no existe.

### Crear usuario

```http
POST /api/usuarios
Content-Type: application/json
```

Ejemplo:

```bash
curl -X POST http://localhost:8082/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan"}'
```

El nombre del usuario es obligatorio y único en la base de datos.

## Modelo de datos

### Producto

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `Long` | Identificador generado por MySQL |
| `nombre` | `String` | Nombre del producto |
| `categoria` | `String` | Categoría del producto |
| `precio` | `BigDecimal` | Precio del producto con precisión decimal |

### Usuario

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `Long` | Identificador generado por MySQL |
| `nombre` | `String` | Nombre único del usuario |
| `pedidos` | `List<Pedido>` | Pedidos relacionados |

### Pedido

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | `Long` | Identificador generado por MySQL |
| `activo` | `boolean` | Indica si el pedido está activo |
| `usuario` | `Usuario` | Usuario asociado al pedido |

## Cambios y correcciones realizadas

- Se creó `ProductoRepository` como interfaz de `JpaRepository`.
- `ProductoService` dejó de usar una lista temporal y ahora guarda productos en MySQL.
- `ProductoController` fue conectado correctamente con el servicio.
- Se agregaron las operaciones de listar, buscar, crear, actualizar y eliminar productos.
- Las búsquedas por id devuelven `404` cuando el registro no existe.
- Se corrigió `UsuarioRepository`, que estaba declarado de forma incompleta.
- Se eliminó un `@GetMapping` duplicado en `UsuarioController`.
- Los identificadores de las entidades se unificaron usando `Long`.
- La respuesta simple de productos se separó de la respuesta paginada.
- Se agregaron `ProductoRequestDTO` y `ProductoResponseDTO`.
- Se agregaron `UsuarioRequestDTO` y `UsuarioResponseDTO` como records.
- Se agregó Lombok en `pom.xml` y se aplicaron `@Getter`, `@Setter` y `@ToString` en las entidades para evitar getters, setters y métodos `toString` repetidos.
- Se configuró `@ToString` de forma selectiva en `Usuario` y `Pedido` para no imprimir relaciones JPA completas ni provocar referencias circulares.
- Se agregó Bean Validation para nombre, categoría y precio.
- Se agregaron excepciones propias para recursos inexistentes y duplicados.
- Se agregó `GlobalExceptionHandler` para centralizar respuestas `400`, `404`, `409` y `500`.
- El Service valida duplicados y lanza las excepciones; el Controller solo coordina HTTP.
- Se agregó H2 para que las pruebas no dependan de las credenciales de MySQL.
- Se documentó la configuración local de MySQL sin incluir credenciales reales.
- Los tests web construyen `ProductoRequestDTO` y usan `ObjectMapper` para
  serializar el request, en lugar de mantener JSON escrito manualmente.
- Se reemplazaron valores sin significado, como el ID inexistente del test,
  por constantes con nombres descriptivos.
- Se revisaron los imports de las entidades para evitar imports comodín
  innecesarios.

## Pruebas

Las notas explicativas de los tests y de la arquitectura están en
[`NOTAS_APRENDIZAJE.md`](NOTAS_APRENDIZAJE.md).

La guía paso a paso para probar la API desde Postman está en
[`GUIA_PRUEBAS_POSTMAN.md`](GUIA_PRUEBAS_POSTMAN.md).

Para ejecutar las pruebas:

```bash
./mvnw test
```

Las pruebas usan una base H2 en memoria configurada en `src/test/resources/application.properties`. Esto permite probar el contexto de Spring sin modificar la base de datos real.

Las pruebas comprueban:

- Que el listado devuelve los productos guardados.
- Que un producto válido construido desde `ProductoRequestDTO` devuelve `201 Created`.
- Que un precio negativo devuelve `400 Bad Request`.
- Que un producto inexistente devuelve `404 Not Found`.
- Que un producto duplicado devuelve `409 Conflict`.
- Que un producto se puede actualizar con `PUT`.
- Que un producto se puede eliminar con `DELETE` y devuelve `204 No Content`.
- Que la paginación respeta el tamaño de página y devuelve sus metadatos.
- Que el filtro por categoría solo devuelve productos de la categoría solicitada.
- Que un usuario válido devuelve un DTO sin exponer `pedidos`.
- Que un usuario vacío, inexistente o duplicado devuelve el error correspondiente.

Actualmente hay 15 pruebas automatizadas: 10 de productos, 4 de usuarios y 1
de contexto de Spring. Se ejecutan contra una base H2 en memoria.

## Frontend conectado

Este backend tiene un frontend en React + Vite que lo consume de verdad:
[`../Frontend_Workcol`](../Frontend_Workcol/README.md).

Puntos clave para levantar los dos juntos:

- Workcol debe estar corriendo en `http://localhost:8082` (con MySQL activo).
- El frontend corre en `http://localhost:5173` y usa un proxy configurado en
  su `vite.config.js` para reenviar `/api/*` hacia `localhost:8082`, así se
  evita el bloqueo de CORS sin agregar configuración en este backend.
- Este proyecto **no tiene ninguna configuración de CORS** (`@CrossOrigin`,
  `WebMvcConfigurer`, etc.). Si el frontend se despliega en un origen distinto
  al de desarrollo (por ejemplo, en producción sin el proxy de Vite), habrá
  que agregarla aquí.

## Notas

- El paquete Java actual se llama `com.meli.workol`; el nombre contiene `workol` aunque la carpeta del proyecto se llama `Workcol`.
- Las validaciones específicas de `Pedido` todavía pueden agregarse si ese recurso se expone en la API.
- La base de datos se actualiza automáticamente porque está configurada con `spring.jpa.hibernate.ddl-auto=update`.
