// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// `astro dev` runs on Node so Keystatic's local mode can read/write files in this repo.
// Builds (and `astro preview`) use the Cloudflare adapter.
const isDev = process.argv.includes('dev');

// Keep the sitemap in step with each page's robots tag: any built page marked noindex
// (thank-you page, styleguide, About until the owner bio is in, empty blog categories)
// is left out automatically. The sitemap runs after pages are written to dist/client.
const builtDir = new URL('./dist/client/', import.meta.url);
function isNoindex(page) {
  try {
    const file = new URL(`.${new URL(page).pathname}index.html`, builtDir);
    return /<meta name="robots" content="noindex/.test(readFileSync(file, 'utf8'));
  } catch {
    return false;
  }
}

export default defineConfig({
  site: 'https://loopelectricaz.com',
  // Pages are prerendered; only Keystatic's /keystatic and /api/keystatic run on the server.
  output: 'static',
  adapter: isDev ? undefined : cloudflare(),
  integrations: [
    mdx(),
    react(),
    keystatic(),
    sitemap({ filter: (page) => !page.includes('/keystatic') && !isNoindex(page) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
