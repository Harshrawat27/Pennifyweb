import Link from 'next/link';
import BlogShell from './BlogShell';
import JsonLd from '@/components/JsonLd';
import { appStoreUrl, SITE_NAME, SITE_URL } from '@/lib/site';
import { BLOG_LANG_META, formatDate, getRelatedPosts, type Post } from '@/lib/blog';

export default function BlogPostView({ post }: { post: Post }) {
  const meta = BLOG_LANG_META[post.lang];
  const url = `${SITE_URL}${post.url}`;
  const related = getRelatedPosts(post);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        inLanguage: meta.htmlLang,
        mainEntityOfPage: url,
        url,
        image: post.cover ? `${SITE_URL}${post.cover}` : `${SITE_URL}/opengraph-image`,
        author: {
          '@type': 'Person',
          name: 'Harsh Rawat',
          url: 'https://harshraw.at',
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}${meta.basePath}` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <BlogShell lang={post.lang}>
      <JsonLd data={jsonLd} />
      <article className='blog-article'>
        <nav className='blog-breadcrumb' aria-label='Breadcrumb'>
          <Link href={meta.basePath}>← {meta.ui.backToBlog}</Link>
        </nav>

        <header className='blog-article-header'>
          <h1>{post.title}</h1>
          <div className='blog-meta'>
            <time dateTime={post.date}>{formatDate(post.date, post.lang)}</time>
            {post.updated && (
              <>
                <span>·</span>
                <span>
                  {meta.ui.updated} <time dateTime={post.updated}>{formatDate(post.updated, post.lang)}</time>
                </span>
              </>
            )}
            <span>·</span>
            <span>
              {post.readingMinutes} {meta.ui.minRead}
            </span>
            {post.draft && <span className='blog-draft'>DRAFT</span>}
                    {!post.draft && post.scheduled && <span className='blog-draft'>SCHEDULED</span>}
          </div>
        </header>

        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover}
            alt={post.coverAlt || ''}
            className='blog-cover'
            fetchPriority='high'
          />
        )}

        <div className='blog-prose' dangerouslySetInnerHTML={{ __html: post.html }} />

        <aside className='blog-cta'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/logo.png' alt='' width={56} height={56} />
          <div>
            <p className='blog-cta-title'>{meta.ui.ctaTitle}</p>
            <p className='blog-cta-text'>{meta.ui.ctaText}</p>
          </div>
          <a href={appStoreUrl(`blog_${post.lang}_${post.slug}`)} target='_blank' rel='noopener noreferrer'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/applestore.svg' alt={meta.ui.ctaButton} height={48} className='blog-cta-badge' />
          </a>
        </aside>

        {related.length > 0 && (
          <nav className='blog-related' aria-label={meta.ui.related}>
            <h2>{meta.ui.related}</h2>
            <ul>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={r.url}>
                    {r.cover && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.cover} alt='' loading='lazy' width={1200} height={630} />
                    )}
                    <span>{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </BlogShell>
  );
}
