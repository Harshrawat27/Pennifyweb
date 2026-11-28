import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  BLOG_LANG_META,
  BLOG_LANGS,
  getPost,
  getPosts,
  getTranslations,
  type BlogLang,
} from '@/lib/blog';
import { SITE_NAME } from '@/lib/site';

const DEFAULT_OG_IMAGE = '/opengraph-image';

export function blogIndexMetadata(lang: BlogLang): Metadata {
  const meta = BLOG_LANG_META[lang];
  const languages: Record<string, string> = { 'x-default': BLOG_LANG_META.en.basePath };
  for (const l of BLOG_LANGS) languages[BLOG_LANG_META[l].htmlLang] = BLOG_LANG_META[l].basePath;
  const hasPosts = getPosts(lang).some((p) => !p.draft && !p.scheduled);
  return {
    title: meta.ui.indexTitle,
    description: meta.ui.indexDescription,
    alternates: { canonical: meta.basePath, languages },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: meta.ogLocale,
      url: meta.basePath,
      title: meta.ui.indexTitle,
      description: meta.ui.indexDescription,
      images: [DEFAULT_OG_IMAGE],
    },
    // Keep empty blog pages out of Google until the first post is published.
    robots: hasPosts ? undefined : { index: false, follow: true },
  };
}

export function blogPostStaticParams(lang: BlogLang) {
  return getPosts(lang).map((p) => ({ slug: p.slug }));
}

export function loadBlogPost(lang: BlogLang, slug: string) {
  const post = getPost(lang, slug);
  if (!post) notFound();
  return post;
}

export function blogPostMetadata(lang: BlogLang, slug: string): Metadata {
  const post = getPost(lang, slug);
  if (!post) return {};
  const meta = BLOG_LANG_META[lang];
  const translations = getTranslations(post);
  const languages: Record<string, string> = {};
  for (const t of translations) languages[BLOG_LANG_META[t.lang].htmlLang] = t.url;
  const english = translations.find((t) => t.lang === 'en');
  if (translations.length > 1 && english) languages['x-default'] = english.url;
  const image = post.cover || DEFAULT_OG_IMAGE;
  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: post.url,
      languages: translations.length > 1 ? languages : undefined,
    },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      locale: meta.ogLocale,
      url: post.url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: ['Harsh Rawat'],
      images: [{ url: image, alt: post.coverAlt || post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image],
    },
    robots: post.draft || post.scheduled ? { index: false, follow: false } : undefined,
  };
}
