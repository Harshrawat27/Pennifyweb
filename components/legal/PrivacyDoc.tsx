// Renders a translated privacy policy with the same design as app/privacy/page.tsx.
// Content lives in lib/privacy-i18n.ts. Inline text supports **bold** and [label](url).
import React from 'react';
import { APP_STORE_URL } from '@/lib/site';

export type Block =
  | string
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: [string, string]; rows: [string, string][] } }
  | { sub: string; blocks: Block[] }
  | { contact: { name: string; email: string; note: string } };

export type PrivacyDocContent = {
  lang: string;
  homeHref: string;
  download: string;
  eyebrow: string;
  title: string;
  updated: string;
  translationNote: string;
  intro: Block[];
  sections: { title: string; blocks: Block[] }[];
  footer: {
    rights: string;
    privacy: string;
    privacyHref: string;
    terms: string;
    support: string;
    supportHref: string;
  };
};

function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={i++}>{m[1]}</strong>);
    else
      parts.push(
        <a key={i++} href={m[3]} target='_blank' rel='noopener noreferrer' style={{ color: '#000', textDecoration: 'underline' }}>
          {m[2]}
        </a>
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (typeof b === 'string')
          return (
            <p key={i} style={{ margin: '0 0 12px' }}>
              <Inline text={b} />
            </p>
          );
        if ('ul' in b || 'ol' in b) {
          const items = 'ul' in b ? b.ul : b.ol;
          const Tag = 'ul' in b ? 'ul' : 'ol';
          return (
            <Tag key={i} style={{ paddingLeft: 22, margin: '0 0 12px', listStyle: 'ul' in b ? 'disc' : 'decimal' }}>
              {items.map((it, j) => (
                <li key={j} style={{ marginBottom: 6 }}>
                  <Inline text={it} />
                </li>
              ))}
            </Tag>
          );
        }
        if ('table' in b)
          return (
            <table key={i}>
              <thead>
                <tr>
                  <th>{b.table.head[0]}</th>
                  <th>{b.table.head[1]}</th>
                </tr>
              </thead>
              <tbody>
                {b.table.rows.map(([a, c], j) => (
                  <tr key={j}>
                    <td>{a}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        if ('sub' in b)
          return (
            <div key={i} style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: '#000', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
                {b.sub}
              </h3>
              <Blocks blocks={b.blocks} />
            </div>
          );
        return (
          <div key={i} style={{ backgroundColor: '#fff', border: '1px solid #f0f0f0', borderRadius: 14, padding: '20px 24px', marginTop: 12 }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{b.contact.name}</p>
            <p style={{ margin: '6px 0 0', color: '#a3a3a3' }}>{b.contact.email}</p>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#a3a3a3' }}>{b.contact.note}</p>
          </div>
        );
      })}
    </>
  );
}

export default function PrivacyDoc({ doc }: { doc: PrivacyDocContent }) {
  return (
    <>
      <style>{`
        .btn-hover:hover { opacity: 0.88; }
        .btn-hover { transition: opacity 0.15s ease; }
        table { width: 100%; border-collapse: collapse; margin: 16px 0; }
        th, td { text-align: left; padding: 10px 14px; border-bottom: 1px solid #f0f0f0; font-size: 14px; vertical-align: top; }
        th { font-weight: 600; color: #000; background: #fafafa; }
        td { color: #444; }
      `}</style>
      <div lang={doc.lang} style={{ fontFamily: 'var(--font-geist-sans), system-ui, sans-serif', backgroundColor: '#fafafa', color: '#000', minHeight: '100vh' }}>
        <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f0f0f0' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <a href={doc.homeHref} style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src='/logo.png' alt='Spendler logo' style={{ width: 28, height: 28, borderRadius: 7, display: 'block' }} />
              <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.04em', color: '#000' }}>Spendler</span>
            </a>
            <a href={APP_STORE_URL} target='_blank' rel='noopener noreferrer' className='btn-hover' style={{ backgroundColor: '#000', color: '#fff', padding: '9px 20px', borderRadius: 99, fontSize: 13, fontWeight: 600, textDecoration: 'none', letterSpacing: '-0.01em' }}>
              {doc.download}
            </a>
          </div>
        </nav>

        <main style={{ maxWidth: 720, margin: '0 auto', padding: '64px 24px 96px' }}>
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: 'inline-block', backgroundColor: '#000', color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: 99, marginBottom: 20 }}>
              {doc.eyebrow}
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 16px' }}>
              {doc.title}
            </h1>
            <p style={{ fontSize: 15, color: '#a3a3a3', margin: 0 }}>{doc.updated}</p>
            <p style={{ fontSize: 13, color: '#a3a3a3', margin: '8px 0 0' }}>
              <Inline text={doc.translationNote} />
            </p>
          </div>

          <div style={{ marginBottom: 40, fontSize: 15, lineHeight: 1.75, color: '#444' }}>
            <Blocks blocks={doc.intro} />
          </div>

          {doc.sections.map((s) => (
            <div key={s.title} style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 14px', color: '#000' }}>{s.title}</h2>
              <div style={{ fontSize: 15, lineHeight: 1.75, color: '#444' }}>
                <Blocks blocks={s.blocks} />
              </div>
            </div>
          ))}
        </main>

        <footer style={{ backgroundColor: '#fafafa', borderTop: '1px solid #f0f0f0', padding: '36px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src='/logo.png' alt='Spendler logo' style={{ width: 26, height: 26, borderRadius: 6, display: 'block' }} />
                <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.04em', color: '#000' }}>Spendler</span>
              </div>
              <p style={{ fontSize: 12, color: '#a3a3a3', margin: '4px 0 0' }}>© 2026 Spendler. {doc.footer.rights}</p>
            </div>
            <div style={{ display: 'flex', gap: 24 }}>
              <a href={doc.footer.privacyHref} style={{ fontSize: 13, color: '#a3a3a3', textDecoration: 'none', fontWeight: 500 }}>{doc.footer.privacy}</a>
              <a href='/terms' style={{ fontSize: 13, color: '#a3a3a3', textDecoration: 'none', fontWeight: 500 }}>{doc.footer.terms}</a>
              <a href={doc.footer.supportHref} style={{ fontSize: 13, color: '#a3a3a3', textDecoration: 'none', fontWeight: 500 }}>{doc.footer.support}</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
