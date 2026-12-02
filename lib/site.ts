// Central place for site-wide SEO values.
// The primary domain is the bare spendler.app (no www): the iOS app's auth,
// receipt scanning and finance chat all call https://spendler.app/api/...,
// so www.spendler.app should redirect here, never the other way round.
export const SITE_URL = 'https://spendler.app';
export const SITE_NAME = 'Spendler';
export const APP_STORE_ID = '6760784989';
export const APP_STORE_URL = `https://apps.apple.com/app/spendler/id${APP_STORE_ID}`;
// App Store campaign tracking. Paste your provider token here (App Store Connect →
// Analytics → Acquisition → Campaigns → "Generate a campaign link" → the number after pt=).
// While it's empty, links stay plain and nothing breaks.
export const APP_STORE_PROVIDER_TOKEN = '128666521';

/** App Store link tagged with a campaign name (shown under Campaigns in App Store Connect). */
export function appStoreUrl(campaign?: string) {
  if (!campaign || !APP_STORE_PROVIDER_TOKEN) return APP_STORE_URL;
  // Apple allows campaign names up to 40 characters.
  const ct = campaign.slice(0, 40);
  return `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?pt=${APP_STORE_PROVIDER_TOKEN}&ct=${encodeURIComponent(ct)}&mt=8`;
}

// PostHog "Spendler" project (public, client-side key — safe to commit).
export const POSTHOG_KEY = 'phc_sJqpcqA4e2hpWgis9B4N5xTxnHGpzZuYFfWXu6mXWZN6';

export const TWITTER_HANDLE = '@Harshrwt27';
export const SUPPORT_EMAIL = 'support@spendler.app';

export const DEFAULT_TITLE = 'Spendler: Expense Tracker & Budget App for iPhone';
export const DEFAULT_DESCRIPTION =
  'Simple expense tracker and budget app for iPhone. Track spending, set budgets and savings goals, with AI categorization and offline support.';

// Locales that have translated legal/support pages.
export const LEGAL_LOCALES = ['ar', 'da', 'es', 'nl', 'sv', 'de', 'ja', 'fr'] as const;

// Languages with a translated homepage (/de, /ja, /fr).
export const HOME_LOCALES = ['de', 'ja', 'fr'] as const;
