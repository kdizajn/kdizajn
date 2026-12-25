// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kdizajn.kdizajn-top.workers.dev',
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop',
    },
  },
});
