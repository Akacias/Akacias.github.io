import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vikmanis.eu',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  // Old Adobe Portfolio addresses keep working.
  redirects: {
    '/home': '/',
    '/work': '/games-media',
    '/portfolio': '/games-media#music',
    '/archive': '/music#all',
    '/compositions': '/music#all',
  },
});
