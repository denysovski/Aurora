// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves the site from /<repo>/; the workflow passes the real base path.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  site: process.env.SITE_URL || 'https://denysovski.github.io',
  base,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
});
