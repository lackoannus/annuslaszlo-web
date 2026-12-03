import { defineConfig } from 'astro/config';

// PAGES=1: előnézet a GitHub Pages-en (lackoannus.github.io/annuslaszlo-web).
// Egyébként: saját domain (Nethely).
const pages = process.env.PAGES === '1';

export default defineConfig({
  site: pages ? 'https://lackoannus.github.io' : 'https://annuslaszlo-web.hu',
  base: pages ? '/annuslaszlo-web' : '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
