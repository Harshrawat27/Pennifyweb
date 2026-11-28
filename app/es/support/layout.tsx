import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Soporte',
  description: 'Obtén ayuda con Spendler: respuestas a preguntas frecuentes y cómo contactarnos.',
  alternates: {
    canonical: '/es/support',
    languages: { 'x-default': '/support', en: '/support', ar: '/ar/support', da: '/da/support', es: '/es/support', nl: '/nl/support', sv: '/sv/support', de: '/de/support', ja: '/ja/support', fr: '/fr/support' },
  },
  openGraph: { type: 'website', siteName: 'Spendler', locale: 'es_ES' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang='es'>{children}</div>;
}
