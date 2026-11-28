import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { HOME_JA } from '@/lib/home-i18n';
import { SITE_NAME } from '@/lib/site';

const title = 'Spendler：iPhone向け家計簿アプリ（銀行連携なし）';
const description = 'iPhone向けのシンプルな家計簿アプリ。支出を数秒で記録し、AIが自動でカテゴリ分け。予算・貯金目標・サブスク管理にも対応。銀行連携なし、オフラインでも使えます。';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/ja',
    languages: { 'x-default': '/', en: '/', de: '/de', ja: '/ja', fr: '/fr' },
  },
  openGraph: {
    type: 'website',
    url: '/ja',
    siteName: SITE_NAME,
    locale: 'ja_JP',
    title,
    description,
  },
};

export default function Page() {
  return <HomePage t={HOME_JA} lang='ja' />;
}
