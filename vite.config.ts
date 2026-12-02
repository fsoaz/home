import { defineConfig } from 'vite';
import { copy } from './src/content';
import { page } from './src/views';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'portfolio-static-home',
    transformIndexHtml(html) {
      return html.replace('<div id="app"></div>', () =>
        `<div id="app">${page(copy.en, 'en', new Set(), false)}</div>`);
    },
  }],
});
