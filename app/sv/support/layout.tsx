import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Få hjälp med Spendler: svar på vanliga frågor och hur du kontaktar oss.',
  alternates: {
    canonical: '/sv/support',
    languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'sv_SE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='sv'>{children}</div>;
}
