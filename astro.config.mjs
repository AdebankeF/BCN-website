import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blackcatalystnetwork.ca',
  trailingSlash: 'always',
  // CSS goes in files, never <style> tags in the page, so the Content-Security-Policy (public/_headers) can block inline styles
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') })],
});
