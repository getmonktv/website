import { defineConfig } from 'astro/config';

// No host chosen yet. Once there is one, `site` becomes its address: the pages then get their canonical, language
// alternates and link preview (src/layouts/Base.astro), which need absolute URLs.
export default defineConfig({
  trailingSlash: 'always',
  build: { format: 'directory' },
});
