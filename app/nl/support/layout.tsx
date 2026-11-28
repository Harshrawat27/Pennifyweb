import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Hulp bij Spendler: antwoorden op veelgestelde vragen en hoe je contact opneemt.',
  alternates: {
    canonical: '/nl/support',
    languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'nl_NL' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='nl'>{children}</div>;
}
