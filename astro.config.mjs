// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

// `astro dev` runs on Node so Keystatic's local mode can read/write files in this repo.
// Builds (and `astro preview`) use the Cloudflare adapter.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://loopelectricaz.com',
  // Pages are prerendered; only Keystatic's /keystatic and /api/keystatic run on the server.
  output: 'static',
  adapter: isDev ? undefined : cloudflare(),
  integrations: [
    mdx(),
    react(),
    keystatic(),
    sitemap({ filter: (page) => !page.includes('/styleguide') && !page.includes('/keystatic') && !page.includes('/contact/thanks') }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
