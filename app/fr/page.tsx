import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { HOME_FR } from '@/lib/home-i18n';
import { SITE_NAME } from '@/lib/site';

const title = 'Spendler : application de budget pour iPhone, sans connexion bancaire';
const description = 'Application de budget simple pour iPhone : notez vos dépenses en quelques secondes, fixez des budgets et atteignez vos objectifs d’épargne. Classement par IA, hors ligne.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/fr',
    languages: { 'x-default': '/', en: '/', de: '/de', ja: '/ja', fr: '/fr' },
  },
  openGraph: {
    type: 'website',
    url: '/fr',
    siteName: SITE_NAME,
    locale: 'fr_FR',
    title,
    description,
  },
};

export default function Page() {
  return <HomePage t={HOME_FR} lang='fr' />;
}
