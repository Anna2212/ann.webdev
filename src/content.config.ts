/**
 * Колекції контенту. Блог: одна стаття = один Markdown-файл
 * у src/content/blog. Назва файлу стає адресою: moya-stattya.md → /blog/moya-stattya.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    /** Заголовок статті, він же h1 і назва в пошуку */
    title: z.string(),
    /** 1–2 речення: показується в списку блогу і в описі для Google (до ~160 знаків) */
    description: z.string(),
    /** Дата публікації, формат 2026-12-20 */
    date: z.coerce.date(),
    /** Дата суттєвого оновлення, якщо було */
    updated: z.coerce.date().optional(),
    /** Обкладинка: шлях від public, наприклад /images/blog/moya-stattya.webp */
    cover: z.string().optional(),
    /** Опис обкладинки для тих, хто не бачить картинку */
    coverAlt: z.string().optional(),
    /** true — стаття не публікується: її немає ні на сайті, ні в sitemap */
    draft: z.boolean().default(false),
    /** Назва для вкладки браузера й пошуку, якщо h1 інший (наприклад, h1 — питання-біль) */
    seoTitle: z.string().optional(),
    /** Переписка на першому екрані статті, поруч із заголовком */
    heroChat: z
      .object({
        name: z.string(),
        status: z.string(),
        /** Що показано в переписці, для тих, хто не бачить */
        label: z.string(),
        messages: z.array(
          z.object({
            from: z.enum(['client', 'bot', 'status']),
            text: z.string(),
            time: z.string().optional(),
            rows: z.array(z.string()).optional(),
          }),
        ),
      })
      .optional(),
    /** Часті питання в кінці статті: показуються блоком і йдуть у розмітку FAQPage */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    /** Текст заклику в кінці статті, якщо потрібен інший за стандартний */
    ctaText: z.string().optional(),
  }),
});

export const collections = { blog };
