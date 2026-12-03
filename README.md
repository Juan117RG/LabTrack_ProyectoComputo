# LabTrack

Aplicación de préstamo y devolución de equipos universitarios.

## Arquitectura y enlaces

- Frontend Nuxt 4, Vue 3, TypeScript, Tailwind CSS y Pinia: https://labtrack-computo.netlify.app
- API REST Express 5 en Docker/Render: https://labtrack-api-tdo1.onrender.com/api/health
- Persistencia PostgreSQL en Render; desarrollo local con Docker Compose.

## Instalación local

Requisitos: Docker Desktop encendido, Git y Node.js 22 o superior para herramientas locales.

1. Copia `.env.example` a `.env` en la raíz.
2. Genera tu propio secreto y coloca el resultado en `JWT_SECRET` dentro de `.env`:

```powershell
node -e "console.log(require('crypto').randomBytes(72).toString('base64'))"
```

3. Ejecuta `docker compose up --build -d`.
4. Abre http://localhost:3000. La API está en http://localhost:3001/api/health.

Compose crea PostgreSQL y aplica los archivos SQL al iniciar un volumen nuevo. No borres un volumen con datos para actualizarlo. Para una base existente, usa `DATABASE_URL` y `npm run db:migrate --prefix apps/api`; el ejecutor registra los archivos aplicados en `schema_migrations`, usa una transacción y se puede repetir. En la imagen Docker de la API se puede ejecutar `node dist/scripts/migrate.js`.

## Cuentas y permisos

El registro público crea alumnos. El encargado (`manager`) registra equipos, aprueba, rechaza y confirma devoluciones. El administrador consulta préstamos y administra el catálogo; las decisiones de préstamos están reservadas al encargado.

Para crear cuentas privilegiadas, define de forma privada `DATABASE_URL`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_MANAGER_EMAIL` y `SEED_MANAGER_PASSWORD`. Ejecuta `npm run db:seed --prefix apps/api` o el mismo comando desde el directorio de la API. Las contraseñas deben ser distintas, de al menos 16 caracteres y como máximo 72 bytes. El script conserva las cuentas compatibles existentes y no cambia sus contraseñas. Nunca publiques esos valores.

## Flujo funcional

1. Registra un alumno e inicia sesión.
2. El encargado registra un equipo disponible.
3. El alumno lo solicita desde el catálogo o desde Préstamos.
4. El encargado aprueba o rechaza. La aprobación valida disponibilidad y actualiza préstamo y equipo en una sola transacción.
5. Al recibir el equipo, el encargado registra obligatoriamente su condición. La fecha la establece el servidor.
6. El equipo vuelve a estar disponible y la devolución aparece en Historial, con buscador y orden por fecha.

Cada alumno consulta solamente sus préstamos. La API verifica permisos aunque se manipule la pantalla. Las contraseñas se almacenan con bcrypt, el acceso permanece en memoria mediante Pinia y la renovación usa una cookie HttpOnly del mismo dominio a través de Nuxt. No se guardan tokens en localStorage.

## Calidad

```powershell
npm ci
npm ci --prefix apps/api
npm ci --prefix apps/web
npm run lint
npm test
npm run typecheck
npm run build
```

La prueba de integración real se ejecuta por separado: [instrucciones](docs/testing.md). Crea datos temporales únicamente en una base local dedicada `labtrack_test`, prueba concurrencia y rollback real y elimina sus propios registros al terminar.

## Git y despliegue

Ramas de trabajo desde `develop`, revisión por el compañero y CI antes del merge. Una versión estable pasa a `master` mediante PR aprobado; Netlify y Render reconstruyen automáticamente. No se deben saltar las reglas de revisión.

Variables de Netlify: `NUXT_PUBLIC_API_BASE` y `NUXT_AUTH_API_BASE` apuntan a la API HTTPS. En Render: `DATABASE_URL` interna, `JWT_SECRET` privado, `CORS_ORIGIN` con el dominio Netlify, `NODE_ENV=production` y `DEPLOYMENT_MODE=production` para cookies seguras. Ejecuta migraciones antes de usar nuevas columnas.

## Entrega

- [Arquitectura](docs/architecture.md)
- [API](docs/api.md)
- [Backlog](docs/backlog.md)
- [Pruebas y verificación](docs/testing.md)
- [Guía de presentación y evidencias](docs/presentacion.md)

Las cuentas y los datos de prueba nunca deben incluir contraseñas públicas ni conexiones privadas en capturas o videos. Respaldar PostgreSQL antes de que venza el plan gratuito.
