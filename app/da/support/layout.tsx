import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Få hjælp til Spendler: svar på almindelige spørgsmål og kontakt os.',
  alternates: {
    canonical: '/da/support',
    languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'da_DK' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='da'>{children}</div>;
}
