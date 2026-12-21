import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useParams } from 'react-router-dom'

const SITE = import.meta.env.VITE_SITE_URL || 'https://madeincap.vercel.app'
const DRIVE_URL = 'https://drive.google.com/drive/folders/11Qe4RZL55EdR4GIaFetgQjETHb2ldq9t'

type Product = { slug: string; name: string; price: number; category: string; hue: number; status: string }
const products: Product[] = [
  { slug: 'bolsa-toquilla-chica', name: 'Bolsa de toquilla chica', price: 250, category: 'Bolsas de toquilla', hue: 35, status: 'Borrador' },
  { slug: 'bolsa-toquilla-mediana', name: 'Bolsa de toquilla mediana', price: 350, category: 'Bolsas de toquilla', hue: 45, status: 'En revisión' },
  { slug: 'bolsa-toquilla-grande', name: 'Bolsa de toquilla grande', price: 450, category: 'Bolsas de toquilla', hue: 25, status: 'Aprobado' },
  { slug: 'hamaca-individual', name: 'Hamaca individual', price: 650, category: 'Hamacas', hue: 160, status: 'Publicado' },
  { slug: 'hamaca-matrimonial', name: 'Hamaca matrimonial', price: 950, category: 'Hamacas', hue: 190, status: 'Borrador' },
  { slug: 'artesania-hecha-a-mano', name: 'Artesanía hecha a mano', price: 300, category: 'Otras artesanías', hue: 280, status: 'En revisión' },
]
const money = (n: number) => n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })

function Seo({ title, description, path = '/', noindex = false, schema }: { title: string; description: string; path?: string; noindex?: boolean; schema?: object }) {
  useEffect(() => {
    document.title = title
    const set = (sel: string, attr: string, val: string) => {
      let el = document.head.querySelector(sel) as HTMLElement | null
      if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); document.head.appendChild(el) }
      el.setAttribute(attr, val)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[name="robots"]', 'content', noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large')
    set('link[rel="canonical"]', 'href', SITE + path)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('meta[property="og:url"]', 'content', SITE + path)
    set('meta[property="og:image"]', 'content', SITE + '/og.svg')
    set('meta[name="twitter:title"]', 'content', title)
    set('meta[name="twitter:description"]', 'content', description)
    set('meta[name="twitter:image"]', 'content', SITE + '/og.svg')
    let ld = document.getElementById('ld-json') as HTMLScriptElement | null
    if (!ld) { ld = document.createElement('script'); ld.id = 'ld-json'; ld.type = 'application/ld+json'; document.head.appendChild(ld) }
    ld.textContent = JSON.stringify(schema || {})
  }, [title, description, path, noindex, schema])
  return null
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': SITE + '/#organization', name: 'Capibaras', url: SITE + '/', logo: SITE + '/og.svg' },
    { '@type': 'WebSite', '@id': SITE + '/#website', name: 'Capibaras', url: SITE + '/', inLanguage: 'es-MX', publisher: { '@id': SITE + '/#organization' }, potentialAction: { '@type': 'SearchAction', target: SITE + '/catalogo?q={search_term_string}', 'query-input': 'required name=search_term_string' } },
    { '@type': 'ItemList', name: 'Productos Capibaras', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/producto/${p.slug}`, name: p.name })) },
  ],
}

function CartCount() {
  const [n, setN] = useState(() => Number(localStorage.getItem('mic-cart') || 0))
  useEffect(() => {
    const f = () => setN(Number(localStorage.getItem('mic-cart') || 0))
    window.addEventListener('mic-cart', f); return () => window.removeEventListener('mic-cart', f)
  }, [])
  return <>{n}</>
}
function addToCart() {
  localStorage.setItem('mic-cart', String(Number(localStorage.getItem('mic-cart') || 0) + 1))
  window.dispatchEvent(new Event('mic-cart'))
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <div className="announce">Artesanías hechas a mano · Bolsas de toquilla · Hamacas</div>
      <header className="top">
        <Link className="brand" to="/" aria-label="Capibaras, inicio"><img src={import.meta.env.BASE_URL + 'logo.svg'} alt="Capibaras" width="170" height="42" /></Link>
        <nav aria-label="Principal">
          <NavLink to="/catalogo">Comprar</NavLink>
          <NavLink to="/catalogo">Bolsas de toquilla</NavLink>
          <NavLink to="/catalogo">Hamacas</NavLink>
          <NavLink to="/nosotros">Nosotros</NavLink>
          <NavLink to="/contacto">Contacto</NavLink>
        </nav>
        <nav aria-label="Tienda" className="store-nav">
          <NavLink to="/catalogo" aria-label="Buscar">Buscar</NavLink>
          <NavLink to="/admin" aria-label="Panel">Panel</NavLink>
          <span aria-label="Carrito">Carrito (<CartCount />)</span>
        </nav>
      </header>
      <main id="contenido">{children}</main>
      <footer>
        <strong>Capibaras</strong>
        <nav aria-label="Legal">
          <Link to="/legal/privacidad">Privacidad</Link>
          <Link to="/legal/terminos">Términos</Link>
          <Link to="/legal/envios-y-devoluciones">Envíos y devoluciones</Link>
          <Link to="/wireframes">Wireframes</Link>
        </nav>
        <small>Precios de ejemplo, por confirmar con el catálogo real.</small>
      </footer>
    </>
  )
}

function Card({ p }: { p: Product }) {
  return (
    <article className="card">
      <Link to={`/producto/${p.slug}`} aria-label={`Ver ${p.name}`}>
        <div className="thumb" style={{ background: `linear-gradient(145deg,hsl(${p.hue} 75% 55%),hsl(${p.hue + 50} 80% 35%))` }}>
          <span>Capibaras</span><b>{p.category[0]}</b>
        </div>
      </Link>
      <div className="card-body">
        <small>{p.category}</small>
        <h3><Link to={`/producto/${p.slug}`}>{p.name}</Link></h3>
        <p>{money(p.price)} MXN</p>
        <button className="add" onClick={addToCart}>Agregar al carrito</button>
      </div>
    </article>
  )
}

function Home() {
  return <Shell>
    <Seo title="Capibaras | Catálogo de productos" description="Capibaras: bolsas de toquilla en distintas medidas, hamacas y artesanías hechas a mano. Precios y disponibilidad." schema={orgSchema} />
    <section className="hero">
      <div>
        <p className="eyebrow">Artesanías hechas a mano</p>
        <h1>Capibaras</h1>
        <p className="lead">Bolsas de toquilla en distintas medidas, hamacas y otras artesanías elaboradas a mano en un penal. Cada pieza apoya el trabajo y la reinserción de quienes la hacen.</p>
        <div className="actions"><Link className="btn" to="/catalogo">Comprar ahora</Link><Link className="btn ghost" to="/nosotros">Conoce la marca</Link></div>
      </div>
      <div className="hero-art" aria-hidden="true"><img src={import.meta.env.BASE_URL + 'logo.svg'} alt="" width="420" /></div>
    </section>
    <section className="section">
      <div className="section-head"><h2>Destacados</h2><Link to="/catalogo">Ver todo</Link></div>
      <div className="grid">{products.slice(0, 3).map(p => <Card key={p.slug} p={p} />)}</div>
    </section>
    <section className="section">
      <div className="section-head"><h2>Categorías</h2></div>
      <div className="grid">{['Bolsas de toquilla', 'Hamacas', 'Otras artesanías'].map(c => (
        <Link key={c} className="cat-tile" to="/catalogo"><span>{c}</span><small>Comprar →</small></Link>))}
      </div>
    </section>
    <section className="section newsletter">
      <h2>Entérate primero</h2>
      <p>Nuevos productos y ofertas, sin spam.</p>
      <form onSubmit={e => e.preventDefault()}><label>Correo<input type="email" required placeholder="tu@correo.com" /></label><button className="btn" type="submit">Suscribirme</button></form>
    </section>
    <section className="section steps">
      <h2>El ciclo Capibaras</h2>
      <ol>
        <li><b>Captura</b><span>Sube la foto desde el móvil a Drive.</span></li>
        <li><b>Composición</b><span>Recorte, formatos y logo exacto por código.</span></li>
        <li><b>Aprobación</b><span>Nombre, precio, texto y canales.</span></li>
        <li><b>Publicación</b><span>Enlace y estado por plataforma, sin duplicar.</span></li>
      </ol>
    </section>
  </Shell>
}

function Catalog() {
  const [q, setQ] = useState('')
  const list = products.filter(p => (p.name + p.category).toLowerCase().includes(q.toLowerCase()))
  return <Shell>
    <Seo title="Catálogo | Capibaras" description="Catálogo Capibaras: bolsas de toquilla, hamacas y artesanías hechas a mano, con precios en pesos mexicanos." path="/catalogo" schema={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Catálogo Capibaras', url: SITE + '/catalogo', inLanguage: 'es-MX' }} />
    <section className="section">
      <p className="eyebrow">Catálogo</p><h1>Productos</h1>
      <label className="search">Buscar<input value={q} onChange={e => setQ(e.target.value)} placeholder="Nombre o categoría" /></label>
      <div className="grid">{list.map(p => <Card key={p.slug} p={p} />)}</div>
      {!list.length && <p>No hay productos con ese criterio.</p>}
    </section>
  </Shell>
}

function ProductPage() {
  const { slug } = useParams()
  const p = products.find(x => x.slug === slug) || products[0]
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Product', name: p.name, category: p.category, brand: { '@type': 'Brand', name: 'Capibaras' }, image: SITE + '/og.svg', offers: { '@type': 'Offer', priceCurrency: 'MXN', price: p.price, availability: 'https://schema.org/InStock', url: `${SITE}/producto/${p.slug}` } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Catálogo', item: SITE + '/catalogo' }, { '@type': 'ListItem', position: 3, name: p.name }] },
  ] }
  return <Shell>
    <Seo title={`${p.name} | Capibaras`} description={`${p.name} de Capibaras por ${money(p.price)} MXN. Consulta disponibilidad y envío.`} path={`/producto/${p.slug}`} schema={schema} />
    <section className="section product">
      <div className="thumb big" style={{ background: `linear-gradient(145deg,hsl(${p.hue} 75% 55%),hsl(${p.hue + 50} 80% 35%))` }}><span>Capibaras</span><b>{p.category[0]}</b></div>
      <div>
        <nav aria-label="Migas de pan"><Link to="/">Inicio</Link> / <Link to="/catalogo">Catálogo</Link> / {p.name}</nav>
        <p className="eyebrow">{p.category}</p><h1>{p.name}</h1>
        <p className="price">{money(p.price)} MXN</p>
        <p>Ficha de ejemplo. Aquí van descripción real, variantes, existencias, envío y botón de compra o contacto.</p>
        <div className="actions"><button className="btn" onClick={addToCart}>Agregar al carrito</button><Link className="btn ghost" to="/contacto">Preguntar</Link></div>
      </div>
    </section>
  </Shell>
}

function Simple({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  return <Shell><Seo title={`${title} | Capibaras`} description={`${title} de Capibaras.`} path={path} /><section className="section narrow"><h1>{title}</h1>{children}</section></Shell>
}

function Wireframes() {
  const options = [
    { id: 'A', name: 'Catálogo directo', desc: 'Hero corto y rejilla de productos desde el primer pantallazo. Para vender rápido.', blocks: ['Logo · Catálogo · Panel', 'Hero + buscador', 'Productos 3 × 2', 'Canales y contacto'] },
    { id: 'B', name: 'Editorial de marca', desc: 'Imagen grande, historia y colecciones. Para construir marca antes que precio.', blocks: ['Logo centrado', 'Imagen a pantalla completa', 'Colecciones', 'Historia + destacados'] },
    { id: 'C', name: 'Panel primero', desc: 'Entrada al ciclo de publicación y métricas. Para operar diario desde el móvil.', blocks: ['Estado del ciclo', 'Entrada Drive', 'Cola de aprobación', 'Publicaciones por canal'] },
  ]
  return <Shell>
    <Seo title="Wireframes | Capibaras" description="Opciones de estructura visual para Capibaras." path="/wireframes" noindex />
    <section className="section">
      <p className="eyebrow">A elegir</p><h1>Wireframes</h1>
      <p className="lead">Tres estructuras para la portada. Se puede combinar: por ejemplo A para público y C para el panel.</p>
      <div className="grid">{options.map(o => (
        <article className="wire" key={o.id}>
          <h2>Opción {o.id}: {o.name}</h2><p>{o.desc}</p>
          <div className="wire-frame">{o.blocks.map(b => <div key={b}>{b}</div>)}</div>
        </article>))}
      </div>
      <h2>Sitemap propuesto</h2>
      <pre className="tree">{`/                         Portada
/catalogo                 Catálogo y buscador
/catalogo/:categoria      Categoría
/producto/:slug           Ficha con precio y schema Product
/nosotros                 Marca e historia
/contacto                 Contacto y canales
/legal/privacidad         Aviso de privacidad
/legal/terminos           Términos
/legal/envios-y-devoluciones
/admin                    Panel (noindex)
  /admin/entrada          Drive y proceso de imagen
  /admin/productos        Productos y estados
  /admin/publicaciones    Cola y enlaces por canal
  /admin/canales          Cuentas conectadas`}</pre>
    </section>
  </Shell>
}

function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  return <Shell>
    <Seo title={`${title} | Panel Capibaras`} description="Panel interno Capibaras." path="/admin" noindex />
    <section className="section">
      <p className="eyebrow">Panel interno</p><h1>{title}</h1>
      <nav className="admin-nav" aria-label="Panel">
        <NavLink to="/admin">Resumen</NavLink><NavLink to="/admin/entrada">Entrada e imagen</NavLink>
        <NavLink to="/admin/productos">Productos</NavLink><NavLink to="/admin/publicaciones">Publicaciones</NavLink><NavLink to="/admin/canales">Canales</NavLink>
      </nav>
      {children}
    </section>
  </Shell>
}

function AdminHome() {
  return <AdminShell title="Resumen del ciclo">
    <div className="stats">
      <div><b>{products.length}</b><span>productos de ejemplo</span></div>
      <div><b>1</b><span>carpeta Drive conectada</span></div>
      <div><b>0</b><span>publicaciones reales</span></div>
      <div><b>4</b><span>pasos del ciclo</span></div>
    </div>
    <p><a href={DRIVE_URL} target="_blank" rel="noreferrer">Abrir carpeta MadeInCap en Drive</a> y subir fotos a <b>01 Entrada móvil</b>.</p>
  </AdminShell>
}

function AdminEntry() {
  const [name, setName] = useState('Producto nuevo')
  const [price, setPrice] = useState('499')
  const [out, setOut] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const compose = (file: File) => {
    const img = new Image()
    img.onload = () => {
      const c = canvasRef.current; if (!c) return
      const ctx = c.getContext('2d'); if (!ctx) return
      const size = 1080; c.width = size; c.height = size
      const scale = Math.max(size / img.width, size / (size - 170))
      const w = img.width * scale, h = img.height * scale
      ctx.fillStyle = '#111'; ctx.fillRect(0, 0, size, size)
      ctx.drawImage(img, (size - w) / 2, ((size - 170) - h) / 2, w, h)
      ctx.fillStyle = '#0b0b0f'; ctx.fillRect(0, size - 170, size, 170)
      ctx.fillStyle = '#c8f169'; ctx.font = 'bold 54px system-ui'; ctx.fillText('Capibaras', 48, size - 96)
      ctx.fillStyle = '#fff'; ctx.font = '42px system-ui'
      ctx.fillText(`${name} · $${price} MXN`, 48, size - 38)
      setOut(c.toDataURL('image/jpeg', 0.9))
      URL.revokeObjectURL(img.src)
    }
    img.src = URL.createObjectURL(file)
  }
  return <AdminShell title="Entrada y proceso de imagen">
    <ol className="pipeline">
      <li>Foto del móvil a Drive / 01 Entrada móvil</li>
      <li>Detección y registro del archivo</li>
      <li>Composición 1080×1080, 1080×1350 y 1080×1920 con logo exacto</li>
      <li>Revisión y aprobación</li>
      <li>Publicación por canal y archivo en 03 Publicadas</li>
    </ol>
    <div className="form">
      <label>Nombre<input value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Precio MXN<input inputMode="numeric" value={price} onChange={e => setPrice(e.target.value)} /></label>
      <label>Foto<input type="file" accept="image/*" onChange={e => e.target.files?.[0] && compose(e.target.files[0])} /></label>
    </div>
    <canvas ref={canvasRef} className="preview" aria-label="Vista previa de la pieza compuesta" />
    {out && <p><a className="btn" href={out} download="madeincap-1080x1080.jpg">Descargar pieza 1080×1080</a></p>}
    <p><a href={DRIVE_URL} target="_blank" rel="noreferrer">Abrir la carpeta MadeInCap en Drive</a></p>
  </AdminShell>
}

function AdminTable({ title, rows }: { title: string; rows: string[][] }) {
  return <AdminShell title={title}>
    <div className="table-wrap"><table><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => i === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
  </AdminShell>
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalog />} />
        <Route path="/producto/:slug" element={<ProductPage />} />
        <Route path="/nosotros" element={<Simple title="Nosotros" path="/nosotros"><p>Capibaras es un proyecto de artesanías: bolsas de toquilla en distintas medidas, hamacas y otras piezas hechas a mano en un penal. Cada compra reconoce el oficio de las personas que las elaboran y apoya su proceso de reinserción.</p></Simple>} />
        <Route path="/contacto" element={<Simple title="Contacto" path="/contacto"><p>Canales de contacto, horario y ubicación. Pendiente de completar con los datos reales.</p></Simple>} />
        <Route path="/legal/privacidad" element={<Simple title="Aviso de privacidad" path="/legal/privacidad"><p>Pendiente de completar con responsable, finalidades y derechos ARCO.</p></Simple>} />
        <Route path="/legal/terminos" element={<Simple title="Términos" path="/legal/terminos"><p>Pendiente de completar con condiciones de venta, pago y entrega.</p></Simple>} />
        <Route path="/legal/envios-y-devoluciones" element={<Simple title="Envíos y devoluciones" path="/legal/envios-y-devoluciones"><p>Pendiente de completar con costos, tiempos, cobertura y devoluciones.</p></Simple>} />
        <Route path="/wireframes" element={<Wireframes />} />
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/entrada" element={<AdminEntry />} />
        <Route path="/admin/productos" element={<AdminTable title="Productos" rows={[['Producto', 'Categoría', 'Precio', 'Estado'], ...products.map(p => [p.name, p.category, money(p.price), p.status])]} />} />
        <Route path="/admin/publicaciones" element={<AdminTable title="Publicaciones" rows={[['Producto', 'Canal', 'Estado', 'Enlace'], ['—', 'Facebook', 'Pendiente', '—'], ['—', 'Instagram', 'Pendiente', '—'], ['—', 'Mercado Libre', 'Pendiente', '—'], ['—', 'Google Merchant', 'Pendiente', '—']]} />} />
        <Route path="/admin/canales" element={<AdminTable title="Canales" rows={[['Canal', 'Cuenta', 'Estado'], ['Drive', 'MadeInCap', 'Carpeta creada'], ['Facebook', 'Por crear', 'Pendiente'], ['Instagram', 'Por conectar', 'Pendiente'], ['Mercado Libre', 'Por autorizar', 'Pendiente'], ['Google Merchant', 'Por registrar', 'Pendiente']]} />} />
        <Route path="*" element={<Simple title="Página no encontrada" path="/404"><p>La ruta no existe. <Link to="/catalogo">Ir al catálogo</Link>.</p></Simple>} />
      </Routes>
    </BrowserRouter>
  )
}
