// @ts-check
import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Pages under src/pages/render/ exist only so scripts/render-assets.mjs can
 * screenshot them (share image, app icons). Drop them from the production build.
 * @type {import('astro').AstroIntegration}
 */
const stripRenderPages = {
  name: 'strip-render-pages',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rm(new URL('render/', dir), { recursive: true, force: true });
    },
  },
};

export default defineConfig({
  site: 'https://darenlarson.com',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/render/') }),
    stripRenderPages,
  ],
  build: {
    // Keep every stylesheet external so the Content-Security-Policy needs no 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
});
