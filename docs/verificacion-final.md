# Verificación local final · 1 de diciembre de 2026

Rama: final/cierre-proyecto. Sin push, sin PR y sin despliegue de esta versión.

| Comprobación | Resultado |
|---|---|
| ESLint (API, web y prueba de integración) | Correcto |
| Pruebas de API | 63 correctas, 0 fallos |
| TypeScript API y Nuxt | Correcto |
| Build API y web | Correcto |
| Compose aislado, volumen nuevo, tres servicios | Correcto |
| Migraciones desde Node host y desde imagen Docker, repetidas | Correcto |
| PostgreSQL real: dos aprobaciones del mismo equipo | Solo una aprobada; otra 409 |
| PostgreSQL real: aprobar y rechazar concurrentemente | Una decisión aceptada; datos coherentes |
| PostgreSQL real: fallo al liberar equipo | Rollback conserva préstamo aprobado y equipo ocupado |
| Condición vacía de devolución | 400 antes de escribir |
| Devolución repetida | 409 |
| Solicitud activa duplicada del mismo alumno/equipo | 409 |
| Permisos de alumno y consultas propias | Correcto |
| Navegador local | Registro, login, catálogo, solicitud, aprobación, devolución e historial/búsqueda comprobados |

El entorno labtrack-final usa PostgreSQL en 54329, API en 13001 y Nuxt en 13000. No se modificó PostgreSQL de Render ni el sitio público. Los registros creados por la prueba automatizada se limpian al finalizar; el ejemplo del ensayo manual queda en la base local para demostración.

CI incluye un job de integración con servicio PostgreSQL aislado. Su configuración está preparada, pero no se ha ejecutado en GitHub porque la rama no se ha subido. La publicación y el ensayo público se harán después de la autorización y revisión del equipo.

## Evidencias de colaboración verificables

- Juan: [PR 18: pantallas de préstamos](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/18), [PR 21: devolución](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/21), [PR 22: historial](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/22), [PR 26: decisiones y pruebas](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/26).
- Carlos: [PR 4: equipos](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/4), [PR 7: préstamos](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/7), [PR 13: autenticación](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/13), [PR 24: refuerzo transaccional](https://github.com/Juan117RG/LabTrack_ProyectoComputo/pull/24).
- En cada PR abrir Reviews para mostrar las revisiones reales; no confundir ser autor, aprobar y hacer merge.
