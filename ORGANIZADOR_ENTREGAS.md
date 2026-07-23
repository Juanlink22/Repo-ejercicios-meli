# Organizador de entregas - Onboarding

**Actualizado:** 23 de julio de 2026
**Workspace:** `06_Onboarding`

Este documento consolida la exportación de Gemini, el estado de los archivos locales, la revisión del PR propio y la comparación con el repositorio de referencia del compañero.

## Decisión de organización

Para responder los comentarios del PR y completar el backend se trabajará con **un solo proyecto principal: `Workcol`**.

| Carpeta | Uso definido | Estado |
|---|---|---|
| `Workcol` | Proyecto integrador principal de API, JPA, validaciones, errores, paginación y tests | En progreso avanzado |
| `EjercicioApiTienda` | Ejercicio básico de CRUD en memoria; conservar como práctica, pero no duplicar aquí el trabajo principal | Secundario |
| `workcol 2` | Copia de referencia de la profesora para comparar/restaurar JPA | No es entregable propio |
| `testing-workshop-ejercicios` | Entrega independiente del módulo de Testing | Prácticamente completo |
| `SQL/Ejercicio1.sql` | Entrega independiente del módulo SQL | Requiere limpieza |
| `js-es6-fundamentals` | Ejercicios de JavaScript, landing estática y base para React | En progreso |

`Workcol` es el proyecto que debe recibir las correcciones del senior. `workcol 2` sirve para estudiar y comparar el paso a JPA, pero no debe presentarse como trabajo propio.

`FrontendJavaScript` queda fuera del alcance actual del repositorio y del organizador principal.

## Estado de entregables

### 1. Suite de pruebas en Java

**Carpeta:** `testing-workshop-ejercicios`

- [x] `CarritoTest.java`: sumas, cantidad, descuentos y excepciones.
- [x] `JuegoDeDadosTest.java`: Mockito con `@Mock`, `@InjectMocks` y `when/thenReturn`.
- [x] `PiedraPapelTijeraTest.java`: reglas completas del juego.
- [x] `TareaControllerTest.java`: `@WebMvcTest`, `MockMvc` y servicio simulado.
- [x] La suite pasa habilitando la compatibilidad temporal de Byte Buddy con Java 26.
- [ ] Revisar la evidencia de commits Red-Green-Refactor si la clase exige demostrar el historial TDD, no solo el resultado final.

**Conclusión:** el código del taller está resuelto. El problema observado con Java 26 es de compatibilidad del entorno de Mockito/Byte Buddy.

### 2. SQL

**Archivo:** `SQL/Ejercicio1.sql`

- [x] Creación de `clientes` y `pedidos`.
- [x] Inserción de datos.
- [x] Consultas, `INNER JOIN`, filtro, `GROUP BY`, `HAVING` e índice.
- [ ] Eliminar el segundo `CREATE TABLE pedidos` del final del archivo. Es una definición duplicada y hace que el script falle si se ejecuta completo después de haber creado la tabla en las líneas iniciales.
- [ ] Ejecutar el script completo en MySQL y guardar evidencia del resultado.

### 3. Proyecto principal: API `Workcol`

**Carpeta:** `Workcol`

#### Ya implementado

- [x] Arquitectura por capas: Controller, Service, Repository y Model.
- [x] Inyección por constructor con dependencias `final`.
- [x] Entidades JPA: `Producto`, `Usuario` y `Pedido`.
- [x] Relaciones `@OneToMany` y `@ManyToOne` con `FetchType.LAZY`.
- [x] Repositorios que extienden `JpaRepository`.
- [x] CRUD de productos.
- [x] Precios con `BigDecimal` en entidad, Service y DTO de respuesta.
- [x] Lombok para generar getters, setters y `toString` sin duplicar código.
- [x] DTO de entrada y DTO de respuesta para productos.
- [x] DTOs `record` de entrada y salida para usuarios.
- [x] Validaciones de producto con `@Valid`, `@NotBlank`, `@Size`, `@NotNull` y `@DecimalMin`.
- [x] Validaciones de usuario y duplicados en Service/Repository.
- [x] Excepciones propias para recursos inexistentes y duplicados.
- [x] `GlobalExceptionHandler` con respuestas estructuradas para `400`, `404`, `409` y `500`.
- [x] Paginación y filtro por categoría.
- [x] H2 para pruebas automáticas.
- [x] Tests de contexto y tests web de productos.
- [x] `./mvnw test` ejecutado correctamente con H2.
- [x] El método `findByCategoria(String categoria, Pageable pageable)` ya usa la consulta derivada recomendada por el senior.

#### Pendientes para cerrar los comentarios del senior y Gemini

- [ ] Agregar validaciones específicas de `Pedido` si se expone como recurso.
- [ ] Agregar tests para 404, PUT, DELETE, paginación, filtro por categoría, campos vacíos, precio cero/negativo y duplicados.
- [ ] Decidir si la paginación debe quedar como `/api/productos/pagina` o integrarse en `GET /api/productos?page=0&size=10`, manteniendo una URL orientada al recurso.
- [ ] Configurar explícitamente `spring.jpa.open-in-view=false` y verificar las relaciones LAZY durante las pruebas.
- [ ] Agregar logs SLF4J en operaciones relevantes si la clase lo exige.
- [ ] Actualizar el README cuando se cierre la versión final.

### 4. Ejercicio `EjercicioApiTienda`

**Carpeta:** `EjercicioApiTienda`

- [x] CRUD básico en memoria.
- [x] DTO de respuesta.
- [x] Estados HTTP principales, incluido `201 Created` con `Location`.
- [ ] No continuar agregando aquí JPA, excepciones y paginación si esas mejoras se harán en `Workcol`.
- [ ] Mantenerlo como práctica independiente o referencia del primer ejercicio de API.

### 5. JavaScript y frontend estático

**Carpeta:** `js-es6-fundamentals`

- [x] HTML semántico.
- [x] Flexbox, CSS Grid y diseño responsive.
- [x] Estructura visual de la landing del catálogo.
- [ ] Completar las seis funciones de `catalogo.js`.
- [ ] Insertar las tarjetas en el DOM desde `app.js`.
- [ ] Probar la landing en navegador y confirmar que solo aparecen productos con stock.

### 6. Migración a React

- [ ] Crear una SPA con Vite.
- [ ] Migrar la landing estática.
- [ ] Crear componentes `ProductCard` y `ProductGrid`.
- [ ] Pasar datos mediante Props.
- [ ] Usar `.map()` con `key` estable basada en el ID.
- [ ] Implementar renderizado condicional para estados como carga, catálogo vacío o error.

## Git y Pull Request

### Estado propio

- Repositorio: [Juanlink22/Repo-ejercicios-meli](https://github.com/Juanlink22/Repo-ejercicios-meli).
- PR actual: [Agregar ejercicio SQL](https://github.com/Juanlink22/Repo-ejercicios-meli/pull/1).
- La PR tiene como base `revision`, apunta desde `main` y originalmente solo contiene el archivo SQL; por eso el senior dejó sus observaciones en un único archivo.
- Las mejoras locales de `Workcol`, testing y `js-es6-fundamentals` todavía deben organizarse y confirmarse intencionalmente.

### Qué tomar del repositorio del compañero

El repositorio [DanSantiagoL/PruebaGitMeli](https://github.com/DanSantiagoL/PruebaGitMeli) sirve como referencia de organización: separa los proyectos por tema, tiene varios commits y una PR de backend contra la rama `revision`.

No se deben copiar como contenido de entrega los archivos locales `.idea`, `.DS_Store` ni `out/production`.

### Secuencia sugerida de commits

1. `fix: clean sql exercise`
2. `feat: complete workcol jpa product api`
3. `refactor: use records and bigdecimal in api contracts`
4. `feat: centralize api exceptions`
5. `test: cover product api validation and pagination`
6. `docs: update onboarding delivery organizer`

Después de probar todo, subir los commits a la rama que alimenta la PR y responder cada comentario indicando archivo, cambio realizado y prueba ejecutada.

## Orden de trabajo recomendado

1. Limpiar y probar `SQL/Ejercicio1.sql`.
2. Terminar `Workcol` como único backend principal: primero contratos/`BigDecimal`, después excepciones, validaciones y tests.
3. Actualizar el README y el Postman de `Workcol`.
4. Ejecutar `./mvnw test` y documentar el resultado.
5. Resolver el catálogo JavaScript y la landing.
6. Crear la migración a React.
7. Organizar commits, actualizar la PR y responder la revisión.

## Criterio de finalización

El onboarding se considera organizado cuando:

- `Workcol` es ejecutable con MySQL y testeable con H2.
- La API no expone entidades JPA directamente.
- Los precios usan `BigDecimal`.
- Las validaciones y excepciones tienen respuestas HTTP consistentes.
- La paginación y el filtro por categoría están probados.
- SQL se ejecuta de principio a fin.
- Testing queda verde.
- La landing funciona y existe su versión React.
- La PR contiene commits pequeños, descriptivos y fáciles de revisar.


## Preparación para el viernes

La nota indica que para el viernes se espera principalmente practicar y poder
explicar los conceptos, no solamente tener archivos creados. La nota dice
“viernes 23”, pero el 23/07/2026 corresponde a jueves; el viernes sería
24/07/2026. Conviene confirmar la fecha exacta con el profesor.

### Backend que debo poder explicar

- [ ] Arquitectura por capas: Controller, Service y Repository.
- [ ] Qué hace un repositorio y cómo se conecta con JPA.
- [ ] CRUD completo y verbos HTTP utilizados.
- [ ] Manejo centralizado de excepciones con `@RestControllerAdvice`.
- [ ] DTOs y mappers: por qué no se exponen directamente las entidades.
- [ ] Cómo se documenta la API. Confirmar si el profesor espera Swagger/OpenAPI u otra herramienta.

### Práctica de frontend

- [ ] Practicar estructuras de JavaScript.
- [ ] Repasar ejemplos de HTML y CSS.
- [ ] Practicar conceptos básicos de React.
- [ ] Crear un ejercicio pequeño, por ejemplo un contador.
