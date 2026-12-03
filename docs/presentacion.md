# Presentación y evidencias

## Recorrido (5–8 minutos)

1. Explicar el problema: controlar el préstamo de equipo y evitar disponibilidad incorrecta.
2. Mostrar arquitectura: Nuxt/Netlify → Express/Render → PostgreSQL.
3. Entrar como alumno, consultar catálogo y solicitar equipo disponible.
4. Entrar como manager en otra sesión y aprobarlo; recargar y mostrar que ya no está disponible.
5. Registrar devolución con condición; comprobar fecha, historial y disponibilidad restaurada.
6. Mostrar PR revisados, CI y pruebas. Explicar una transacción y el rollback.
7. Explicar las aportaciones reales de ambos con enlaces al historial.

## Evidencia individual

Cada integrante selecciona al menos dos PR sustantivos y una revisión técnica de su autoría. Abrir Commits, Files changed y Reviews para comprobarlo. No atribuir a una sola persona todo el backend o todas las revisiones. Juan trabajó principalmente pantallas e integración; Carlos, backend y autenticación; ambos revisaron y reforzaron operaciones.

## Antes de exponer

- Confirmar login de alumno y manager y preparar un equipo de demostración.
- Abrir las URLs públicas con anticipación para despertar la API gratuita.
- Mostrar datos recargados, no solamente un formulario o una pantalla estática.
- Tener a mano CI, Docker Compose, el diagrama y resultados de pruebas.
- Ocultar contraseñas, JWT_SECRET y URLs de conexión. Nunca grabar archivos privados.
- Guardar capturas y un video de respaldo por si falla la red.

La rama final todavía requiere revisión y publicación. No afirmar que la versión pública incluye modificaciones locales antes del despliegue.
