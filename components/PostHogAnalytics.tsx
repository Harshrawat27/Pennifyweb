'use client';

import { useEffect } from 'react';
import posthog from 'posthog-js';
import { POSTHOG_KEY } from '@/lib/site';

const LANGS = ['de', 'ja', 'fr', 'es', 'nl', 'sv', 'da', 'ar'];

function pageLang(pathname: string) {
  const first = pathname.split('/')[1];
  return LANGS.includes(first) ? first : 'en';
}

/**
 * Privacy-friendly analytics:
 * - cookieless (no cookies, no local storage → no cookie banner needed)
 * - page views only, no autocapture, no session recording, no surveys
 * - one custom event: `app_store_click` whenever someone taps an App Store link
 */
export default function PostHogAnalytics() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!posthog.__loaded) {
      posthog.init(POSTHOG_KEY, {
        api_host: '/ingest',
        ui_host: 'https://us.posthog.com',
        cookieless_mode: 'always',
        capture_pageview: 'history_change',
        capture_pageleave: true,
        autocapture: false,
        disable_session_recording: true,
        disable_surveys: true,
        capture_performance: false,
        person_profiles: 'identified_only',
      });
    }

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="apps.apple.com"]') as HTMLAnchorElement | null;
      if (!link) return;
      const url = new URL(link.href);
      const path = window.location.pathname;
      const blogMatch = path.match(/\/blog\/([^/]+)/);
      posthog.capture('app_store_click', {
        campaign: url.searchParams.get('ct') || null,
        placement: link.closest('header') ? 'header' : link.closest('.blog-cta') ? 'post_end' : 'page',
        page_lang: pageLang(path),
        blog_slug: blogMatch ? blogMatch[1] : null,
        is_blog: Boolean(blogMatch),
      }, { send_instantly: true });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
