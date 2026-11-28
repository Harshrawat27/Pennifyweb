import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Comment Spendler collecte, utilise et protège vos données.',
  alternates: {
    canonical: '/fr/privacy',
    languages: { 'x-default': '/privacy', en: '/privacy', ar: '/ar/privacy', da: '/da/privacy', es: '/es/privacy', nl: '/nl/privacy', sv: '/sv/privacy', de: '/de/privacy', ja: '/ja/privacy', fr: '/fr/privacy' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'fr_FR' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
