-- ============================================================
-- ABP Footwear Branding Components — Supabase Database Schema
-- ============================================================
-- Run this script in the Supabase SQL Editor to set up tables,
-- indexes, Row Level Security (RLS) policies, and storage buckets.

create extension if not exists "pgcrypto";

-- 1. Products Catalogue
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (category in (
    'silicone-shoe-logos',
    'rubber-shoe-stickers',
    '3d-silicone-labels',
    'custom-footwear-branding-logos',
    'sandal-branding-stickers',
    'slipper-rubber-logos',
    'sports-footwear-logos',
    'customized-moulded-labels'
  )),
  short_description text not null,
  full_description text not null,
  material text not null,
  finish_options jsonb not null default '[]'::jsonb,
  customization_options jsonb not null default '[]'::jsonb,
  typical_applications jsonb not null default '[]'::jsonb,
  image_url text not null,
  gallery jsonb not null default '[]'::jsonb,
  moq_note text not null default '[EDITABLE: Insert MOQ per design/color]',
  dimensions_note text not null default 'Custom dimensions to drawing',
  featured boolean not null default false,
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_featured on public.products (featured);

-- 2. Contact Enquiries
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  company_name text not null,
  business_email text not null,
  country text not null,
  whatsapp_number text not null,
  product_interested_in text not null,
  estimated_order_quantity text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status on public.contact_enquiries (status);
create index if not exists idx_enquiries_created on public.contact_enquiries (created_at desc);

-- 3. RFQ (Request for Quotation) Submissions
create table if not exists public.rfq_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  company_name text not null,
  business_email text not null,
  country text not null,
  whatsapp_number text not null,
  selected_products jsonb not null default '[]'::jsonb,
  required_quantity text not null,
  dimensions text not null,
  material text not null,
  currency_preference text not null default 'USD' check (currency_preference in ('USD', 'EUR', 'INR')),
  customization_requirements text not null,
  reference_file_name text,
  reference_file_path text,
  reference_file_mime text,
  status text not null default 'new' check (status in ('new', 'sampling', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_rfq_status on public.rfq_submissions (status);
create index if not exists idx_rfq_created on public.rfq_submissions (created_at desc);

-- 4. Editable Company Settings (singleton row id = 1)
create table if not exists public.company_settings (
  id integer primary key check (id = 1),
  brand_name text not null default 'ABP',
  legal_name text not null default '[EDITABLE: ABP Full Registered Company Name]',
  tagline text not null default 'Precision Silicone & Rubber Branding Components for Footwear',
  country text not null default 'India',
  business_email text not null default '[EDITABLE: export@your-domain.com]',
  whatsapp_number text not null default '[EDITABLE: +91-XXXXXXXXXX]',
  phone_number text not null default '[EDITABLE: +91-XXXXXXXXXX]',
  address text not null default '[EDITABLE: Street Address, Industrial Area, City, State, PIN Code, India]',
  google_maps_url text not null default '[EDITABLE: Google Maps Embed / Location URL]',
  working_hours text not null default '[EDITABLE: Monday – Saturday, Business Hours IST]',
  export_markets jsonb not null default '["Vietnam","Bangladesh","Indonesia","UAE","Saudi Arabia","Turkey","Italy","Other International Markets"]'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.company_settings (id)
values (1)
on conflict (id) do nothing;

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================
alter table public.products enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.rfq_submissions enable row level security;
alter table public.company_settings enable row level security;

-- Public read access for products and public company settings
create policy "Public can read products"
  on public.products for select
  using (true);

create policy "Public can read company settings"
  on public.company_settings for select
  using (true);

-- Authenticated admin users can manage products & company settings
create policy "Authenticated users can manage products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can update company settings"
  on public.company_settings for all
  to authenticated
  using (true)
  with check (true);

-- Enquiries & RFQs: API uses server-side service role for inserts;
-- authenticated admins can view/update.
create policy "Authenticated users can read enquiries"
  on public.contact_enquiries for select
  to authenticated
  using (true);

create policy "Authenticated users can update enquiries"
  on public.contact_enquiries for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can read rfqs"
  on public.rfq_submissions for select
  to authenticated
  using (true);

create policy "Authenticated users can update rfqs"
  on public.rfq_submissions for update
  to authenticated
  using (true)
  with check (true);

-- ============================================================
-- Storage Buckets
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('rfq-references', 'rfq-references', false)
on conflict (id) do nothing;

create policy "Public can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Authenticated can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "Authenticated can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');

create policy "Authenticated can read rfq references"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'rfq-references');
