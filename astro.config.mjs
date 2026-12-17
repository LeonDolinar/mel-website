import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mel-doo.com',
  // HTML-aware compression: keeps the space between text and a link on the next line.
  compressHTML: true,
});
