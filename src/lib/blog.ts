/**
 * Спільне для сторінок блогу: які статті показувати і як писати дату.
 *
 * Чернетки (draft: true) видно тільки на локальному dev-сервері з позначкою
 * «Чернетка», у збірку для сайту й у sitemap вони не потрапляють.
 *
 * Відкладена публікація: стаття з датою в майбутньому (date у frontmatter)
 * не потрапляє у збірку, поки ця дата не настане за київським часом.
 * Її немає ні в списку /blog, ні в sitemap, ні за прямою адресою (сторінка
 * просто не створюється). Щоб вона з'явилась, сайт має перезібратись у день
 * публікації або пізніше: для цього на Netlify стоїть щотижнева перезбірка.
 * Локально (npm run dev) такі статті видно з позначкою «Заплановано на …».
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const SHOW_DRAFTS = import.meta.env.DEV;

/** Сьогоднішня дата в Києві у форматі 2026-12-23 */
const todayKyiv = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date());

/** Дата з frontmatter (2026-12-23) читається як північ UTC, тож беремо саме її день */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** true, якщо дата публікації ще не настала */
export const isScheduled = (p: Post) => isoDate(p.data.date) > todayKyiv();

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    (p: Post) => SHOW_DRAFTS || (!p.data.draft && !isScheduled(p)),
  );
  return posts.sort((a: Post, b: Post) => b.data.date.valueOf() - a.data.date.valueOf());
}

const fmt = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) => fmt.format(d).replace(/\s*р\.$/, '');
