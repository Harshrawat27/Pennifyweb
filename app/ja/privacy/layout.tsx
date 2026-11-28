import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: 'Spendlerがどのようにデータを収集・利用・保護しているかを説明します。',
  alternates: {
    canonical: '/ja/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'ja_JP' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
