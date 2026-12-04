import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Fully static site -> `dist/` -> S3 + CloudFront (see /infra).
export default defineConfig({
  site: 'https://amir-ghahari.ca',
  output: 'static',
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: { theme: 'tokyo-night', wrap: false },
  },
});
