import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mc2b.com',
  // Leave the contact form's thank-you page out of the sitemap (Matt, Dec. 21, 2026).
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks/') })],
});
