import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/**
 * Blog posts live in /content/blog/<lang>/<slug>.md
 *
 * Frontmatter (between --- lines at the top of the file):
 *   title:          Post title (also the <title> tag)            required
 *   description:    Meta description, ~150 characters            required
 *   date:           Publish date, YYYY-MM-DD                      required
 *   updated:        Last updated date, YYYY-MM-DD                 optional
 *   keyword:        Target keyword (for you, not shown)           optional
 *   translationKey: Same value on every language version of a post,
 *                   so Google links them with hreflang            optional
 *   cover:          Header image path, e.g. /blog/budget-categories.jpg
 *   coverAlt:       Alt text for the header image
 *   draft:          true = only visible in `npm run dev`          optional
 *
 * Scheduling: a post whose `date` is in the future stays hidden on the live
 * site until that day (UTC). It goes live on the next deploy on/after that
 * date; the daily cron in vercel.json triggers that deploy automatically.
 * In `npm run dev` every post is visible, with a DRAFT / SCHEDULED badge.
 *
 * Covers: `cover` is only used once the image file exists in /public, so you
 * can set it before the image is made. Any of .webp/.png/.jpg works.
 */

export const BLOG_LANGS = ['en', 'de', 'ja', 'fr'] as const;
export type BlogLang = (typeof BLOG_LANGS)[number];

type LangMeta = {
  name: string;
  htmlLang: string;
  ogLocale: string;
  basePath: string;
  dateLocale: string;
  ui: {
    indexTitle: string;
    indexDescription: string;
    heading: string;
    subheading: string;
    empty: string;
    readMore: string;
    backToBlog: string;
    minRead: string;
    updated: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    privacy: string;
    terms: string;
    support: string;
  };
};

export const BLOG_LANG_META: Record<BlogLang, LangMeta> = {
  en: {
    name: 'English',
    htmlLang: 'en',
    ogLocale: 'en_US',
    basePath: '/blog',
    dateLocale: 'en-US',
    ui: {
      indexTitle: 'Blog: Budgeting, Saving & Expense Tracking Tips',
      indexDescription:
        'Practical guides on budgeting, saving money and tracking your spending, from the team behind Spendler.',
      heading: 'The Spendler Blog',
      subheading:
        'Practical guides on budgeting, saving money and tracking where it all goes.',
      empty: 'First posts are on the way. Check back soon.',
      readMore: 'Read more',
      backToBlog: 'All posts',
      minRead: 'min read',
      updated: 'Updated',
      ctaTitle: 'Track every expense in seconds',
      ctaText:
        'Spendler is a simple expense tracker and budget app for iPhone: log spending in seconds, set budgets and reach your savings goals.',
      ctaButton: 'Download on the App Store',
      privacy: 'Privacy',
      terms: 'Terms',
      support: 'Support',
    },
  },
  de: {
    name: 'Deutsch',
    htmlLang: 'de',
    ogLocale: 'de_DE',
    basePath: '/de/blog',
    dateLocale: 'de-DE',
    ui: {
      indexTitle: 'Blog: Haushaltsbuch, Budget & Spartipps',
      indexDescription:
        'Praktische Ratgeber rund um Haushaltsbuch, Budget und Geld sparen – vom Team hinter Spendler.',
      heading: 'Der Spendler Blog',
      subheading:
        'Praktische Ratgeber rund um Haushaltsbuch, Budget und Geld sparen.',
      empty: 'Die ersten Artikel sind unterwegs. Schau bald wieder vorbei.',
      readMore: 'Weiterlesen',
      backToBlog: 'Alle Artikel',
      minRead: 'Min. Lesezeit',
      updated: 'Aktualisiert',
      ctaTitle: 'Erfasse jede Ausgabe in Sekunden',
      ctaText:
        'Spendler ist ein einfaches Haushaltsbuch für das iPhone: Ausgaben in Sekunden erfassen, Budgets setzen und Sparziele erreichen.',
      ctaButton: 'Im App Store laden',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      support: 'Support',
    },
  },
  ja: {
    name: '日本語',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    basePath: '/ja/blog',
    dateLocale: 'ja-JP',
    ui: {
      indexTitle: 'ブログ：家計簿・節約・貯金のコツ',
      indexDescription:
        '家計簿のつけ方、節約や貯金のコツなど、お金の管理に役立つ情報をSpendlerがお届けします。',
      heading: 'Spendler ブログ',
      subheading: '家計簿のつけ方、節約や貯金のコツをわかりやすく解説します。',
      empty: '最初の記事を準備中です。もうしばらくお待ちください。',
      readMore: '続きを読む',
      backToBlog: '記事一覧',
      minRead: '分で読めます',
      updated: '更新日',
      ctaTitle: '支出の記録は数秒で',
      ctaText: 'SpendlerはiPhone向けのシンプルな家計簿・予算管理アプリ。支出を数秒で記録し、予算と貯金目標を管理できます。',
      ctaButton: 'App Storeでダウンロード',
      privacy: 'プライバシー',
      terms: '利用規約',
      support: 'サポート',
    },
  },
  fr: {
    name: 'Français',
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    basePath: '/fr/blog',
    dateLocale: 'fr-FR',
    ui: {
      indexTitle: 'Blog : budget, épargne et suivi des dépenses',
      indexDescription:
        'Des guides pratiques pour gérer son budget, épargner et suivre ses dépenses, par l’équipe de Spendler.',
      heading: 'Le blog Spendler',
      subheading:
        'Des guides pratiques pour gérer son budget, épargner et suivre ses dépenses.',
      empty: 'Les premiers articles arrivent bientôt.',
      readMore: 'Lire la suite',
      backToBlog: 'Tous les articles',
      minRead: 'min de lecture',
      updated: 'Mis à jour',
      ctaTitle: 'Notez chaque dépense en quelques secondes',
      ctaText:
        'Spendler est une application de budget simple pour iPhone : notez vos dépenses en quelques secondes, fixez des budgets et atteignez vos objectifs d’épargne.',
      ctaButton: 'Télécharger dans l’App Store',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      support: 'Support',
    },
  },
};

export type Post = {
  lang: BlogLang;
  slug: string;
  url: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  keyword?: string;
  translationKey?: string;
  cover?: string;
  coverAlt?: string;
  draft: boolean;
  scheduled: boolean;
  html: string;
  readingMinutes: number;
};

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');
const SHOW_DRAFTS = process.env.NODE_ENV !== 'production';
const PUBLIC_DIR = path.join(process.cwd(), 'public');

function todayUTC() {
  return new Date().toISOString().slice(0, 10);
}

function coverIfExists(cover?: string) {
  if (!cover) return undefined;
  // Accept the image in any common format: /blog/x.webp also matches x.png, x.jpg, x.jpeg.
  const base = cover.replace(/^\/+/, '').replace(/\.(webp|png|jpe?g)$/i, '');
  for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
    if (fs.existsSync(path.join(PUBLIC_DIR, `${base}.${ext}`))) return `/${base}.${ext}`;
  }
  return undefined;
}

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, string>, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z][\w-]*)\s*:\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[m[1]] = value;
  }
  return { data, body: match[2] };
}

function readingMinutes(text: string, lang: BlogLang) {
  if (lang === 'ja') {
    const chars = text.replace(/\s+/g, '').length;
    return Math.max(1, Math.round(chars / 500));
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function loadPost(lang: BlogLang, file: string): Post | null {
  const slug = file.replace(/\.md$/, '');
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.warn(`[blog] Skipping "${lang}/${file}": use lowercase a-z, 0-9 and - in file names.`);
    return null;
  }
  const raw = fs.readFileSync(path.join(CONTENT_DIR, lang, file), 'utf8');
  const { data, body } = parseFrontmatter(raw);
  if (!data.title || !data.description || !data.date) {
    console.warn(`[blog] Skipping "${lang}/${file}": title, description and date are required.`);
    return null;
  }
  const draft = data.draft === 'true';
  const scheduled = data.date > todayUTC();
  if ((draft || scheduled) && !SHOW_DRAFTS) return null;
  const cover = coverIfExists(data.cover);
  return {
    lang,
    slug,
    url: `${BLOG_LANG_META[lang].basePath}/${slug}`,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: data.updated || undefined,
    keyword: data.keyword || undefined,
    translationKey: data.translationKey || undefined,
    cover,
    coverAlt: cover ? data.coverAlt || undefined : undefined,
    draft,
    scheduled,
    html: marked.parse(body, { async: false }) as string,
    readingMinutes: readingMinutes(body, lang),
  };
}

function loadLang(lang: BlogLang): Post[] {
  const dir = path.join(CONTENT_DIR, lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => loadPost(lang, f))
    .filter((p): p is Post => p !== null);
}

const BLOG_LINK = /<a href="(\/(?:(?:de|ja|fr)\/)?blog\/[a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/g;

/**
 * Links to posts that aren't live yet (scheduled for a later date) are turned
 * into plain text, so a published post never links to a 404. They become real
 * links automatically once the target post is published.
 */
function unlinkUnpublished(posts: Post[]): Post[] {
  const live = new Set(posts.filter((p) => SHOW_DRAFTS || (!p.draft && !p.scheduled)).map((p) => p.url));
  return posts.map((p) => ({
    ...p,
    html: p.html.replace(BLOG_LINK, (match, href: string, text: string) =>
      live.has(href) ? match : text
    ),
  }));
}

let cache: Post[] | null = null;
function loadAll(): Post[] {
  if (cache && !SHOW_DRAFTS) return cache;
  const all = unlinkUnpublished(BLOG_LANGS.flatMap((l) => loadLang(l)));
  cache = all;
  return all;
}

export function getPosts(lang: BlogLang): Post[] {
  return loadAll()
    .filter((p) => p.lang === lang)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getPost(lang: BlogLang, slug: string): Post | undefined {
  return getPosts(lang).find((p) => p.slug === slug);
}

export function getAllPosts(): Post[] {
  return loadAll();
}

/** Other-language versions of the same post (matched by translationKey). */
export function getTranslations(post: Post): Post[] {
  if (!post.translationKey) return [post];
  return getAllPosts().filter((p) => p.translationKey === post.translationKey);
}

export function formatDate(date: string, lang: BlogLang) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(
    BLOG_LANG_META[lang].dateLocale,
    { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }
  );
}
