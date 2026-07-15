# Nova Digital — Agency Portfolio

Marketing site for **Nova Digital**, a web development agency. Built with Next.js (App Router), TypeScript, and Tailwind CSS, with SEO handled as a first-class concern.

## Pages

- `/` — hero, services preview, project highlights, contact CTA
- `/services` — full service list
- `/projects` — project list
- `/projects/[slug]` — individual project case study (statically generated)
- `/contact` — WhatsApp, phone, email, and social links

## SEO features

- Per-page metadata via the Next.js Metadata API (unique title/description per route)
- Dynamic Open Graph image (`/opengraph-image`)
- `sitemap.xml` and `robots.txt` generated from route + project data
- `Organization` JSON-LD structured data in the root layout
- Fully static output (all pages prerendered) for fast load times

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before deploying

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real production domain — it's used to build canonical URLs, the sitemap, and Open Graph metadata.

## Editing content

All copy for services, projects, and contact links lives in one place: `src/lib/site-config.ts`.
