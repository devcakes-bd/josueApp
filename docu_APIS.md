# Documentación de Integración API - Josue App

Este documento define los estándares y protocolos para la comunicación entre el cliente frontend (Josue App) y la futura API Backend.

## 1. Autenticación y Seguridad

El sistema utilizará **OAuth 2.0** con **JWT (JSON Web Tokens)** para la autenticación y autorización.

### Flujo de Autenticación

Se recomienda el flujo **Authorization Code con PKCE** (Proof Key for Code Exchange) dado que es una aplicación SPA (Single Page Application).

1.  **Login**: El usuario se autentica contra el servidor de identidad.
2.  **Tokens**: Al autenticarse exitosamente, el cliente recibe:
    - `access_token` (JWT): Vida corta (ej. 15-30 min). Se envía en cada petición.
    - `refresh_token`: Vida larga (ej. 7 días). Se usa para obtener nuevos `access_token` sin loguearse de nuevo.

### Manejo de Tokens

- **Almacenamiento**:
  - `access_token`: En memoria (estado de la aplicación) o `localStorage` (menos seguro, susceptible a XSS). _Recomendación: Memoria o Cookie HttpOnly._
  - `refresh_token`: Cookie `HttpOnly`, `Secure`, `SameSite=Strict` (para prevenir XSS y CSRF).

## 2. Estándares de Comunicación

### Cabeceras (Headers)

Todas las peticiones al servidor deben incluir las siguientes cabeceras:

```http
Content-Type: application/json
Accept: application/json
Authorization: Bearer <access_token>
X-Client-Version: 1.0.0
```

### Estructura de Respuesta (Response Envelope)

Todas las respuestas de la API deben seguir una estructura JSON estandarizada:

**Respuesta Exitosa (HTTP 200-299):**

```json
{
  "success": true,
  "data": { ... },       // Objeto o Array con la información solicitada
  "meta": {              // Opcional: Paginación, metadatos
    "page": 1,
    "limit": 10,
    "total": 150
  },
  "message": "Operación exitosa" // Opcional
}
```

**Respuesta de Error (HTTP 400-599):**

```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS", // Código interno para manejo en frontend
    "message": "Usuario o contraseña incorrectos", // Mensaje legible para el usuario
    "details": [ ... ] // Opcional: Errores de validación de campos
  }
}
```

## 3. Definición de Endpoints (Propuesta)

### A. Autenticación (`/api/v1/auth`)

#### Login

- **POST** `/login`
- **Body**: `{ "email": "...", "password": "..." }`
- **Response**: `{ "token": "...", "user": { ... } }`

#### Refresh Token

- **POST** `/refresh`
- **Body**: `{ "refresh_token": "..." }` (o vía Cookie)
- **Response**: `{ "access_token": "..." }`

### B. Usuarios (`/api/v1/users`)

#### Listar Usuarios

- **GET** `/`
- **Query Params**: `?role=ADMIN&page=1`
- **Response**: Lista de usuarios.

#### Crear Usuario

- **POST** `/`
- **Body**:
  ```json
  {
    "nombre": "Josué",
    "email": "josue@ipuc.org",
    "rol": "Admin",
    "permisos": ["view_reports", "manage_users"]
  }
  ```

### C. Ministerios (`/api/v1/ministerios`)

#### Listar Ministerios

- **GET** `/`
- **Response**: Array de ministerios.

#### Crear Ministerio

- **POST** `/`
- **Body**:
  ```json
  {
    "nombre": "Refanes",
    "icono": "🏠",
    "esRefam": true,
    "barrios": ["Niquía", "Obrero"]
  }
  ```

### D. Integrantes (`/api/v1/integrantes`)

#### Buscar Integrantes

- **GET** `/search`
- **Query Params**: `?q=Juan&ministerio_id=123`
- **Response**: Lista filtrada de integrantes.

### E. Seguimientos (`/api/v1/seguimientos`)

#### Crear Seguimiento

- **POST** `/`
- **Body**:
  ```json
  {
    "integrante_id": "uuid-123",
    "tipo": "Llamada",
    "observacion": "Se realizó visita...",
    "ministerio_id": "uuid-min-456", // Opcional
    "autor_id": "uuid-user-789"
  }
  ```

#### Historial por Integrante

- **GET** `/integrante/:id`
- **Response**: Historial de notas.

## 4. Manejo de Errores Comunes

| HTTP Status | Código Error       | Descripción                 | Acción Frontend                                      |
| :---------- | :----------------- | :-------------------------- | :--------------------------------------------------- |
| **401**     | `UNAUTHORIZED`     | Token inválido o expirado.  | Intentar refresh token. Si falla, redirigir a Login. |
| **403**     | `FORBIDDEN`        | Permisos insuficientes.     | Mostrar mensaje "No tienes permiso".                 |
| **404**     | `NOT_FOUND`        | Recurso no encontrado.      | Mostrar pantalla 404 o mensaje en UI.                |
| **422**     | `VALIDATION_ERROR` | Datos de entrada inválidos. | Resaltar campos erróneos en el formulario.           |
| **500**     | `SERVER_ERROR`     | Error interno.              | Mostrar mensaje "Intente más tarde".                 |
