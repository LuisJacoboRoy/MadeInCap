# AGENTS.md — MadeInCap (Capibaras)

Instrucciones para cualquier agente de IA que trabaje en este repositorio,
incluido el Muse de Omar López, desarrollador junior del proyecto.
El responsable del proyecto es Luis Jacobo Santos Roy.

## Alcance

- Trabaja solo en este repositorio: `LuisJacoboRoy/MadeInCap`,
  el sitio Capibaras de artesanías (https://madeincap.vercel.app/).
- No toques ningún otro repositorio.
- No modifiques Supabase, Vercel ni variables de entorno. Producción se
  actualiza sola cuando un cambio aprobado llega a `main`.
- Nunca pongas claves, tokens ni secretos en el código. Las variables van
  según `.env.example`; la clave secreta de Supabase solo vive en variables
  de servidor de Vercel, nunca en el repo ni en el navegador.

## Antes de empezar

1. Lee `README.md` y la documentación en `docs/` que aplique a la tarea
   (`docs/SITEMAP-Y-WIREFRAMES.md`, `docs/SEO.md`, `docs/PROCESO-IMAGEN.md`).
2. El proyecto es React + Vite + TypeScript. El código vive en `src/`
   (`src/App.tsx`, `src/index.css`, `src/lib/`).

## Tarea actual de Omar

Ayudar a agregar y ordenar las categorías de productos del catálogo:

- Bolsas de toquilla
- Hamacas
- Otras artesanías

## Reglas de trabajo

- Haz cambios pequeños, uno por vez, y fáciles de revisar.
- Verifica que el proyecto compile antes de entregar:
  `npm install`, `npm run build` y `npm run lint`.
- Muestra primero una vista previa del cambio.
- **No subas nada a `main` ni a producción sin el OK de Luis.**
  Trabaja en una rama o entrega el cambio para revisión.
- No cambies precios, nombres de productos ni textos legales sin que
  Luis lo pida explícitamente.
- Al terminar cada cambio, reporta: qué archivos tocaste, qué cambió
  en pantalla y qué debe revisar Luis.

## Si algo no está claro

Pregunta antes de inventar: categorías, precios, fotos o datos de
contacto no se suponen.
