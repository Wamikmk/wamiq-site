// @ts-check
import { defineConfig } from 'astro/config';

// Static site. Set `site` once the .pages.dev name (or a custom domain) is chosen.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
});
