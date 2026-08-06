# Proyecto Workcol

Aplicación full stack para gestionar productos y usuarios. El proyecto está
separado en un backend con Spring Boot y un frontend con React/Vite, y puede
ejecutarse completo con Docker Compose.

## Estructura

```text
Proyecto workcol/
├── Workcol/             # Backend Spring Boot, API REST y Swagger
├── Frontend_Workcol/    # Frontend React + Vite
└── docker-compose.yml   # Backend, frontend y MySQL
```

## Tecnologías

- Java 21 y Spring Boot
- Maven Wrapper
- React y Vite
- MySQL 9
- Docker, Docker Compose y Nginx
- OpenAPI/Swagger para documentar la API

## Ejecutar con Docker

Se necesita tener Docker disponible. En macOS con Colima:

```bash
colima start
```

Desde la carpeta del proyecto:

```bash
cd "Proyecto workcol"
docker compose up --build
```

Servicios disponibles:

- Frontend: <http://localhost:5173>
- API backend: <http://localhost:8082>
- Swagger UI: <http://localhost:8082/swagger-ui.html>
- MySQL desde el equipo: puerto `3307`

Para detener los servicios:

```bash
docker compose down
```

Los datos de MySQL se conservan en el volumen `mysql_data`. Para eliminar
también esos datos, ejecuta `docker compose down -v` únicamente si es necesario.

## Ejecutar sin Docker

El backend requiere MySQL y puede iniciarse desde `Proyecto workcol/Workcol`:

```bash
./mvnw spring-boot:run
```

El frontend puede iniciarse desde `Proyecto workcol/Frontend_Workcol`:

```bash
npm install
npm run dev
```

## Pruebas del backend

Desde `Proyecto workcol/Workcol`:

```bash
./mvnw test
```

La documentación Swagger se genera a partir de las anotaciones de los
controllers, como `@Tag`, `@Operation` y `@ApiResponse`.
