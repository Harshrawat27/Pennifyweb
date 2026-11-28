// Central place for site-wide SEO values.
// The primary domain is the bare spendler.app (no www): the iOS app's auth,
// receipt scanning and finance chat all call https://spendler.app/api/...,
// so www.spendler.app should redirect here, never the other way round.
export const SITE_URL = 'https://spendler.app';
export const SITE_NAME = 'Spendler';
export const APP_STORE_ID = '6760784989';
export const APP_STORE_URL = `https://apps.apple.com/app/spendler/id${APP_STORE_ID}`;
export const TWITTER_HANDLE = '@Harshrwt27';
export const SUPPORT_EMAIL = 'support@spendler.app';

export const DEFAULT_TITLE = 'Spendler: Expense Tracker & Budget App for iPhone';
export const DEFAULT_DESCRIPTION =
  'Simple expense tracker and budget app for iPhone. Track spending, set budgets and savings goals, with AI categorization and offline support.';

// Locales that have translated legal/support pages.
export const LEGAL_LOCALES = ['ar', 'da', 'es', 'nl', 'sv', 'de', 'ja', 'fr'] as const;

// Languages with a translated homepage (/de, /ja, /fr).
export const HOME_LOCALES = ['de', 'ja', 'fr'] as const;
