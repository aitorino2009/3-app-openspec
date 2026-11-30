# Diseño

## Context
Aplicación individual basada en RAWG.
## Goals / Non-Goals
Catálogo, filtros, detalle y protección de secretos; sin cuentas de usuario.
## Decisions
JavaScript modular y proxy Vercel en /api/juegos. El servidor lee RAWG_API_KEY; no se usa prefijo VITE_. Un frontend puro expondría la clave en Network y en el código compilado. El proxy acepta únicamente parámetros permitidos y no devuelve enlaces de paginación originales ni errores internos. Se usa textContent, nunca innerHTML, para nombres y descripciones. .env ignorado y .env.example sin valor.
## Risks / Trade-offs
El proxy público puede consumir cuota; se limita tamaño de página, parámetros y tiempo de espera. Se requiere controlar consumo en producción.
