/**
 * Спільне для сторінок блогу: які статті показувати і як писати дату.
 * Чернетки (draft: true) видно тільки на локальному dev-сервері з позначкою
 * «Чернетка», у збірку для сайту й у sitemap вони не потрапляють.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const SHOW_DRAFTS = import.meta.env.DEV;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p: Post) => SHOW_DRAFTS || !p.data.draft);
  return posts.sort((a: Post, b: Post) => b.data.date.valueOf() - a.data.date.valueOf());
}

const fmt = new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });

export const formatDate = (d: Date) => fmt.format(d).replace(/\s*р\.$/, '');
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
