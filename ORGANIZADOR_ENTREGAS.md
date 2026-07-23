# Organizador de entregas - Onboarding

**Actualizado:** 23 de julio de 2026
**Workspace:** `06_Onboarding`

Este documento consolida la exportación de Gemini, el estado de los archivos locales, la revisión del PR de la rama revision.

## Decisión de organización

Para responder los comentarios del PR y completar el backend se trabajará con **un solo proyecto principal: `Workcol`**.

| Carpeta | Uso definido | Estado |
|---|---|---|
| `Workcol` | Proyecto integrador principal de API, JPA, validaciones, errores, paginación y tests | Correcciones principales completadas; cierre de calidad pendiente |
| `EjercicioApiTienda` | Ejercicio básico de CRUD en memoria; conservar como práctica, pero no duplicar aquí el trabajo principal | Secundario |
| `workcol 2` | Copia de referencia de la profesora para comparar/restaurar JPA | No es entregable propio |
| `testing-workshop-ejercicios` | Entrega independiente del módulo de Testing | Prácticamente completo |
| `SQL/Ejercicio1.sql` | Entrega independiente del módulo SQL | Requiere corrección y prueba |
| `FrontendJavaScript` | Carpeta activa de práctica de JavaScript, DOM, HTML/CSS y mini catálogo | En progreso |
| `js-es6-fundamentals` | Material de workshop y landing de referencia para completar | Parcial |

`Workcol` es el proyecto que debe recibir las correcciones del senior. `workcol 2` sirve para estudiar y comparar el paso a JPA, pero no debe presentarse como trabajo propio.

`FrontendJavaScript` pasa a ser la carpeta activa para continuar la práctica de frontend. `js-es6-fundamentals` se conserva como material de workshop y como referencia de la landing que todavía tiene ejercicios pendientes.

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
- [x] Eliminar el segundo `CREATE TABLE pedidos` del final del archivo.
- [ ] Revisar la definición de `pedidos`: el archivo local todavía contiene una cadena corrupta en esa línea.
- [ ] Ejecutar el script en una base nueva o agregar una estrategia segura para volver a ejecutarlo sin conflicto de tablas.
- [ ] Guardar evidencia del resultado en MySQL.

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
- [x] Tests de producto para creación `201` con `Location`, validación `400`, recurso inexistente `404` y duplicados `409`.
- [x] Tests de usuario para creación, validación, duplicados y recurso inexistente.
- [x] `./mvnw test` ejecutado correctamente con H2.
- [x] El método `findByCategoria(String categoria, Pageable pageable)` ya usa la consulta derivada recomendada por el senior.

#### Pendientes para cerrar los comentarios del senior y Gemini

- [ ] Agregar validaciones específicas de `Pedido` si se expone como recurso.
- [ ] Agregar tests para PUT, DELETE, paginación y filtro por categoría.
- [ ] Ampliar los tests de validación para cubrir campos vacíos, precio cero y otros casos de borde.
- [ ] Decidir si la paginación debe quedar como `/api/productos/pagina` o integrarse en `GET /api/productos?page=0&size=10`, manteniendo una URL orientada al recurso.
- [ ] Configurar explícitamente `spring.jpa.open-in-view=false` y verificar las relaciones LAZY durante las pruebas.
- [ ] Agregar logs SLF4J en operaciones relevantes si la clase lo exige.
- [x] Crear y actualizar el README de `Workcol` con instalación, endpoints, arquitectura y pruebas.

### 4. Ejercicio `EjercicioApiTienda`

**Carpeta:** `EjercicioApiTienda`

- [x] CRUD básico en memoria.
- [x] DTO de respuesta.
- [x] Estados HTTP principales, incluido `201 Created` con `Location`.
- [ ] No continuar agregando aquí JPA, excepciones y paginación si esas mejoras se harán en `Workcol`.
- [ ] Mantenerlo como práctica independiente o referencia del primer ejercicio de API.

### 5. JavaScript, HTML y frontend estático

**Carpeta activa:** `FrontendJavaScript`

- [x] Página base `01-base` con HTML, CSS y JavaScript.
- [x] Ejercicios DOM de cambiar texto y contador, con sus páginas HTML y estilos.
- [x] Mini catálogo con HTML, CSS, funciones de arrays y simulación de consulta asíncrona.
- [x] Las funciones de `FrontendJavaScript/03-proyectos/mini-catalogo-productos/js/productos.js` tienen implementación.
- [x] La sintaxis de los archivos JavaScript actuales fue validada con Node.
- [ ] Completar ejercicios específicos de eventos, formularios y Fetch; por ahora esas carpetas contienen principalmente consignas y README.
- [ ] Convertir el mini catálogo de salida JSON en una interfaz visual con tarjetas de productos.
- [ ] Verificar los ejercicios directamente en navegador, no solo con validación de sintaxis.

**Material adicional:** `js-es6-fundamentals` ya contiene ejemplos de HTML semántico, Flexbox, Grid y responsive. Su landing de catálogo todavía conserva `TODO` en `catalogo.js` y `app.js`, por lo que no debe marcarse como entrega final.

### 6. Migración a React

- [ ] Crear una SPA con Vite dentro de una carpeta de frontend definida.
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
- El commit `bc4ca92` (`fix: solucionar PR, agregar testing y actualizar Workcol`) ya incluye las correcciones principales de `Workcol`, el taller de testing, el organizador y los materiales de JavaScript.
- `Workcol/README.md` y algunos ajustes de tests/modelos tienen cambios locales posteriores al commit y todavía deben confirmarse.
- `FrontendJavaScript` existe localmente, pero sus archivos aún aparecen como no rastreados por el repositorio principal.
- También quedan cambios locales en SQL, `EjercicioApiTienda` y el ejercicio de Java.


### Próximos commits sugeridos

1. `fix: clean sql exercise`
2. `test: cover workcol update delete and pagination`
3. `feat: complete frontend javascript catalog`
4. `fix: validate sql script execution`
5. `feat: migrate catalog landing to react`

Después de probar cada bloque, subir los commits a la rama que alimenta la PR y responder cada comentario indicando archivo, cambio realizado y prueba ejecutada.

## Orden de trabajo recomendado

1. Corregir la línea dañada de `SQL/Ejercicio1.sql` y ejecutarlo en una base nueva.
2. Completar los tests de `Workcol` para PUT, DELETE, paginación y filtro.
3. Revisar `spring.jpa.open-in-view=false`, logs y validaciones de `Pedido` si son necesarias.
4. Actualizar el Postman de `Workcol` con los casos nuevos.
5. Ejecutar `./mvnw test` y documentar el resultado.
6. Completar el mini catálogo visual en `FrontendJavaScript`.
7. Completar los ejercicios de HTML/CSS pendientes y comprobarlos en navegador.
8. Crear la migración a React.
9. Organizar commits, actualizar la PR y responder la revisión.

## Criterio de finalización

El onboarding se considera organizado cuando:

- `Workcol` es ejecutable con MySQL y testeable con H2.
- La API no expone entidades JPA directamente.
- Los precios usan `BigDecimal`.
- Las validaciones y excepciones tienen respuestas HTTP consistentes.
- La paginación y el filtro por categoría están probados.
- SQL se ejecuta de principio a fin.
- Testing queda verde.
- Los ejercicios base de JavaScript y HTML funcionan en navegador.
- El mini catálogo tiene una interfaz visual terminada.
- Existe la versión React de la landing.
- La PR contiene commits pequeños, descriptivos y fáciles de revisar.


## Preparación para el viernes

Para el viernes se espera principalmente practicar y poder
explicar los conceptos, no solamente tener archivos creados para el viernes
24/07/2026.

### Backend que debo poder explicar

- [x] Arquitectura por capas: Controller, Service y Repository.
- [x] Qué hace un repositorio y cómo se conecta con JPA.
- [ ] CRUD completo y verbos HTTP utilizados.
- [x] Manejo centralizado de excepciones con `@RestControllerAdvice`.
- [x] DTOs y mappers: por qué no se exponen directamente las entidades.
- [ ] Cómo se documenta la API. Confirmar si el profesor espera Swagger/OpenAPI u otra herramienta.

### Práctica de frontend

- [x] Practicar estructuras de JavaScript.
- [ ] Repasar ejemplos de HTML y CSS.
- [ ] Practicar conceptos básicos de React.
- [x] Crear un ejercicio pequeño, por ejemplo un contador.
