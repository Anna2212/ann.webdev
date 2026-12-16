/**
 * Щотижнева перезбірка сайту для відкладених статей блогу.
 *
 * Статті з датою в майбутньому не потрапляють у збірку (див. src/lib/blog.ts).
 * Щоб стаття з'явилась у свій день, сайт має перезібратись. Ця функція
 * раз на тиждень, у понеділок о 04:05 UTC (06:05 за Києвом узимку, 07:05 улітку),
 * смикає build hook Netlify, і Netlify збирає сайт заново з гілки main.
 *
 * Що треба в Netlify:
 *   1. Site configuration → Build & deploy → Build hooks → Add build hook
 *      (назва, наприклад, «Щотижнева перезбірка», гілка main). Скопіювати адресу.
 *   2. Site configuration → Environment variables → додати
 *      BUILD_HOOK_URL = скопійована адреса.
 *
 * Якщо змінної немає, функція нічого не робить і не падає.
 * Кожна перезбірка — це продакшн-деплой, він витрачає кредити Netlify.
 */
export default async () => {
  const hook = process.env.BUILD_HOOK_URL;
  if (!hook) {
    console.log('BUILD_HOOK_URL не задано, перезбірку пропущено');
    return;
  }
  const res = await fetch(hook, { method: 'POST', body: '{}' });
  console.log(`Перезбірку запущено: ${res.status}`);
};

export const config = {
  schedule: '5 4 * * 1',
};
