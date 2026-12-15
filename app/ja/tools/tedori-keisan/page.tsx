import type { Metadata } from 'next';
import Link from 'next/link';
import BlogShell from '@/components/blog/BlogShell';
import JsonLd from '@/components/JsonLd';
import TedoriCalculator from '@/components/tools/TedoriCalculator';
import { BLOG_LANG_META } from '@/lib/blog';
import { SITE_NAME, SITE_URL, appStoreUrl } from '@/lib/site';
import { TEDORI_PATH } from '@/lib/tools/tedori';

export const dynamic = 'force-static';

const TITLE = '手取り計算シミュレーション【2026年】年収から手取りと家計の目安を計算';
const DESCRIPTION =
  '年収（額面）を入れるだけで、手取り額と月の手取り、社会保険料・所得税・住民税の内訳を計算します。2026年の178万円の壁、子ども・子育て支援金にも対応。手取りから家計の予算の目安もわかります。';
const H1 = '手取り計算シミュレーション（2026年）';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: TEDORI_PATH },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: BLOG_LANG_META.ja.ogLocale,
    url: TEDORI_PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const ASSUMPTIONS = [
  '会社員（協会けんぽ加入）、独身で扶養家族なし',
  '健康保険料率は協会けんぽの全国平均（9.9%）。実際は都道府県や加入している健康保険組合で変わります',
  '年収を12か月で割った金額を毎月の給料として計算（ボーナスがある場合、毎月の手取りはこれより少なくなります）',
  '住民税は、実際には前年の所得で決まります。ここでは同じ年収が続いた場合の金額です',
  '生命保険料控除、iDeCo、ふるさと納税などの控除は含みません',
];

const SECTIONS = [
  {
    h2: '手取りとは？額面との違い',
    body: [
      '手取りとは、給料の総支給額（額面）から社会保険料と税金を引いた、実際に口座に振り込まれる金額のことです。会社員の場合、手取りはおおむね額面の75〜85%になります。年収が高くなるほど所得税の税率が上がるため、手取りの割合は下がっていきます。',
    ],
  },
  {
    h2: '給料から引かれるお金の内訳',
    body: [
      '社会保険料には、厚生年金保険料、健康保険料、40〜64歳の人の介護保険料、雇用保険料があります。2026年4月からは、子ども・子育て支援金も健康保険料と一緒に徴収されるようになりました。いちばん大きいのは厚生年金保険料で、給料のおよそ9.15%です。',
      '税金は所得税と住民税です。所得税は、2026年分から基礎控除と給与所得控除が引き上げられ、給与収入だけの人は年収178万円までかからなくなりました。住民税は所得のおよそ10%で、前年の所得をもとに6月から翌年5月まで毎月引かれます。',
    ],
  },
  {
    h2: '手取りから家計の予算を決める',
    body: [
      '家計の予算は、額面ではなく手取りを基準に考えます。上のシミュレーションでは、月の手取りを一人暮らしの一般的な割合（住居費25%、食費14%、貯金22%など）で分けた目安も表示しています。家賃が決まっている人は、その金額を先に入れて、残りを他の項目に振り分けてください。',
      '目安が決まったら、無料の家計簿テンプレートで実際の支出と比べてみましょう。予算と実績の差がわかると、どこを見直せばいいかがはっきりします。',
    ],
  },
];

const FAQ = [
  {
    q: '年収400万円の手取りはいくらですか？',
    a: '独身・40歳未満の会社員の場合、手取り年収はおよそ317万円、月の手取りはおよそ26.4万円です（ボーナスなし・協会けんぽ全国平均で計算した概算）。',
  },
  {
    q: '178万円の壁で手取りはどれくらい増えますか？',
    a: '2026年分から所得税の基礎控除と給与所得控除が引き上げられ、多くの会社員で所得税が年数千円〜数万円ほど下がります。毎月の源泉徴収には2027年1月から反映され、2026年分は年末調整で精算されます。',
  },
  {
    q: 'この計算はどれくらい正確ですか？',
    a: '一般的な条件での概算です。実際の手取りは、加入している健康保険の料率、ボーナスの有無、扶養家族、各種控除などによって変わります。正確な金額は給与明細や源泉徴収票で確認してください。',
  },
  {
    q: '料率はいつ更新されますか？',
    a: '税制改正や社会保険料率の改定（主に3〜4月）にあわせて見直します。このページは2026年12月時点の料率で計算しています。',
  },
];

const RELATED = [
  { href: '/ja/tools/kakeibo-template', label: '家計簿テンプレート（無料・2027年版）' },
  { href: '/ja/blog/tedori-20man-seikatsuhi', label: '手取り20万円の生活費の内訳' },
  { href: '/ja/blog/hitorigurashi-seikatsuhi', label: '一人暮らしの生活費は平均いくら？' },
  { href: '/ja/tools/chokin-simulation', label: '貯金シミュレーション' },
];

export default function Page() {
  const meta = BLOG_LANG_META.ja;
  const url = `${SITE_URL}${TEDORI_PATH}`;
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
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
        publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/ja` },
          { '@type': 'ListItem', position: 2, name: H1, item: url },
        ],
      },
    ],
  };

  return (
    <BlogShell lang='ja'>
      <JsonLd data={jsonLd} />
      <article className='tool-page'>
        <nav className='blog-breadcrumb' aria-label='Breadcrumb'>
          <Link href={meta.basePath}>← {meta.ui.backToBlog}</Link>
          <span className='tool-badge'>無料ツール</span>
        </nav>
        <header className='tool-header'>
          <h1>{H1}</h1>
          <p>年収（額面）から、手取り額と引かれるお金の内訳を計算します。月の手取りから家計の予算の目安もわかります。</p>
        </header>

        <TedoriCalculator />

        <div className='td-assumptions'>
          <strong>計算の前提（概算）</strong>　2026年12月時点の税制・料率で計算しています。
          <ul>
            {ASSUMPTIONS.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <aside className='blog-cta tool-cta'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/logo.png' alt='' width={56} height={56} />
          <div>
            <p className='blog-cta-title'>手取りの中でやりくりするなら</p>
            <p className='blog-cta-text'>
              Spendlerは、手取りから予算を立てて、毎月の残りをひと目で確認できるiPhoneの家計簿アプリ。銀行連携なしで使えます。
            </p>
          </div>
          <a href={appStoreUrl('tool_ja_tedori')} target='_blank' rel='noopener noreferrer'>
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
            <h2>よくある質問</h2>
            {FAQ.map((f) => (
              <div key={f.q} className='tool-faq'>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        </div>

        <nav className='tool-related' aria-label='関連記事'>
          <h2>関連記事</h2>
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
