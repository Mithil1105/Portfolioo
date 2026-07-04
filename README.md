# Portfolioo

Personal portfolio site for Mithil Mistry — built with TanStack Start, React, and Three.js.

## Development

```bash
npm install
npm run dev
```

Requires Node.js 20.19+ (or 22.x).

## Deploy

Configured for Vercel with Nitro SSR. Push to GitHub and import the repo in Vercel.

Set `VITE_SITE_URL=https://mithilmistry.com` in Vercel environment variables.

See [SEO_SETUP.md](./SEO_SETUP.md) for Search Console, Bing, and profile alignment steps.

## SEO assets

- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`
- JSON-LD structured data on all pages (Person, FAQ, projects, research)
- Regenerate OG image: `node scripts/generate-og.mjs` (requires `sharp`)
