import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import JsonLd from '@/components/JsonLd';
import {
  APP_STORE_URL,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  SUPPORT_EMAIL,
} from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: DEFAULT_TITLE },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: '/',
    languages: { 'x-default': '/', en: '/', de: '/de', ja: '/ja', fr: '/fr' },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: SUPPORT_EMAIL,
      sameAs: [APP_STORE_URL, 'https://x.com/Harshrwt27'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'MobileApplication',
      '@id': `${SITE_URL}/#app`,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      operatingSystem: 'iOS',
      applicationCategory: 'FinanceApplication',
      url: SITE_URL,
      installUrl: APP_STORE_URL,
      image: `${SITE_URL}/logo.png`,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePage />
    </>
  );
}
