import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Get help with Spendler: answers to common questions and how to contact us.',
  alternates: { canonical: '/support', languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
