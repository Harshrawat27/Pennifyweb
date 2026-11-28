import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'الدعم',
  description: 'احصل على المساعدة في Spendler: إجابات للأسئلة الشائعة وطريقة التواصل معنا.',
  alternates: {
    canonical: '/ar/support',
    languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'ar_AR' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='ar' dir="rtl">{children}</div>;
}
