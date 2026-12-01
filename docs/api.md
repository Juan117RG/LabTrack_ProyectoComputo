# API de LabTrack

Base: `/api`. Respuestas correctas: `{ success: true, message, data }`; errores: `{ success: false, message, error: { code, details } }`.

| Método y ruta | Acceso | Operación |
|---|---|---|
| GET /health | Público | Estado de la API |
| POST /auth/register | Público | Crea alumno: name, email, password |
| POST /auth/login | Público | Correo y contraseña; entrega accessToken y cookie HttpOnly |
| POST /auth/refresh-token | Cookie de renovación | Renueva el acceso |
| POST /auth/logout | Autenticado | Revoca la sesión y elimina la cookie |
| GET /equipment | Autenticado | Catálogo; filtro status=available/unavailable |
| POST /equipment | Manager/admin | name (1–20), description (máximo 200), status opcional |
| GET /loans/myloans | Autenticado | Préstamos propios |
| GET /loans | Manager/admin | Todos; filtro status=pending/approved/rejected/returned |
| GET /loans/user/:userId | Manager/admin | Préstamos por alumno |
| GET /loans/:id | Propietario o encargado/admin | Detalle |
| POST /loans | Autenticado, usuario propio | user_id y equipment_id positivos |
| PATCH /loans/:id/approve | Manager | Aprueba pendiente y ocupa el equipo disponible |
| PATCH /loans/:id/reject | Manager | Rechaza solamente pendientes |
| PATCH /loans/:id/return | Manager | Devuelve aprobado; return_condition obligatorio, 1–1000 caracteres sin espacios vacíos |

Las rutas protegidas requieren `Authorization: Bearer <accessToken>`. La interfaz usa `/api/auth/*` de Nuxt para conservar las cookies en el mismo dominio. La cookie no debe copiarse a JavaScript.

Ejemplo de solicitud: `{"user_id": 1, "equipment_id": 2}`. El user_id debe coincidir con la sesión. Ejemplo de devolución: `{"return_condition": "Buen estado, completo y funcionando"}`. El servidor establece returned_at.

Errores frecuentes: 400 validación o estado inválido al aprobar/rechazar; 401 sesión ausente o caducada; 403 permisos insuficientes; 404 registro inexistente; 409 equipo ocupado al aprobar o devolución repetida; 500 fallo interno. Una transacción fallida no debe dejar modificaciones parciales.
