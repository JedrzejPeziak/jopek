// @ts-check
import { defineConfig } from 'astro/config';
import { rehypeBasePath } from './src/lib/rehype-base-path.mjs';

// SITE_URL / BASE_PATH are set automatically by the GitHub Actions workflow
// (.github/workflows/deploy.yml). Locally they fall back to the site root.
//  - GitHub Pages project site: https://<user>.github.io/<repo>/  -> BASE_PATH=/<repo>
//  - custom domain / user site:  https://kancelaria-jopek.pl/      -> BASE_PATH=/
const site = process.env.SITE_URL || 'https://kancelaria-jopek.pl';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    // links like [x](/regulamin/) and images /images/... inside Markdown get the base path prefixed
    rehypePlugins: [[rehypeBasePath, { base }]],
  },
});
