-- Run this SQL in your Supabase Dashboard -> SQL Editor

-- 1. Create product_overrides table to store admin edits & new Supabase image URLs
create table if not exists public.product_overrides (
  slug text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by text
);

alter table public.product_overrides enable row level security;

drop policy if exists "Public read product_overrides" on public.product_overrides;
create policy "Public read product_overrides"
  on public.product_overrides for select
  using (true);

drop policy if exists "Authenticated upsert product_overrides" on public.product_overrides;
create policy "Authenticated upsert product_overrides"
  on public.product_overrides for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 2. Create public storage bucket for newly uploaded product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read product-images" on storage.objects;
create policy "Public read product-images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Authenticated upload product-images" on storage.objects;
create policy "Authenticated upload product-images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and auth.role() = 'authenticated');

drop policy if exists "Authenticated delete product-images" on storage.objects;
create policy "Authenticated delete product-images"
  on storage.objects for delete
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');
