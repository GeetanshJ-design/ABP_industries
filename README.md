# ABP — Global Footwear Branding Components Website

An international B2B manufacturing website for **ABP**, based in India, specializing in customized silicone and rubber stickers, logos, labels, and branding components for the global footwear industry.

## Local Project Path

```text
C:\Users\Geetansh Jadon\.gemini\antigravity\scratch\abp-footwear-branding
```

## Included Pages & Features

- **Home (`/`)**: Precision hero banner, manufacturing capabilities, featured products, why choose ABP, industries served, 6-step customization flow, quality assurance, global supply markets, and RFQ CTA.
- **Product Catalogue (`/products`)**: All 8 required footwear branding categories, search, category filters, currency preference selector (USD / EUR / INR), and live **Downloadable PDF Catalogue** (`/api/catalogue`).
- **Product Detail Pages (`/products/[slug]`)**: Image gallery, specs, customization options, structured data (`Product` JSON-LD), and pre-filled Quote button.
- **Customization (`/customization`)**: 7 customization capabilities and 6-step order workflow.
- **Manufacturing (`/manufacturing`)**: Raw materials, design & mould development, production, quality inspection, packaging, and dispatch stages (with editable placeholders for verified company claims).
- **About Us (`/about`)**: Brand identity, manufacturing focus, customization approach, QC commitment, and international customer orientation.
- **Contact Form (`/contact`)**: Full international enquiry form (Full Name, Company Name, Business Email, Country, WhatsApp Number, Product Interested In, Estimated Order Quantity, Message) with server-side Zod validation and reference ID confirmation, plus editable contact placeholders and Google Maps location embed slot.
- **Request a Quote / RFQ (`/request-quote`)**: Multi-product selector, quantity, dimensions, material, currency preference, customization description, and **reference logo/design upload** (PNG, JPG, WEBP, PDF, SVG, AI, EPS up to 10 MB).
- **Admin Dashboard (`/admin` & `/admin/login`)**: Protected product management (add, edit, upload image, delete), enquiry & RFQ review with status updates, and company info editor.
- **SEO**: Metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, and Organization/Product JSON-LD.

## Brand Assets Generated

- Raster Logo: `public/images/abp-logo.jpg`
- Vector SVG Logo: `public/images/abp-logo.svg`
- Hero & Product Photography:
  - `public/images/hero-footwear.jpg`
  - `public/images/silicone-shoe-logo.jpg`
  - `public/images/rubber-shoe-sticker.jpg`
  - `public/images/sandal-slipper-logos.jpg`
  - `public/images/manufacturing-mould.jpg`

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, Framer Motion, Lucide Icons
- **Validation**: Zod
- **Backend / API**: Next.js Route Handlers (`/api/enquiries`, `/api/rfq`, `/api/products`, `/api/settings`, `/api/uploads/product-image`, `/api/catalogue`)
- **PDF Generation**: `pdf-lib`
- **Database / Auth / Storage**: Supabase (with automatic local `.data/*.json` persistence when Supabase env vars are not yet configured)

## Quick Start (Local)

1. Install **Node.js 20+** (if not already installed on your machine).
2. Open a terminal in the project folder:
   ```bash
   cd "C:\Users\Geetansh Jadon\.gemini\antigravity\scratch\abp-footwear-branding"
   ```
3. Copy environment variables:
   ```bash
   copy .env.example .env.local
   ```
4. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.

> **Local Admin Preview (optional during development):** Set `ENABLE_LOCAL_ADMIN_PREVIEW=true` in `.env.local` to preview `/admin` before connecting Supabase Auth. Always keep this `false`/unset in production.

## Environment Variables (`.env.local`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO, sitemap, and robots.txt |
| `NEXT_PUBLIC_COMPANY_EMAIL` | Optional override for business email |
| `NEXT_PUBLIC_COMPANY_WHATSAPP` | Optional override for WhatsApp number (with country code) |
| `NEXT_PUBLIC_COMPANY_PHONE` | Optional override for phone number |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase service role key (never expose to client) |
| `ADMIN_ALLOWED_EMAILS` | Optional comma-separated allowlist of Supabase Auth emails allowed into `/admin` |
| `ENABLE_LOCAL_ADMIN_PREVIEW` | Set `true` only for local testing without Supabase |

## Supabase Setup (Production)

1. Create a Supabase project at supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql`. This creates:
   - Tables: `products`, `contact_enquiries`, `rfq_submissions`, `company_settings`
   - Row Level Security (RLS) policies
   - Storage buckets: `product-images` (public) and `rfq-references` (private)
3. Go to **Authentication → Users** and create your admin account (email + password).
4. Add your Supabase keys and `ADMIN_ALLOWED_EMAILS` to `.env.local` (and to your hosting platform environment variables).
5. Restart the app and sign in at `/admin/login`.

## Replacing Editable Placeholders

Edit `src/lib/site-config.ts` (or update live from `/admin` → **Company Info**) to replace placeholders marked `[EDITABLE: ...]`:
- Registered company legal name
- Business email
- WhatsApp & phone numbers
- Street address & industrial area
- Google Maps embed URL (`https://www.google.com/maps/embed?...`)
- Working hours
- MOQ notes, verified capacity, certifications, and manufacturing photos

## Deployment (Vercel)

1. Push this directory to a GitHub/GitLab repository.
2. Import the project in Vercel.
3. Add the environment variables listed above (do **not** enable `ENABLE_LOCAL_ADMIN_PREVIEW`).
4. Deploy.
