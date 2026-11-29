import Link from 'next/link';
import { appStoreUrl } from '@/lib/site';
import { BLOG_LANG_META, BLOG_LANGS, type BlogLang } from '@/lib/blog';

export default function BlogShell({
  lang,
  children,
}: {
  lang: BlogLang;
  children: React.ReactNode;
}) {
  const meta = BLOG_LANG_META[lang];
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return (
    <div className='blog-root' lang={meta.htmlLang}>
      <header className='blog-header'>
        <div className='blog-container blog-header-inner'>
          <Link href={prefix || '/'} className='blog-brand'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/logo.png' alt='' width={28} height={28} />
            <span>Spendler</span>
          </Link>
          <nav className='blog-nav'>
            <Link href={meta.basePath}>Blog</Link>
            <a
              className='blog-nav-cta'
              href={appStoreUrl(`blog_${lang}_nav`)}
              target='_blank'
              rel='noopener noreferrer'
            >
              App Store
            </a>
          </nav>
        </div>
      </header>

      <main className='blog-container blog-main'>{children}</main>

      <footer className='blog-footer'>
        <div className='blog-container blog-footer-inner'>
          <span>© {new Date().getFullYear()} Spendler</span>
          <nav aria-label='Blog languages' className='blog-lang-switch'>
            {BLOG_LANGS.map((l) => (
              <Link
                key={l}
                href={BLOG_LANG_META[l].basePath}
                hrefLang={BLOG_LANG_META[l].htmlLang}
                aria-current={l === lang ? 'page' : undefined}
              >
                {BLOG_LANG_META[l].name}
              </Link>
            ))}
          </nav>
          <nav className='blog-footer-links'>
            <Link href={`${prefix}/privacy`}>{meta.ui.privacy}</Link>
            <Link href='/terms'>{meta.ui.terms}</Link>
            <Link href={`${prefix}/support`}>{meta.ui.support}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
