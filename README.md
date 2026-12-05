# Rocco-Bistro

**The Rocco Bistro & Bar — Premium 3D Digital Restaurant Portal**
Sangrur, Punjab, India · Developed by **Nord Byte Labs**

## Portals
- `/` — 3D Luxury Restaurant Portal (Hero, Interactive 3D Culinary Showcase, Digital Menu with Cart, Discover, Specialities, Gallery Lightbox, Google Maps, Reservations & Feedback)
- `/qr` — Mobile-First Smart QR Table Menu (`?table=T-01`)
- `/admin` — Owner Command Center (Menu, Live INR Pricing, Photo Upload, Categories, Orders, Reservations, Enquiries, Table QR Generator)

## Architecture & Deployment
- **Single-Repo Full-Stack**: Built with Next.js App Router + Route Handlers (`/api/*`), Three.js / React Three Fiber, Framer Motion, and Tailwind CSS. **No separate backend server is required** — Vercel hosts both the frontend and all `/api/*` backend routes.
- **Database**: Works out of the box locally (`data/rocco-db.json`) and on Vercel (`/tmp/rocco-db.json` fallback). For permanent production persistence across Vercel serverless cold starts, connect **Supabase** using `supabase/schema.sql`.

## Local Development
```bash
pnpm install
pnpm dev
```
