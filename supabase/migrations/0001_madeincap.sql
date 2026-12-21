-- MadeInCap: esquema inicial. Ejecutar solo en el proyecto Supabase nuevo de MadeInCap.
create extension if not exists pgcrypto;

create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  slug text unique not null,
  name text not null,
  description text,
  category text,
  price_mxn numeric(12,2) not null default 0,
  stock integer not null default 0,
  status text not null default 'draft' check (status in ('draft','review','approved','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete cascade,
  drive_file_id text,
  storage_path text,
  format text check (format in ('original','1080x1080','1080x1350','1080x1920')),
  alt text,
  sha256 text unique,
  created_at timestamptz not null default now()
);

create table public.channels (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  account_label text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.publications (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete cascade,
  channel_id uuid references public.channels(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','approved','published','failed')),
  external_id text,
  url text,
  error text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (product_id, channel_id)
);

create table public.ingestion_files (
  id uuid primary key default gen_random_uuid(),
  drive_file_id text unique not null,
  name text not null,
  sha256 text,
  status text not null default 'new' check (status in ('new','processed','published','review','error')),
  product_id uuid references public.products(id) on delete set null,
  created_at timestamptz not null default now()
);

insert into public.channels (code, name) values
  ('facebook_page','Página de Facebook'),
  ('facebook_marketplace','Facebook Marketplace'),
  ('instagram','Instagram'),
  ('mercado_libre','Mercado Libre'),
  ('google_merchant','Google Merchant'),
  ('piki','Piki')
on conflict (code) do nothing;

alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.channels enable row level security;
alter table public.publications enable row level security;
alter table public.ingestion_files enable row level security;

create policy "productos publicados visibles" on public.products
  for select using (status = 'published');
create policy "imagenes de productos publicados visibles" on public.product_images
  for select using (exists (select 1 from public.products p where p.id = product_id and p.status = 'published'));
-- Escritura solo con clave secreta desde el servidor de Vercel; sin políticas públicas de escritura.
