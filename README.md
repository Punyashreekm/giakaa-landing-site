# Giakaa Frontend

This Next.js app recreates the layout and structure of Giakaa.com with a custom landing page and a blog experience.

## What's Included

- Landing page with hero slider, content cards, and modular sections
- Blog listing and blog detail pages
- SEO-friendly routing at `/blog/:slug`
- Dynamic metadata for blog detail pages
- Responsive layout and section-driven component structure

## Rendering Strategy

This project uses the Next.js App Router with a **hybrid (mostly static) strategy**:

- **Landing page**: Static by default (server components) for fast load and easy caching.
- **Blog listing**: Static rendering from local data to keep the listing fast and SEO-friendly.
- **Blog detail page**: Uses `generateStaticParams` for static generation of known posts, and `generateMetadata` for per-post title/description. When the backend is connected later, you can switch to dynamic fetching and revalidation.

If you want full SSR later, remove `generateStaticParams` and fetch data in the page (or use `fetch` with `cache: 'no-store'`).

## Local Development

```bash
npm install
npm run dev
```
