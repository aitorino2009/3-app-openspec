# Ludoteca

Catálogo de videojuegos con JavaScript modular, RAWG y proxy de servidor. Sin dependencias de ejecución externas.

## Inicio local
Requiere Node.js 22 o superior. Copia `.env.example` a `.env` y configura allí tu clave personal de [RAWG](https://rawg.io/apidocs). Nunca la publiques.

```sh
npm install
npm test
npm audit
npm run dev
```
Abre http://localhost:3000.

## Despliegue
Importa el repositorio en Vercel, selecciona `main` y añade `RAWG_API_KEY` en Environment Variables. Despliega y comprueba Network en F12. No se ha configurado todavía una URL pública.

## Documentación
- [Artefactos OpenSpec](openspec/changes/crear-ludoteca/)
- [Memoria de decisión](memoria-final.md)

Para validar los artefactos, instala OpenSpec CLI y ejecuta `openspec validate crear-ludoteca --strict`. La inicialización y los comandos interactivos del enunciado aún requieren verificación.
