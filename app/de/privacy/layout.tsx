import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description: 'So erhebt, nutzt und schützt Spendler deine Daten.',
  alternates: {
    canonical: '/de/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
