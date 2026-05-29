import { defineConfig } from 'astro/config';
import yaml from '@rollup/plugin-yaml';

export default defineConfig({
  site: 'https://clarity-ops-site.netlify.app',
  vite: {
    plugins: [yaml()],
    optimizeDeps: {
      include: ['gsap', 'lenis', 'split-type']
    }
  }
});
