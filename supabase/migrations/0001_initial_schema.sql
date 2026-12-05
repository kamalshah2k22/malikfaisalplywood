-- Malik Faisal Plywood — initial schema (Phase 2 / Phase 7)
-- Scope: 4-page site + admin. No dealers, blog, orders or payments tables (deferred phases).
-- Apply with the Supabase SQL editor or `supabase db push`.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Admin users: signing in is NOT enough; a row here is required.
-- Add admins manually (SQL editor):
--   insert into public.admin_users (user_id) select id from auth.users where email = 'owner@example.com';
-- ---------------------------------------------------------------------------
create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Product categories
-- ---------------------------------------------------------------------------
create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description text,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger product_categories_updated_at
before update on public.product_categories
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Products
-- specifications: JSON array of {"label": "...", "value": "..."} rows, so each
-- product type can carry the spec fields that matter to it (thickness, sheet
-- size, glue type, core, face, grade…) without schema changes.
-- ---------------------------------------------------------------------------
create type public.product_status as enum ('draft', 'published');

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.product_categories (id) on delete restrict,
  name text not null check (char_length(name) between 1 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text,
  description text,
  specifications jsonb not null default '[]'::jsonb check (jsonb_typeof(specifications) = 'array'),
  finish_options text[] not null default '{}',
  applications text[] not null default '{}',
  images text[] not null default '{}',
  is_featured boolean not null default false,
  status public.product_status not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index products_category_idx on public.products (category_id);
create index products_status_idx on public.products (status);

create trigger products_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Testimonials — only real, permission-confirmed content. Unpublished by default.
-- ---------------------------------------------------------------------------
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null check (char_length(quote) between 1 and 1000),
  client_name text,
  client_company text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Inquiries — written by the public Send Inquiry form, read by admins.
-- ---------------------------------------------------------------------------
create type public.inquiry_status as enum ('new', 'contacted', 'closed');

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text check (email is null or char_length(email) <= 200),
  phone text check (phone is null or char_length(phone) <= 40),
  product_interest text check (product_interest is null or char_length(product_interest) <= 200),
  message text not null check (char_length(message) between 1 and 5000),
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  constraint inquiries_contact_required check (email is not null or phone is not null)
);

create index inquiries_status_created_idx on public.inquiries (status, created_at desc);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.admin_users enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.testimonials enable row level security;
alter table public.inquiries enable row level security;

-- admin_users: a signed-in user may see only their own row. No write policies:
-- admins are granted through the SQL editor / service role only.
create policy "admin_users: read own row" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

-- product_categories: public read, admin write
create policy "categories: public read" on public.product_categories
  for select to anon, authenticated using (true);
create policy "categories: admin insert" on public.product_categories
  for insert to authenticated with check ((select public.is_admin()));
create policy "categories: admin update" on public.product_categories
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "categories: admin delete" on public.product_categories
  for delete to authenticated using ((select public.is_admin()));

-- products: public sees published only; admins see everything
create policy "products: public read published" on public.products
  for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
create policy "products: admin insert" on public.products
  for insert to authenticated with check ((select public.is_admin()));
create policy "products: admin update" on public.products
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "products: admin delete" on public.products
  for delete to authenticated using ((select public.is_admin()));

-- testimonials: public sees published only
create policy "testimonials: public read published" on public.testimonials
  for select to anon, authenticated using (is_published or (select public.is_admin()));
create policy "testimonials: admin insert" on public.testimonials
  for insert to authenticated with check ((select public.is_admin()));
create policy "testimonials: admin update" on public.testimonials
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "testimonials: admin delete" on public.testimonials
  for delete to authenticated using ((select public.is_admin()));

-- inquiries: anyone may submit (status forced to 'new'); only admins read/update/delete
create policy "inquiries: public insert" on public.inquiries
  for insert to anon, authenticated with check (status = 'new');
create policy "inquiries: admin read" on public.inquiries
  for select to authenticated using ((select public.is_admin()));
create policy "inquiries: admin update" on public.inquiries
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "inquiries: admin delete" on public.inquiries
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Storage: public bucket for product/category images, admin-only writes
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 8388608, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "product-images: admin insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images' and (select public.is_admin()));
create policy "product-images: admin update" on storage.objects
  for update to authenticated using (bucket_id = 'product-images' and (select public.is_admin()));
create policy "product-images: admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images' and (select public.is_admin()));
