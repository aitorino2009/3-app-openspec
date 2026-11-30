# Memoria de decisión

| Plataforma | Alojamiento | Backend | Plan gratuito | Cuándo elegirla |
|---|---|---|---|---|
| GitHub Pages | Estático | No | Repositorios públicos | Web sin secretos |
| Vercel | Estático y funciones | Sí | Hobby personal, sujeto a límites | Proxy pequeño y frontend |
| Railway | Servidor y contenedores | Sí | Créditos sujetos a condiciones | Backend persistente |
| Netlify | Estático y funciones | Sí | Cuotas sujetas a condiciones | Frontend y proxy alternativo |
| Render | Estático y servidor | Sí | Servicios elegibles con reposo | Backend completo |

Se elige Vercel por sus funciones /api y despliegue desde GitHub. Pages no protege la clave; Railway y Render añaden infraestructura innecesaria; Netlify es viable, pero requeriría adaptar las funciones. Consultar condiciones vigentes antes de desplegar.

La clave se lee desde RAWG_API_KEY en el servidor. No está en el código ni en la plantilla. La respuesta se limita a campos necesarios y booleanos de paginación para evitar enlaces con credenciales. En F12 se espera observar únicamente /api/juegos sin clave. La comprobación real queda pendiente.

Se evita XSS mediante textContent y se previene exposición de secretos por frontend o enlaces de paginación. El proxy público conserva un riesgo de consumo de cuota; se limita el tamaño de página y se aplica caché breve.

## Evidencias pendientes
- Validación de OpenSpec CLI y comandos explore/propose.
- Ejecución de pruebas, auditoría npm y revisión del historial.
- Tablero GitHub Projects: To Do, In Progress, Review / Testing, Done.
- URL pública, configuración de clave y comprobación real en navegador.
- No se afirman pruebas ni despliegues no realizados.
