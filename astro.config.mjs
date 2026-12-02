import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://annuslaszlo-web.hu',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
