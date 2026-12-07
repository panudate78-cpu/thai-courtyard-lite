# Thai Courtyard Lite — Direct Order Template (0% commission)

**Lite** is the stripped, fast, collection-only version of Thai Courtyard. Same 0% commission stack, ~60% smaller.

### What you get (Lite)
- `/` Home (hero + menu preview)
- `/menu` — full menu with categories
- `/order` — collection ordering (30-min lead, pay on collection), Basket + Checkout
- `/order/confirmation/[id]` — order confirmation
- `/contact` — simple enquiries
- Admin: `/admin` (Orders, Menu & prices, Customers, Messages, Settings)
- Transparent video logo, charcoal `#1d1b1a` theme, Tailwind 4, Next 16, Supabase, Stripe ready

### What Lite *doesn't* have (Full does)
- Book a Table, About, Reviews, Booking analytics, Customer analytics, Marketing, Social, SEO, Accounting, Reports, Sales, Food performance, Restaurant settings

### Stack
- Next.js 16 (App Router, ISR 60s, Turbopack) • Supabase/Drizzle • Tailwind 4 • sharp • Vercel

### Setup
```bash
npm ci
cp .env.example .env  # set DATABASE_URL, NEXT_PUBLIC_SITE_URL etc
npm run dev
```

### From Thai Courtyard Full
This repo is forked from `panudate78-cpu/thai-courtyard-website` (commit Full). Lite removes ~10 routes & 6 admin panels, keeps the 122KB video logo + 540KB transparent logo.

### Deploy
Push to Vercel — set `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`. The `public/images` are already optimized (hero 140K, avif/webp).

### Pricing you can resell at
- Setup £599-799, £29/mo care — vs eTakeawayMax £43-87/mo + £199 printer.
