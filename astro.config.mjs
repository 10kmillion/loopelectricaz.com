// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://loopelectricaz.com',
  output: 'static',
  adapter: cloudflare(),
  integrations: [
    sitemap({ filter: (page) => !page.includes('/styleguide') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
