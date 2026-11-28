import Link from 'next/link';
import BlogShell from './BlogShell';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';
import { BLOG_LANG_META, formatDate, getPosts, type BlogLang } from '@/lib/blog';

export default function BlogIndex({ lang }: { lang: BlogLang }) {
  const meta = BLOG_LANG_META[lang];
  const posts = getPosts(lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: meta.ui.heading,
    description: meta.ui.indexDescription,
    url: `${SITE_URL}${meta.basePath}`,
    inLanguage: meta.htmlLang,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <BlogShell lang={lang}>
      <JsonLd data={jsonLd} />
      <section className='blog-hero'>
        <h1>{meta.ui.heading}</h1>
        <p>{meta.ui.subheading}</p>
      </section>

      {posts.length === 0 ? (
        <p className='blog-empty'>{meta.ui.empty}</p>
      ) : (
        <ul className='blog-list'>
          {posts.map((post) => (
            <li key={post.slug} className='blog-card'>
              <Link href={post.url}>
                {post.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.cover}
                    alt={post.coverAlt || ''}
                    loading='lazy'
                    className='blog-card-cover'
                  />
                )}
                <div className='blog-card-body'>
                  <div className='blog-meta'>
                    <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                    <span>·</span>
                    <span>
                      {post.readingMinutes} {meta.ui.minRead}
                    </span>
                    {post.draft && <span className='blog-draft'>DRAFT</span>}
                    {!post.draft && post.scheduled && <span className='blog-draft'>SCHEDULED</span>}
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.description}</p>
                  <span className='blog-read-more'>{meta.ui.readMore} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </BlogShell>
  );
}
