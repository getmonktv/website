import { defineConfig } from 'astro/config';

// Served by GitHub Pages from the getmonktv/website repository. With a domain of our own, `site` becomes it and
// `base` goes.
export default defineConfig({
  site: 'https://getmonktv.github.io',
  base: '/website',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
