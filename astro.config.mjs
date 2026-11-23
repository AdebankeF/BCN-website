import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Each guide's date from its front matter, so the sitemap tells search engines when it was published
const postDates = Object.fromEntries(
  readdirSync('./src/content/posts')
    .filter((f) => f.endsWith('.md'))
    .map((f) => [f.slice(0, -3), readFileSync(`./src/content/posts/${f}`, 'utf8').match(/^date:\s*['"]?([\d-]+)/m)?.[1]]),
);

export default defineConfig({
  site: 'https://blackcatalystnetwork.ca',
  trailingSlash: 'always',
  // CSS goes in files, never <style> tags in the page, so the Content-Security-Policy (public/_headers) can block inline styles
  build: { inlineStylesheets: 'never' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      serialize(item) {
        const date = postDates[item.url.match(/\/resources\/([^/]+)\/$/)?.[1]];
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
});
