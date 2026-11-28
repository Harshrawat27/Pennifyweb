import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description: 'Hoe Spendler je gegevens verzamelt, gebruikt en beschermt.',
  alternates: {
    canonical: '/nl/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'nl_NL' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='nl'>{children}</div>;
}
