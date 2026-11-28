import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { HOME_DE } from '@/lib/home-i18n';
import { SITE_NAME } from '@/lib/site';

const title = 'Spendler: Haushaltsbuch-App fürs iPhone – ohne Bankverbindung';
const description = 'Einfaches Haushaltsbuch fürs iPhone: Ausgaben in Sekunden erfassen, Budgets setzen, Sparziele erreichen. Mit KI-Kategorien, offline und ohne Bankverbindung.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/de',
    languages: { 'x-default': '/', en: '/', de: '/de', ja: '/ja', fr: '/fr' },
  },
  openGraph: {
    type: 'website',
    url: '/de',
    siteName: SITE_NAME,
    locale: 'de_DE',
    title,
    description,
  },
};

export default function Page() {
  return <HomePage t={HOME_DE} lang='de' />;
}
