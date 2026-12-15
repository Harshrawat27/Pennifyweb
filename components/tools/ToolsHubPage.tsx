import type { Metadata } from 'next';
import Link from 'next/link';
import BlogShell from '@/components/blog/BlogShell';
import JsonLd from '@/components/JsonLd';
import { BLOG_LANG_META, BLOG_LANGS, type BlogLang } from '@/lib/blog';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { TOOLS, TOOLS_HUB_COPY, TOOLS_HUB_PATH, TOOLS_LABEL } from '@/lib/tools';

export function toolsHubMetadata(lang: BlogLang): Metadata {
  const c = TOOLS_HUB_COPY[lang];
  const path = TOOLS_HUB_PATH[lang];
  return {
    title: c.metaTitle,
    description: c.description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(BLOG_LANGS.map((l) => [BLOG_LANG_META[l].htmlLang, TOOLS_HUB_PATH[l]])),
        'x-default': TOOLS_HUB_PATH.en,
      },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: BLOG_LANG_META[lang].ogLocale,
      url: path,
      title: c.metaTitle,
      description: c.description,
      images: ['/opengraph-image'],
    },
  };
}

export default function ToolsHubPage({ lang }: { lang: BlogLang }) {
  const c = TOOLS_HUB_COPY[lang];
  const tools = TOOLS[lang];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: c.h1,
    itemListElement: tools.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.title,
      url: `${SITE_URL}${t.href}`,
    })),
  };
  return (
    <BlogShell lang={lang}>
      <JsonLd data={jsonLd} />
      <article className='tool-page'>
        <nav className='blog-breadcrumb' aria-label='Breadcrumb'>
          <Link href={BLOG_LANG_META[lang].basePath}>← {BLOG_LANG_META[lang].ui.backToBlog}</Link>
          <span className='tool-badge'>{TOOLS_LABEL[lang]}</span>
        </nav>
        <header className='tool-header'>
          <h1>{c.h1}</h1>
          <p>{c.intro}</p>
        </header>
        <ul className='tools-hub'>
          {tools.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className='tools-hub-card'>
                <span className='tools-hub-icon' aria-hidden='true'>
                  {t.icon}
                </span>
                <strong>{t.title}</strong>
                <p>{t.text}</p>
                <span className='tools-hub-go' aria-hidden='true'>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </BlogShell>
  );
}
