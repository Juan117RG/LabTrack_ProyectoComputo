# Pruebas de la entrega final

## Automatizadas

`npm run lint`, `npm test`, `npm run typecheck` y `npm run build`.

Las pruebas de API simulan conexiones para comprobar rutas, validación y permisos. El ensayo de integración siguiente usa PostgreSQL real y peticiones HTTP reales, no el setup que simula pool.connect.

## PostgreSQL real, aislado de producción

Crea una copia de Compose para pruebas con estos puertos y configuración:

- PostgreSQL: 127.0.0.1:54329 → 5432, POSTGRES_DB=labtrack_test.
- API: 127.0.0.1:13001 → 3001, DATABASE_URL=postgres://labtrack:labtrack_local@db:5432/labtrack_test.
- Web: 127.0.0.1:13000 → 3000, NUXT_PUBLIC_API_BASE=http://localhost:13001, CORS_ORIGIN=http://localhost:13000.
- JWT_SECRET: secreto aleatorio propio de al menos 64 bytes.

El archivo `compose.test.yaml` ya contiene estos cambios. No usa ni borra el volumen normal:

```powershell
# Con JWT_SECRET definido en .env o en esta terminal:
docker compose -p labtrack-test -f compose.yaml -f compose.test.yaml up --build -d
npm run test:integration
docker compose -p labtrack-test -f compose.yaml -f compose.test.yaml stop
```

La prueba solo admite una base local llamada labtrack_test. Crea usuarios y equipos temporales y elimina sus propios registros. No apuntar a producción ni usar una base de pruebas compartida mientras se ejecuta.

Casos: registro/login, roles, dos aprobaciones concurrentes sobre un equipo, decisiones aprobar/rechazar concurrentes, condición obligatoria, devolución repetida, visibilidad propia y rollback ante un fallo real provocado en PostgreSQL mediante un trigger temporal. El trigger se retira al terminar.

## Ensayo manual en producción

Alumno y manager en perfiles diferentes: solicitud → aprobación → recarga → devolución con condición → historial → equipo disponible. Probar que un alumno no puede aprobar, que no puede ver préstamos ajenos y que no puede devolver dos veces. Guardar evidencia sin secretos.

## Resultado local

Docker Compose aislado inició los tres servicios con volumen nuevo. El ensayo de integración real pasó y el ejecutor de migraciones se ejecutó dos veces de manera idempotente. Los resultados finales de lint, pruebas y compilación se registran en docs/verificacion-final.md. El ensayo de las URLs públicas queda pendiente hasta publicar la rama local.
