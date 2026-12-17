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
 * - custom events:
 *   - `app_store_click` whenever someone taps an App Store link
 *   - `template_download` when someone downloads a file from /downloads/ (Excel/PDF templates)
 *   - `tool_used` the first time someone changes an input in a free tool (once per page view)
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
      const download = (e.target as Element | null)?.closest?.('a[href*="/downloads/"]') as HTMLAnchorElement | null;
      if (download) {
        const file = new URL(download.href).pathname.split('/').pop() || '';
        const path = window.location.pathname;
        posthog.capture('template_download', {
          file,
          file_type: file.split('.').pop() || null,
          page_lang: pageLang(path),
          source: path.includes('/tools/') ? 'tool' : path.includes('/blog/') ? 'blog' : 'other',
        }, { send_instantly: true });
        return;
      }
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
    // First interaction with a free tool on this page view
    let usedOn = '';
    const onInput = (e: Event) => {
      const el = e.target as Element | null;
      if (!el?.closest?.('.tool-calc')) return;
      const path = window.location.pathname;
      if (usedOn === path) return;
      usedOn = path;
      posthog.capture('tool_used', { tool_path: path, page_lang: pageLang(path) });
    };
    const onToolClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest?.('.tool-calc button');
      if (btn) onInput(e);
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('input', onInput, true);
    document.addEventListener('click', onToolClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('input', onInput, true);
      document.removeEventListener('click', onToolClick, true);
    };
  }, []);

  return null;
}
