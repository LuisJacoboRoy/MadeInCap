# MadeInCap — sitemap y wireframes

## Sitemap del sitio

- `/` Portada: propuesta, destacados y ciclo de publicación.
- `/catalogo` Catálogo con buscador.
- `/catalogo/:categoria` Categoría (ruta prevista al cargar productos reales).
- `/producto/:slug` Ficha con precio, disponibilidad y schema Product.
- `/nosotros` Marca e historia.
- `/contacto` Contacto, horario y canales.
- `/legal/privacidad`, `/legal/terminos`, `/legal/envios-y-devoluciones`.
- `/wireframes` Opciones visuales a elegir (noindex).
- `/admin` Panel (noindex): resumen, entrada e imagen, productos, publicaciones y canales.

## Wireframes a elegir

- **A. Catálogo directo:** hero corto, buscador y rejilla de productos. Para vender rápido.
- **B. Editorial de marca:** imagen grande, colecciones e historia. Para construir marca.
- **C. Panel primero:** estado del ciclo, entrada Drive y cola de aprobación. Para operar diario.

Combinación sugerida: A en público + C en el panel.

## Plantilla elegida

Luis eligió **Next.js Saleor Commerce (Paper)** el 2026-12-21:
https://vercel.com/templates/next.js/nextjs-saleor-commerce
Se adapta su estructura de tienda minimalista a React + Vite (sin Next.js ni
backend Saleor): barra de aviso, encabezado con logo temporal MadeInCap,
categorías, buscar/panel/carrito, hero editorial, categorías, rejilla de
productos con agregar al carrito, boletín y pie. Logo temporal en
`public/logo.svg`, a reemplazar por el logo real de Luis.
