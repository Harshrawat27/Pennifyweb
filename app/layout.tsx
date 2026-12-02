import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { ConvexClientProvider } from '@/components/ConvexClientProvider';
import { getToken } from '@/lib/auth-server';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import PostHogAnalytics from '@/components/PostHogAnalytics';
import {
  APP_STORE_ID,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from '@/lib/site';

const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | Spendler',
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  // Shows Safari's "Open in App Store" Smart App Banner on iPhone.
  itunes: { appId: APP_STORE_ID },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    creator: TWITTER_HANDLE,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.ico',
    apple: '/logo.png',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // If the auth backend is unreachable, still render the page (signed out)
  // instead of failing every route with a 500.
  const token = await getToken().catch(() => null);
  return (
    <html lang='en'>
      <body className={`${bricolage.variable} antialiased`}>
        <ConvexClientProvider initialToken={token}>
          {children}
        </ConvexClientProvider>
        <Analytics />
        <PostHogAnalytics />
      </body>
    </html>
  );
}
