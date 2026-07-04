# Off-site SEO setup checklist

Complete these steps in external dashboards after deploying the code changes.

## Vercel

1. Connect **mithilmistry.com** (and redirect `www` → apex or vice versa).
2. Add environment variable: `VITE_SITE_URL=https://mithilmistry.com` (Production + Preview).
3. **Build settings:** Framework = TanStack Start, Output Directory = **empty** (not `dist`).
4. Redeploy **without build cache**.

## Google Search Console

1. Add property: `https://mithilmistry.com`
2. Verify via DNS TXT record at your domain registrar.
3. Submit sitemap: `https://mithilmistry.com/sitemap.xml`
4. Request indexing for `/`, `/projects`, `/research`, `/cv`.

## Bing Webmaster Tools

1. Import from Google Search Console or verify separately.
2. Submit the same sitemap URL.

## Profile alignment (GEO)

Update each profile to link **https://mithilmistry.com** and use the same name + logo:

| Profile | URL |
|---------|-----|
| GitHub | https://github.com/Mithil1105 |
| LinkedIn | https://www.linkedin.com/in/mithil-mistry-394a38250 |
| ORCID | https://orcid.org/0009-0000-7055-6088 |
| Google Scholar | https://scholar.google.com/citations?user=ksO9HzMAAAAJ |

## Validation tools

- [Google Rich Results Test](https://search.google.com/test/rich-results) — after deploy, test homepage for Person + FAQ
- [opengraph.xyz](https://www.opengraph.xyz/) — verify OG image and title
- Search `site:mithilmistry.com` after 1–2 weeks to confirm indexing
