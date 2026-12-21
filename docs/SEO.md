# MadeInCap — SEO desde el principio

Incluido en esta base:

- `lang="es-MX"`, título y descripción por ruta, canonical y hreflang es-MX.
- Open Graph y Twitter Card con imagen por defecto (`/og.svg`).
- `robots.txt` con sitemap y bloqueo de `/admin` y `/wireframes`.
- `sitemap.xml` con extensión de imágenes de Google.
- Schema JSON-LD: Organization, WebSite con SearchAction, ItemList, CollectionPage,
  Product con Offer y BreadcrumbList.
- Manifest PWA, theme-color, enlace para saltar al contenido y HTML semántico.
- Encabezado `X-Robots-Tag: noindex` para panel y wireframes en Vercel.

Pendiente al tener dominio y productos reales:

- Cambiar `madeincap.vercel.app` por el dominio final en canonical, sitemap, robots y schema.
- Generar el sitemap desde Supabase con cada producto y su imagen.
- Pre-generar HTML por producto para que Google y las redes lean precio e imagen sin ejecutar JS.
- Imagen social por producto, alt reales, Search Console e IndexNow.
