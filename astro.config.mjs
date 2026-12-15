import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rwandavisa.com',

  // Generate static HTML files
  output: 'static',

  trailingSlash: 'ignore',

  vite: {
    ssr: {
      noExternal: [
        'leaflet',
        'leaflet-routing-machine'
      ]
    }
  }
});