# Unique Boutique — House of Handlooms

A full-stack Next.js storefront and admin CMS for a saree/handloom boutique, themed around the brand's peacock-monogram logo (deep forest green, gold, ivory).

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS v3
- lucide-react icons
- Local JSON file as a mock database (`data/products.json`, `data/enquiries.json`) — no external DB required to run

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the storefront, and http://localhost:3000/admin for the CMS.

## What's included

### Storefront
- `/` — Homepage: hero featured collection, new arrivals grid, trending badges, Client Diaries (testimonials), newsletter strip.
- `/shop` — Product listing with sidebar filters (Collection, Fabric, Occasion, Price), synced to URL query params, plus a mobile filter drawer.
- `/shop/[slug]` — Product detail: image/video gallery, price, ideal occasions, fabric & care details, blouse stitching configurator, add-to-cart, related products.

### Admin CMS (`/admin`)
- Dashboard with catalogue stats and recent enquiries.
- Products list table.
- **Create Product** (`/admin/products/new`) — the 9 numbered card sections exactly as specified: Basic Information, Pricing & Inventory, Product Details, Status & Listing, Description (rich-text-style toolbar), Ideal Occasions (tag input), Product Attributes (checkbox grid), Media (video URL + upload dropzone placeholder), and a highlighted SEO Fields card. Sticky "Create Product" / "Cancel" bar at the bottom.
- Enquiries list.
- Insights (catalogue composition by collection/fabric).

New products POST to `/api/products`, which appends to `data/products.json` — so anything created in the admin form is immediately live on the storefront.

## Notes on images
Product photos are rendered as generative fabric-swatch placeholders (gradient + weave pattern, seeded per product) rather than stock photography, to avoid using copyrighted images. Swap in real photography by dropping files into `public/images/products/` and updating each product's `images` array — the gallery and card components already point at those paths.

## Logo
`public/images/logo-mark.png` is a cropped version of the uploaded peacock "UB" monogram, used throughout the header, footer, and admin sidebar.
