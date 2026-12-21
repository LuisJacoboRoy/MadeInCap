# MadeInCap — proceso de generación de imagen

Carpeta raíz en Drive: **MadeInCap**
https://drive.google.com/drive/folders/11Qe4RZL55EdR4GIaFetgQjETHb2ldq9t

Subcarpetas:

1. `01 Entrada móvil` — la foto tal como sale del teléfono.
2. `02 Procesadas` — piezas compuestas listas para revisar.
3. `03 Publicadas` — originales ya publicados, archivados por fecha.
4. `04 Logo y marca` — logo original y recursos de marca.
5. `05 Revisar` — fotos con problema: borrosas, duplicadas o sin datos.

## Ciclo

1. Captura: subir la foto a `01 Entrada móvil` desde el móvil.
2. Registro: detectar el archivo, calcular huella para no duplicar y crear el producto en borrador en Supabase.
3. Composición por código, sin deformar el logo: 1080×1080 (feed), 1080×1350 (retrato) y
   1080×1920 (historia/reel), con nombre, precio y marca en capa fija.
4. Revisión: aprobar o corregir nombre, precio, texto y canales en el panel.
5. Publicación: enviar a cada canal aprobado y guardar enlace, estado y fecha en Supabase.
6. Archivo: mover el original a `03 Publicadas` y la pieza final a Supabase Storage.

La pantalla `/admin/entrada` ya compone una pieza 1080×1080 de prueba en el navegador.
