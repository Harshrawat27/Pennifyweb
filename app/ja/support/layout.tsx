import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'サポート',
  description: 'Spendlerのサポート：よくある質問とお問い合わせ方法。',
  alternates: {
    canonical: '/ja/support',
    languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'ja_JP' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='ja'>{children}</div>;
}
