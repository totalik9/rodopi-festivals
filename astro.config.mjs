// @ts-check
import { defineConfig } from 'astro/config';

// Set `site` and `base` before deploying to GitHub Pages.
// For a project site:  site: 'https://USERNAME.github.io', base: '/rodopi-festivals'
// For a user site:     site: 'https://USERNAME.github.io', base: ''
export default defineConfig({
  output: 'static',
  base: '/',
});
