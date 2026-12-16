// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Обкладинки неопублікованих статей (чернетки й статті з датою в майбутньому)
 * лежать у public/images/blog, а Astro копіює public у збірку цілком.
 * Цей крок після збірки прибирає їх із dist, щоб до дати виходу статті
 * її обкладинку не можна було відкрити за прямою адресою.
 * Правило «опублікована чи ні» те саме, що в src/lib/blog.ts.
 */
const hideUnpublishedCovers = {
  name: 'hide-unpublished-covers',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const blogDir = new URL('./src/content/blog/', import.meta.url);
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date());
      for (const file of readdirSync(blogDir).filter((f) => f.endsWith('.md'))) {
        const fm = readFileSync(new URL(file, blogDir), 'utf8').split(/^---$/m)[1] ?? '';
        const date = fm.match(/^date:\s*['"]?(\d{4}-\d{2}-\d{2})/m)?.[1];
        const draft = /^draft:\s*true\b/m.test(fm);
        const cover = fm.match(/^cover:\s*['"]?(\/[^'"\s]+)/m)?.[1];
        if (!cover || (!draft && date && date <= today)) continue;
        const target = fileURLToPath(new URL('.' + cover, dir));
        if (existsSync(target)) rmSync(target);
      }
    },
  },
};

export default defineConfig({
  site: 'https://annwebdev.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
  integrations: [
    hideUnpublishedCovers,
    sitemap({
      // Сторінку подяки і 404 у мапу не пускаємо
      filter: (page) =>
        !page.includes('/dyakuyu') && !page.includes('/404'),
      changefreq: 'monthly',
      lastmod: new Date(),
    }),
  ],
});
