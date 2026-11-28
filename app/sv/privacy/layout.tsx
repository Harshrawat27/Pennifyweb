import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Integritetspolicy',
  description: 'Hur Spendler samlar in, använder och skyddar dina data.',
  alternates: {
    canonical: '/sv/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'sv_SE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='sv'>{children}</div>;
}
