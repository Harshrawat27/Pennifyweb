import type { Metadata } from 'next';
import Link from 'next/link';
import BlogShell from '@/components/blog/BlogShell';
import JsonLd from '@/components/JsonLd';
import EmergencyFundCalculator from './EmergencyFundCalculator';
import { BLOG_LANG_META, BLOG_LANGS, type BlogLang } from '@/lib/blog';
import { SITE_NAME, SITE_URL, appStoreUrl } from '@/lib/site';
import { EMERGENCY_FUND_COPY, TOOL_PATH } from '@/lib/tools/emergency-fund';

export function emergencyFundMetadata(lang: BlogLang): Metadata {
  const t = EMERGENCY_FUND_COPY[lang];
  const meta = BLOG_LANG_META[lang];
  const languages: Record<string, string> = { 'x-default': TOOL_PATH.en };
  for (const l of BLOG_LANGS) languages[BLOG_LANG_META[l].htmlLang] = TOOL_PATH[l];
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: TOOL_PATH[lang], languages },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: meta.ogLocale,
      url: TOOL_PATH[lang],
      title: t.metaTitle,
      description: t.metaDescription,
      images: ['/opengraph-image'],
    },
    twitter: { card: 'summary_large_image', title: t.metaTitle, description: t.metaDescription },
  };
}

export default function EmergencyFundPage({ lang }: { lang: BlogLang }) {
  const t = EMERGENCY_FUND_COPY[lang];
  const meta = BLOG_LANG_META[lang];
  const url = `${SITE_URL}${TOOL_PATH[lang]}`;
  const home = lang === 'en' ? SITE_URL : `${SITE_URL}/${lang}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: t.h1,
        url,
        description: t.metaDescription,
        inLanguage: meta.htmlLang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: lang === 'ja' ? 'JPY' : lang === 'en' ? 'USD' : 'EUR' },
        publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
      },
      {
        '@type': 'FAQPage',
        mainEntity: t.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: home },
          { '@type': 'ListItem', position: 2, name: t.h1, item: url },
        ],
      },
    ],
  };

  return (
    <BlogShell lang={lang}>
      <JsonLd data={jsonLd} />
      <article className='tool-page'>
        <nav className='blog-breadcrumb' aria-label='Breadcrumb'>
          <Link href={meta.basePath}>← {meta.ui.backToBlog}</Link>
          <span className='tool-badge'>{t.breadcrumbTools}</span>
        </nav>

        <header className='tool-header'>
          <h1>{t.h1}</h1>
          <p>{t.intro}</p>
        </header>

        <EmergencyFundCalculator lang={lang} />

        <aside className='blog-cta tool-cta'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/logo.png' alt='' width={56} height={56} />
          <div>
            <p className='blog-cta-title'>{t.ctaTitle}</p>
            <p className='blog-cta-text'>{t.ctaText}</p>
          </div>
          <a href={appStoreUrl(`tool_${lang}_emergency_fund`)} target='_blank' rel='noopener noreferrer'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/applestore.svg' alt={meta.ui.ctaButton} height={48} className='blog-cta-badge' />
          </a>
        </aside>

        <div className='blog-prose tool-prose'>
          {t.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <section>
            <h2>FAQ</h2>
            {t.faq.map((f) => (
              <div key={f.q} className='tool-faq'>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        </div>

        <nav className='tool-related' aria-label={t.relatedTitle}>
          <h2>{t.relatedTitle}</h2>
          <ul>
            {t.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label} →</Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </BlogShell>
  );
}
