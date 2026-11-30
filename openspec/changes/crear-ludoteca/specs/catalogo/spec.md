# Catálogo

## ADDED Requirements
### Requirement: Catálogo y detalle
La aplicación SHALL mostrar juegos populares, portada, Metacritic, plataformas, búsqueda, filtro y detalle.
#### Scenario: Consultar catálogo
- **WHEN** se abre la página o se modifica un filtro
- **THEN** se muestran resultados y paginación o un estado vacío.
### Requirement: Seguridad de credenciales
El servidor SHALL leer RAWG_API_KEY desde entorno. .env SHALL estar ignorado y .env.example no contendrá secretos. El navegador no recibirá la clave ni enlaces RAWG con credenciales.
#### Scenario: Inspección de red
- **WHEN** se inspecciona Network
- **THEN** solo se observan peticiones al proxy sin clave.
### Requirement: Prevención de XSS y errores
La aplicación SHALL usar textContent para datos externos y gestionar 401 y 429 sin revelar información interna.
#### Scenario: Datos maliciosos
- **WHEN** un nombre contiene HTML
- **THEN** se representa como texto sin ejecutarse.
