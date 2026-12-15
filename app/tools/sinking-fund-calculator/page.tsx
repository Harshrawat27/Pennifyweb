import type { Metadata } from 'next';
import Link from 'next/link';
import BlogShell from '@/components/blog/BlogShell';
import JsonLd from '@/components/JsonLd';
import SinkingFundCalculator from '@/components/tools/SinkingFundCalculator';
import { BLOG_LANG_META } from '@/lib/blog';
import { SITE_NAME, SITE_URL, appStoreUrl } from '@/lib/site';
import { SINKING_FUND_PATH } from '@/lib/tools/sinking-fund';

export const dynamic = 'force-static';

const TITLE = 'Sinking Fund Calculator: How Much to Save Each Month';
const DESCRIPTION =
  'Free sinking fund calculator: add your upcoming expenses, their due dates and what you’ve saved, and see how much to set aside each month, per paycheck and per week.';
const H1 = 'Sinking fund calculator';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SINKING_FUND_PATH },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: BLOG_LANG_META.en.ogLocale,
    url: SINKING_FUND_PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const SECTIONS = [
  {
    h2: 'What is a sinking fund?',
    body: [
      'A sinking fund is money you save a little at a time for an expense you know is coming: holiday gifts, a car insurance bill, a vacation, new tires. Instead of one big hit to your budget, you spread the cost over the months before it’s due.',
      'Most people keep several sinking funds at once. This calculator adds them up so you know the one number to move to savings each month.',
    ],
  },
  {
    h2: 'How to use the sinking fund calculator',
    body: [
      'For each fund, enter the total you’ll need, what you’ve already saved and how many months you have until the bill is due. The calculator divides what’s left by the months remaining and shows the monthly amount for every fund, plus the total.',
      'If you’re paid every two weeks, use the per-paycheck number instead. Set up an automatic transfer for that amount on payday and the funds take care of themselves.',
    ],
  },
  {
    h2: 'Sinking fund vs. emergency fund',
    body: [
      'An emergency fund is for surprises you can’t plan, like a job loss or a medical bill. A sinking fund is for costs you can see coming. Keeping them separate stops planned expenses from slowly draining your safety net.',
    ],
  },
];

const FAQ = [
  {
    q: 'How many sinking funds should I have?',
    a: 'Start with 3 to 5 for your biggest predictable costs, like holidays, car costs, insurance and travel. You can add more once the habit sticks.',
  },
  {
    q: 'Where should I keep my sinking funds?',
    a: 'A high-yield savings account works well. Some banks let you create separate “buckets” inside one account, which makes it easy to see each fund. A spreadsheet or budgeting app works too.',
  },
  {
    q: 'What if I can’t afford the monthly total?',
    a: 'Push back the least important due dates, lower a goal, or start with the fund that’s due soonest. Saving something is always better than putting the whole bill on a credit card.',
  },
];

const RELATED = [
  { href: '/blog/sinking-funds', label: 'Sinking funds: what they are and how to set them up' },
  { href: '/blog/how-to-budget-for-christmas', label: 'How to budget for Christmas' },
  { href: '/tools/savings-goal-calculator', label: 'Savings goal calculator' },
  { href: '/tools/emergency-fund-calculator', label: 'Emergency fund calculator' },
];

export default function Page() {
  const meta = BLOG_LANG_META.en;
  const url = `${SITE_URL}${SINKING_FUND_PATH}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: H1,
        url,
        description: DESCRIPTION,
        inLanguage: meta.htmlLang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: H1, item: url },
        ],
      },
    ],
  };

  return (
    <BlogShell lang='en'>
      <JsonLd data={jsonLd} />
      <article className='tool-page'>
        <nav className='blog-breadcrumb' aria-label='Breadcrumb'>
          <Link href={meta.basePath}>← {meta.ui.backToBlog}</Link>
          <span className='tool-badge'>Free tools</span>
        </nav>
        <header className='tool-header'>
          <h1>{H1}</h1>
          <p>Add the expenses you know are coming and see exactly how much to set aside each month, per paycheck and per week.</p>
        </header>

        <SinkingFundCalculator />

        <aside className='blog-cta tool-cta'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/logo.png' alt='' width={56} height={56} />
          <div>
            <p className='blog-cta-title'>Track every fund on your iPhone</p>
            <p className='blog-cta-text'>
              Spendler lets you set goals for each fund, budget by category and see what’s left each month. No bank linking.
            </p>
          </div>
          <a href={appStoreUrl('tool_en_sinking_fund')} target='_blank' rel='noopener noreferrer'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/applestore.svg' alt={meta.ui.ctaButton} height={48} className='blog-cta-badge' />
          </a>
        </aside>

        <div className='blog-prose tool-prose'>
          {SECTIONS.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <section>
            <h2>FAQ</h2>
            {FAQ.map((f) => (
              <div key={f.q} className='tool-faq'>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        </div>

        <nav className='tool-related' aria-label='Keep reading'>
          <h2>Keep reading</h2>
          <ul>
            {RELATED.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label} →</Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </BlogShell>
  );
}
