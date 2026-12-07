# Atras Shalhan, portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Motion and Lenis.
Two languages: Indonesian at `/` and English at `/en`.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 (Indonesian) and http://localhost:3000/en (English).

## Configure

The public URL defaults to `https://atras.my.id`. To use another one (for example a preview domain), copy
`.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://preview.example.com
```

It is used for canonical URLs, hreflang, sitemap, Open Graph and JSON-LD. Note that `NEXT_PUBLIC_*` values are
read at build time, so set it before building.

Other values live in [src/lib/site.ts](src/lib/site.ts) (WhatsApp number, CloudCrafters URL).

## Where things are

| Path | What |
| --- | --- |
| `src/content/id.ts`, `src/content/en.ts` | All page copy, one file per language |
| `src/content/projects.ts` | Project facts and service tile layout |
| `src/components/` | Page sections (server) and small interactive parts (client) |
| `src/app/(id)`, `src/app/en` | One root layout per language (sets `<html lang>`) |
| `src/app/globals.css` | Design tokens and component styles |
| `src/lib/seo.ts` | Metadata and JSON-LD |
| `public/media/` | Warteg Online demo video and poster |

## Deploy (Cloudflare Workers, static assets)

The site is a static export: `npm run build` writes everything to `out/`.

- `next.config.ts`: `output: "export"` and `images.unoptimized`.
- `wrangler.jsonc`: serves `./out` as static assets (the Worker name must match the one in the dashboard).
- `public/_headers`: cache and content-type headers (copied to `out/_headers`).
- Dashboard: Compute (Workers & Pages) > Create application > Import a repository. Pick this repo (production
  branch `prod`), build command `npm run build`, deploy command `npx wrangler deploy`. Every push to `prod` redeploys.
- Custom domain: the `atras.my.id` zone must use Cloudflare nameservers. Delete any existing A/AAAA record for the
  root first, then Worker > Domains tab > Add Domain, leave the subdomain empty.
- `www`: a proxied `A` record `www` -> `192.0.2.1` plus the Redirect Rule template "Redirect from WWW to root" (301).

## Notes

- Hero animation is CSS only, so it plays before JavaScript loads. Scroll reveals, smooth scroll and the
  scroll-linked video and process line start after hydration and respect `prefers-reduced-motion`.
- Theme (light/dark) is applied by a tiny inline script in `<head>` before first paint, so there is no flash.
- Fonts (Bricolage Grotesque, Geist, Geist Mono) are downloaded and self-hosted by `next/font` at dev/build time.
