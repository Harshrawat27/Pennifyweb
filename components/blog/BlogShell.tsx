import Link from 'next/link';
import { appStoreUrl } from '@/lib/site';
import { BLOG_LANG_META, BLOG_LANGS, type BlogLang } from '@/lib/blog';
import { TOOLS, TOOLS_HUB_PATH, TOOLS_LABEL, TOOLS_LABEL_SHORT } from '@/lib/tools';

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
            <Link href={TOOLS_HUB_PATH[lang]}>
              <span className='nav-full'>{TOOLS_LABEL[lang]}</span>
              <span className='nav-short'>{TOOLS_LABEL_SHORT[lang]}</span>
            </Link>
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
          <nav aria-label={TOOLS_LABEL[lang]} className='blog-footer-tools'>
            <Link href={TOOLS_HUB_PATH[lang]}>
              <strong>{TOOLS_LABEL[lang]}</strong>
            </Link>
            {TOOLS[lang].map((t) => (
              <Link key={t.href} href={t.href}>
                {t.title}
              </Link>
            ))}
          </nav>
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
