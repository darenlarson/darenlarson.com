# darenlarson.com — notes for Claude

- The plan of record is the Cobble note **"darenlarson.com — Website Plan"**
  (cobble://note/0245D0EB-09DF-4E7A-A547-753F13241D59). Read it before working and keep its
  checkboxes, Status line, Decision log and Change log current.
- Content source: `src/content/resume.ts`. Keep copy factual to Daren's resume; don't invent metrics.
- Never put Daren's phone number on the site or in the PDF.
- After changing resume data, the name or the title, run `npm run assets` to regenerate
  `public/daren-larson-resume.pdf`, `public/og.png` and the icons (needs Google Chrome).
- CSP forbids inline scripts/styles: no `<script>` blocks in .astro files (use `public/*.js` with
  `is:inline src=`), no `style=""` attributes. JSON-LD is fine.
- Dev server: `npm run dev` (port 4321). Astro allows only one dev server per project.
- Deploy: pushing to `main` deploys automatically (Cloudflare Workers Builds); `npm run deploy` (wrangler) for a manual deploy. Worker in `worker/index.ts` handles www → apex and headers.
- Quality bar: Lighthouse 95+ in all categories on mobile; check light + dark and 375px width.
