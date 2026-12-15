import type { MetadataRoute } from 'next';
import { SITE_URL, LEGAL_LOCALES, HOME_LOCALES } from '@/lib/site';
import { BLOG_LANG_META, BLOG_LANGS, getAllPosts, getPosts } from '@/lib/blog';
import { TOOL_PATH } from '@/lib/tools/emergency-fund';
import { BUDGET_TOOL_PATH } from '@/lib/tools/budget-planner';
import { SAVINGS_TOOL_PATH } from '@/lib/tools/savings';
import { SINKING_FUND_PATH } from '@/lib/tools/sinking-fund';
import { TEDORI_PATH } from '@/lib/tools/tedori';
import { TOOLS_HUB_PATH } from '@/lib/tools';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${SITE_URL}${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...HOME_LOCALES.map((l) => ({
      url: url(`/${l}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    { url: url('/support'), changeFrequency: 'monthly', priority: 0.5 },
    { url: url('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
    { url: url('/terms'), changeFrequency: 'yearly', priority: 0.3 },
    ...LEGAL_LOCALES.flatMap((l) => [
      { url: url(`/${l}/support`), changeFrequency: 'monthly' as const, priority: 0.4 },
      { url: url(`/${l}/privacy`), changeFrequency: 'yearly' as const, priority: 0.2 },
    ]),
  ];

  // Only list a blog index once it has at least one published post.
  const blogIndexes: MetadataRoute.Sitemap = BLOG_LANGS.filter(
    (l) => getPosts(l).some((p) => !p.draft && !p.scheduled)
  ).map((l) => ({
    url: url(BLOG_LANG_META[l].basePath),
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const posts: MetadataRoute.Sitemap = getAllPosts()
    .filter((p) => !p.draft && !p.scheduled)
    .map((p) => ({
      url: url(p.url),
      lastModified: new Date(`${p.updated || p.date}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  const tools: MetadataRoute.Sitemap = BLOG_LANGS.flatMap((l) => [TOOLS_HUB_PATH[l], TOOL_PATH[l], BUDGET_TOOL_PATH[l], SAVINGS_TOOL_PATH[l]]).map((path) => ({
    url: url(path),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  tools.push({ url: url(SINKING_FUND_PATH), lastModified: now, changeFrequency: 'monthly', priority: 0.8 });
  tools.push({ url: url(TEDORI_PATH), lastModified: now, changeFrequency: 'monthly', priority: 0.8 });

  return [...staticPages, ...blogIndexes, ...posts, ...tools];
}
