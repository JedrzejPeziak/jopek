import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Na GitHub Pages adres i podkatalog (np. /nazwa-repozytorium) podaje automatycznie
// workflow .github/workflows/deploy.yml. Lokalnie strona działa po prostu pod „/”.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  integrations: [mdx()],
});
