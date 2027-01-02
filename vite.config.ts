import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import studio from './src/studio/pages.json' with { type: 'json' };

const studioPages = Object.fromEntries(Object.keys(studio).map((n) => [`studio-${n}`, `scranton-animation-lab/${n}.html`]));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: process.argv.includes('--ssr') ? {} : {
      input: { home: 'index.html', privacy: 'privacy-policy.html', contact: 'contact.html', terms: 'terms.html', pricing: 'pricing.html', maps: 'education-maps.html', ...studioPages },
    },
  },
});
