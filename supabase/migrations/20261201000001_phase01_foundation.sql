-- ============================================================================
-- The Bahar Foods — Phase 01 Foundation Schema
-- ============================================================================
-- Notes:
-- 1. All monetary values are stored in integer minor units (paise: 1 INR = 100 paise).
-- 2. RLS is enabled on all tables in the `public` schema.
-- 3. Authorization uses `private.is_admin()` (never `user_metadata` or `auth.role()`).
-- ============================================================================

create extension if not exists pgcrypto;

-- Non-exposed schema for internal security helpers
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

-- ----------------------------------------------------------------------------
-- 1. Updated-at trigger helper
-- ----------------------------------------------------------------------------
create or replace function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. Roles, User Roles & Profiles
-- ----------------------------------------------------------------------------
create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code in ('customer', 'store_admin', 'super_admin')),
  name text not null,
  description text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  preferred_locale text not null default 'mr' check (preferred_locale in ('mr', 'en')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  assigned_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, role_id)
);

create index if not exists idx_user_roles_user_id on public.user_roles(user_id);
create index if not exists idx_user_roles_role_id on public.user_roles(role_id);

-- Security helper: checks if the authenticated caller holds an admin role.
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = (select auth.uid())
      and r.code in ('store_admin', 'super_admin')
  );
$$;

revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to authenticated;

-- Auto-create profile & default customer role on signup
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer_role_id uuid;
begin
  insert into public.profiles (id, full_name, preferred_locale)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case
      when (new.raw_user_meta_data ->> 'preferred_locale') in ('mr', 'en')
        then new.raw_user_meta_data ->> 'preferred_locale'
      else 'mr'
    end
  )
  on conflict (id) do nothing;

  select id into v_customer_role_id
  from public.roles
  where code = 'customer'
  limit 1;

  if v_customer_role_id is not null then
    insert into public.user_roles (user_id, role_id)
    values (new.id, v_customer_role_id)
    on conflict (user_id, role_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function private.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Media Assets
-- ----------------------------------------------------------------------------
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_provider text not null default 'supabase' check (storage_provider in ('supabase', 'r2', 's3')),
  bucket_name text not null,
  storage_path text not null,
  public_url text,
  mime_type text not null,
  byte_size integer not null check (byte_size >= 0),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  alt_text_mr text,
  alt_text_en text,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (bucket_name, storage_path)
);

create trigger trg_media_assets_updated_at
  before update on public.media_assets
  for each row execute function private.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Categories & Translations
-- ----------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  parent_id uuid references public.categories(id) on delete set null,
  image_asset_id uuid references public.media_assets(id) on delete set null,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_categories_published_order
  on public.categories(is_published, display_order);

create table if not exists public.category_translations (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  locale text not null check (locale in ('mr', 'en')),
  name text not null,
  description text,
  seo_title text,
  seo_description text,
  unique (category_id, locale)
);

create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function private.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. Products, Translations, Variants & Images
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique,
  sku_prefix text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_featured boolean not null default false,
  is_bestseller boolean not null default false,
  is_sample boolean not null default false,
  dietary_type text not null default 'veg' check (dietary_type in ('veg', 'jain', 'vegan')),
  shelf_life_days integer check (shelf_life_days is null or shelf_life_days > 0),
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_products_category_status
  on public.products(category_id, status);
create index if not exists idx_products_featured
  on public.products(is_featured, status) where status = 'published';

create table if not exists public.product_translations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  locale text not null check (locale in ('mr', 'en')),
  name text not null,
  short_description text,
  description text,
  ingredients text,
  allergens text,
  storage_instructions text,
  seo_title text,
  seo_description text,
  unique (product_id, locale)
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  label_mr text not null,
  label_en text not null,
  weight_grams integer check (weight_grams is null or weight_grams > 0),
  price_paise integer not null check (price_paise >= 0),
  compare_at_paise integer check (compare_at_paise is null or compare_at_paise >= price_paise),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_default boolean not null default false,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_product_variants_product_id
  on public.product_variants(product_id, is_active, display_order);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  media_asset_id uuid not null references public.media_assets(id) on delete cascade,
  is_cover boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  unique (product_id, media_asset_id)
);

create index if not exists idx_product_images_product_order
  on public.product_images(product_id, display_order);

create trigger trg_products_updated_at
  before update on public.products
  for each row execute function private.set_updated_at();

create trigger trg_product_variants_updated_at
  before update on public.product_variants
  for each row execute function private.set_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Homepage Banners & Website Settings
-- ----------------------------------------------------------------------------
create table if not exists public.homepage_banners (
  id uuid primary key default gen_random_uuid(),
  placement text not null default 'hero' check (placement in ('announcement', 'hero', 'festive', 'secondary')),
  title_mr text not null,
  title_en text not null,
  subtitle_mr text,
  subtitle_en text,
  cta_label_mr text,
  cta_label_en text,
  cta_href text,
  media_asset_id uuid references public.media_assets(id) on delete set null,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.website_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_homepage_banners_updated_at
  before update on public.homepage_banners
  for each row execute function private.set_updated_at();

create trigger trg_website_settings_updated_at
  before update on public.website_settings
  for each row execute function private.set_updated_at();

-- ----------------------------------------------------------------------------
-- 7. Audit Logs
-- ----------------------------------------------------------------------------
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- ----------------------------------------------------------------------------
-- 8. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.media_assets enable row level security;
alter table public.categories enable row level security;
alter table public.category_translations enable row level security;
alter table public.products enable row level security;
alter table public.product_translations enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.homepage_banners enable row level security;
alter table public.website_settings enable row level security;
alter table public.audit_logs enable row level security;

-- Roles: authenticated users can read role definitions; admins manage
create policy "roles_select_authenticated"
  on public.roles for select
  to authenticated
  using (true);

create policy "roles_admin_all"
  on public.roles for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Profiles: users read/update own profile; admins read all
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or private.is_admin());

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- User Roles: users can read own roles; ONLY admins can assign/modify roles
create policy "user_roles_select_own_or_admin"
  on public.user_roles for select
  to authenticated
  using ((select auth.uid()) = user_id or private.is_admin());

create policy "user_roles_admin_manage"
  on public.user_roles for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Media Assets: public read, admin write
create policy "media_assets_public_select"
  on public.media_assets for select
  to anon, authenticated
  using (true);

create policy "media_assets_admin_manage"
  on public.media_assets for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Categories & Translations: public reads published; admin manages all
create policy "categories_public_select"
  on public.categories for select
  to anon, authenticated
  using (is_published = true or private.is_admin());

create policy "categories_admin_manage"
  on public.categories for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

create policy "category_translations_public_select"
  on public.category_translations for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.categories c
      where c.id = category_id
        and (c.is_published = true or private.is_admin())
    )
  );

create policy "category_translations_admin_manage"
  on public.category_translations for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Products, Translations, Variants & Images: public reads published; admin manages all
create policy "products_public_select"
  on public.products for select
  to anon, authenticated
  using (status = 'published' or private.is_admin());

create policy "products_admin_manage"
  on public.products for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

create policy "product_translations_public_select"
  on public.product_translations for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_id
        and (p.status = 'published' or private.is_admin())
    )
  );

create policy "product_translations_admin_manage"
  on public.product_translations for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

create policy "product_variants_public_select"
  on public.product_variants for select
  to anon, authenticated
  using (
    is_active = true and exists (
      select 1 from public.products p
      where p.id = product_id
        and (p.status = 'published' or private.is_admin())
    )
  );

create policy "product_variants_admin_manage"
  on public.product_variants for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

create policy "product_images_public_select"
  on public.product_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_id
        and (p.status = 'published' or private.is_admin())
    )
  );

create policy "product_images_admin_manage"
  on public.product_images for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Homepage Banners: public reads published; admin manages all
create policy "homepage_banners_public_select"
  on public.homepage_banners for select
  to anon, authenticated
  using (is_published = true or private.is_admin());

create policy "homepage_banners_admin_manage"
  on public.homepage_banners for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Website Settings: public reads only is_public=true; admin manages all
create policy "website_settings_public_select"
  on public.website_settings for select
  to anon, authenticated
  using (is_public = true or private.is_admin());

create policy "website_settings_admin_manage"
  on public.website_settings for all
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Audit Logs: admin-only read and insert
create policy "audit_logs_admin_select"
  on public.audit_logs for select
  to authenticated
  using (private.is_admin());

create policy "audit_logs_admin_insert"
  on public.audit_logs for insert
  to authenticated
  with check (private.is_admin());

-- ----------------------------------------------------------------------------
-- 9. Storage Bucket & Policies (product-media)
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-media',
  'product-media',
  true,
  5242880,
  array['image/webp', 'image/jpeg', 'image/png', 'image/avif']
)
on conflict (id) do nothing;

create policy "product_media_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'product-media');

create policy "product_media_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-media' and private.is_admin());

create policy "product_media_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-media' and private.is_admin())
  with check (bucket_id = 'product-media' and private.is_admin());

create policy "product_media_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-media' and private.is_admin());
