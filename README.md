# MadeInCap

Catálogo, panel de publicación y proceso de imagen desde Drive.
React + Vite + TypeScript, pensado para un proyecto nuevo en Vercel y una base
de datos nueva en Supabase. Contexto independiente: no comparte repositorio,
base de datos ni despliegue con otros proyectos.

## Rutas

Portada, catálogo, ficha de producto, nosotros, contacto, legales,
`/wireframes` para elegir estructura y `/admin` para el ciclo de publicación.
Detalle en `docs/SITEMAP-Y-WIREFRAMES.md`.

## SEO

Canonical, Open Graph, Twitter Card, robots, sitemap con imágenes y schema
Organization, WebSite, ItemList, Product y BreadcrumbList. Detalle en `docs/SEO.md`.

## Proceso de imagen

Foto del móvil a la carpeta MadeInCap en Drive, composición por código con el
logo exacto, aprobación en el panel y publicación por canal con enlace y estado
registrados. Detalle en `docs/PROCESO-IMAGEN.md`.

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

Variables en `.env.example`. La clave secreta de Supabase solo va en variables
de servidor de Vercel, nunca en el repo ni en el navegador.
