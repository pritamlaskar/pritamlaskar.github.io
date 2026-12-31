import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: process.argv.includes('--ssr') ? {} : {
      input: { home: 'index.html', studio: 'scranton-animation-lab/index.html', privacy: 'privacy-policy.html', contact: 'contact.html', terms: 'terms.html', pricing: 'pricing.html', maps: 'education-maps.html', studioPricing: 'scranton-animation-lab/pricing.html' },
    },
  },
});
