import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privatlivspolitik',
  description: 'Sådan indsamler, bruger og beskytter Spendler dine data.',
  alternates: {
    canonical: '/da/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'da_DK' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='da'>{children}</div>;
}
