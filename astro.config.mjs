import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rwandavisa.com',

  // Generate static HTML files
  output: 'static',

  trailingSlash: 'ignore',
  redirects: {
    '/visa-requirements': '/guides/rwanda-visa-requirements/',
    '/visa-application-guide': '/visa/',
    '/visa-types': '/visa/',
    '/visa-fees': '/guides/rwanda-visa-requirements/',
    '/processing-times': '/visa/',
    '/blog': '/guides/',
    '/apply': '/visa/',
    '/faq': '/guides/',
    '/destinations/volcanoes': '/destinations/musanze/',
  },

  vite: {
    ssr: {
      noExternal: [
        'leaflet',
        'leaflet-routing-machine'
      ]
    }
  }
});