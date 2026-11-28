import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية',
  description: 'كيف يجمع Spendler بياناتك ويستخدمها ويحميها.',
  alternates: {
    canonical: '/ar/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'ar_AR' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='ar' dir="rtl">{children}</div>;
}
