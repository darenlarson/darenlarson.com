# darenlarson.com

Personal site for Daren Larson. Static [Astro](https://astro.build) site served by a small
[Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/) that adds security
headers and redirects `www` to the apex domain.

## Update the content

Everything on the site (and the resume PDF) comes from one file:

```
src/content/resume.ts
```

Edit it, then:

```bash
npm run assets   # only if the resume, name or title changed: re-renders the PDF, share image and icons
npm run deploy   # build + deploy to Cloudflare
```

Pushing to `main` deploys automatically: Cloudflare Workers Builds runs `npm run build`, then `npx wrangler deploy`. `npm run deploy` still works for a manual deploy.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321 with hot reload
npm run preview   # production build served by the real Worker (wrangler dev) on :8787
```

## Layout

| Path | What it is |
| --- | --- |
| `src/content/resume.ts` | All copy and resume data |
| `src/components/` | Page sections (Header, Hero, Experience, Education) |
| `src/pages/index.astro` | Home page |
| `src/pages/resume.astro` | Printable resume; printed to `public/daren-larson-resume.pdf` |
| `src/pages/render/` | Share image and icon sources, used by `npm run assets` and left out of the build |
| `src/styles/global.css` | Design tokens (colors, type), light and dark themes |
| `public/` | Static files: PDF, icons, `og.png`, `robots.txt`, small client scripts |
| `worker/index.ts` | Cloudflare Worker: www → apex redirect, security and cache headers |
| `wrangler.jsonc` | Cloudflare config: assets, custom domains |
| `scripts/render-assets.mjs` | Renders PDF / images with headless Chrome |

## Notes

- No phone number anywhere on the site or in the PDF, on purpose.
- The Content-Security-Policy allows no inline scripts or styles; keep scripts in `public/*.js`
  and styles in CSS files (Astro is set to never inline stylesheets).
