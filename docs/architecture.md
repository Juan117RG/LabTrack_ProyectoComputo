# Arquitectura

```mermaid
flowchart LR
  U[Alumno / Encargado] --> W[Nuxt 4 · Vue 3 · Tailwind · Pinia]
  W --> A[Express 5 · TypeScript · Zod]
  A --> D[(PostgreSQL)]
  W -. Netlify .-> N[Frontend público]
  A -. Docker en Render .-> R[API pública]
```

## Capas

- Página Vue: captura formularios, estados de carga y mensajes.
- useAuth y store session: token en memoria; reintento único tras renovar acceso.
- Proxy Nuxt de autenticación: cookie HttpOnly del mismo dominio.
- Routes/middleware: autenticación, roles y validación Zod.
- Controller: traduce resultados y errores a HTTP.
- Service: coordina las reglas de negocio.
- Repository: consultas parametrizadas y transacciones en una sola conexión.

## Persistencia y concurrencia

users guarda email, bcrypt password_hash, rol, active y token_version. equipment contiene disponibilidad. loans enlaza usuario y equipo, estado y fechas. loan_events existe en el modelo inicial y queda reservado para una futura bitácora detallada; el historial actual consulta loans y no depende de esa tabla.

Aprobar y rechazar bloquean el mismo préstamo con SELECT FOR UPDATE antes de validar su estado. Aprobar bloquea también el equipo y comprueba que esté disponible. Un índice parcial impide dos préstamos aprobados del mismo equipo. Devolver solo acepta aprobados y actualiza la disponibilidad en la misma transacción. Los errores hacen ROLLBACK y siempre se libera la conexión.

## Entornos

Local: Docker Compose crea web, api y db. Producción: Netlify sirve Nuxt; Render construye docker/api.Dockerfile y conecta a PostgreSQL mediante su URL interna. Los secretos se configuran fuera de Git. Los merges revisados a master disparan los despliegues.
