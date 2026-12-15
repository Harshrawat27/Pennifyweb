import type { BlogLang } from '@/lib/blog';

/**
 * Monthly budget planner / household budget template.
 * Shared logic + copy for all 4 languages. Runs only in the browser.
 */

export type BudgetCategory = {
  id: string;
  name: string;
  /** Example budget in local currency (matches the downloadable template). */
  example: number;
  /** Suggested share of take-home income (all shares add up to 1). */
  share: number;
  savings?: boolean;
};

export type BudgetLocale = {
  locale: string;
  currency: string;
  /** Example income lines (first one is the salary). */
  income: { id: string; name: string; example: number }[];
  categories: BudgetCategory[];
  /** Round suggested budgets to this step. */
  roundTo: number;
};

export const BUDGET_LOCALE: Record<BlogLang, BudgetLocale> = {
  ja: {
    locale: 'ja-JP',
    currency: 'JPY',
    roundTo: 1000,
    income: [
      { id: 'salary', name: '給料（手取り）', example: 220000 },
      { id: 'side', name: '副収入・その他', example: 0 },
    ],
    categories: [
      { id: 'housing', name: '住居費', example: 70000, share: 0.25 },
      { id: 'food', name: '食費', example: 35000, share: 0.14 },
      { id: 'eatingOut', name: '外食費', example: 10000, share: 0.04 },
      { id: 'utilities', name: '水道光熱費', example: 12000, share: 0.05 },
      { id: 'phone', name: '通信費', example: 8000, share: 0.03 },
      { id: 'insurance', name: '保険料', example: 5000, share: 0.03 },
      { id: 'transport', name: '交通費', example: 8000, share: 0.03 },
      { id: 'household', name: '日用品', example: 4000, share: 0.02 },
      { id: 'medical', name: '医療費', example: 3000, share: 0.01 },
      { id: 'fun', name: '趣味・娯楽', example: 10000, share: 0.05 },
      { id: 'social', name: '交際費', example: 8000, share: 0.04 },
      { id: 'clothes', name: '被服費', example: 5000, share: 0.03 },
      { id: 'subs', name: 'サブスク', example: 3000, share: 0.01 },
      { id: 'savings', name: '貯金', example: 30000, share: 0.22, savings: true },
      { id: 'other', name: 'その他', example: 5000, share: 0.05 },
    ],
  },
  de: {
    locale: 'de-DE',
    currency: 'EUR',
    roundTo: 10,
    income: [
      { id: 'salary', name: 'Gehalt (netto)', example: 2400 },
      { id: 'side', name: 'Nebeneinkommen / Sonstiges', example: 0 },
    ],
    categories: [
      { id: 'housing', name: 'Wohnen & Nebenkosten', example: 850, share: 0.35 },
      { id: 'food', name: 'Lebensmittel', example: 350, share: 0.14 },
      { id: 'eatingOut', name: 'Essen gehen & Lieferdienste', example: 80, share: 0.04 },
      { id: 'transport', name: 'Mobilität', example: 120, share: 0.06 },
      { id: 'insurance', name: 'Versicherungen', example: 90, share: 0.04 },
      { id: 'subs', name: 'Verträge & Abos', example: 65, share: 0.03 },
      { id: 'health', name: 'Gesundheit & Drogerie', example: 40, share: 0.02 },
      { id: 'fun', name: 'Freizeit & Hobbys', example: 100, share: 0.06 },
      { id: 'clothes', name: 'Kleidung & Shopping', example: 60, share: 0.03 },
      { id: 'gifts', name: 'Geschenke', example: 30, share: 0.02 },
      { id: 'savings', name: 'Sparen / Notgroschen', example: 300, share: 0.18, savings: true },
      { id: 'other', name: 'Sonstiges', example: 50, share: 0.03 },
    ],
  },
  fr: {
    locale: 'fr-FR',
    currency: 'EUR',
    roundTo: 10,
    income: [
      { id: 'salary', name: 'Salaire (net)', example: 2100 },
      { id: 'side', name: 'Autres revenus (CAF, primes…)', example: 0 },
    ],
    categories: [
      { id: 'housing', name: 'Logement & charges', example: 700, share: 0.33 },
      { id: 'energy', name: 'Énergie (électricité, gaz)', example: 90, share: 0.04 },
      { id: 'food', name: 'Courses alimentaires', example: 320, share: 0.15 },
      { id: 'eatingOut', name: 'Restaurants & livraisons', example: 70, share: 0.03 },
      { id: 'transport', name: 'Transports', example: 110, share: 0.05 },
      { id: 'insurance', name: 'Assurances & mutuelle', example: 80, share: 0.04 },
      { id: 'subs', name: 'Téléphone, internet & abonnements', example: 60, share: 0.03 },
      { id: 'health', name: 'Santé & hygiène', example: 30, share: 0.02 },
      { id: 'fun', name: 'Loisirs & sorties', example: 90, share: 0.05 },
      { id: 'clothes', name: 'Vêtements & shopping', example: 50, share: 0.03 },
      { id: 'savings', name: 'Épargne', example: 250, share: 0.2, savings: true },
      { id: 'other', name: 'Divers', example: 40, share: 0.03 },
    ],
  },
  en: {
    locale: 'en-US',
    currency: 'USD',
    roundTo: 10,
    income: [
      { id: 'salary', name: 'Take-home pay', example: 4000 },
      { id: 'side', name: 'Side income / other', example: 0 },
    ],
    categories: [
      { id: 'housing', name: 'Rent / mortgage', example: 1300, share: 0.3 },
      { id: 'utilities', name: 'Utilities', example: 180, share: 0.05 },
      { id: 'groceries', name: 'Groceries', example: 450, share: 0.11 },
      { id: 'eatingOut', name: 'Eating out', example: 150, share: 0.04 },
      { id: 'transport', name: 'Transportation', example: 300, share: 0.08 },
      { id: 'insurance', name: 'Insurance', example: 200, share: 0.05 },
      { id: 'phone', name: 'Phone & internet', example: 110, share: 0.03 },
      { id: 'subs', name: 'Subscriptions', example: 40, share: 0.01 },
      { id: 'health', name: 'Health & personal care', example: 80, share: 0.02 },
      { id: 'fun', name: 'Fun & hobbies', example: 150, share: 0.04 },
      { id: 'shopping', name: 'Clothes & shopping', example: 100, share: 0.03 },
      { id: 'debt', name: 'Debt payments', example: 200, share: 0.04 },
      { id: 'savings', name: 'Savings', example: 600, share: 0.17, savings: true },
      { id: 'other', name: 'Other', example: 120, share: 0.03 },
    ],
  },
};

export type BudgetRowInput = { budget: number; actual: number };

export type BudgetResult = {
  income: number;
  totalBudget: number;
  totalActual: number;
  hasActual: boolean;
  /** income − (actual spending if any was entered, otherwise budgets). */
  left: number;
  /** Planned or actual savings ÷ income. */
  savingsRate: number;
  /** actual ÷ budget (0..∞), only meaningful when hasActual. */
  used: number;
  /** Biggest categories as share of income, largest first. */
  top: { id: string; name: string; amount: number; share: number }[];
};

export function calculateBudget(
  categories: BudgetCategory[],
  incomeValues: number[],
  rows: Record<string, BudgetRowInput>
): BudgetResult {
  const income = incomeValues.reduce((a, b) => a + Math.max(0, b || 0), 0);
  let totalBudget = 0;
  let totalActual = 0;
  for (const c of categories) {
    totalBudget += Math.max(0, rows[c.id]?.budget || 0);
    totalActual += Math.max(0, rows[c.id]?.actual || 0);
  }
  const hasActual = totalActual > 0;
  const pick = (id: string) => (hasActual ? rows[id]?.actual || 0 : rows[id]?.budget || 0);
  const savingsAmount = categories.filter((c) => c.savings).reduce((a, c) => a + pick(c.id), 0);
  const spent = hasActual ? totalActual : totalBudget;
  const top = categories
    .filter((c) => !c.savings)
    .map((c) => ({ id: c.id, name: c.name, amount: pick(c.id), share: income > 0 ? pick(c.id) / income : 0 }))
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  return {
    income,
    totalBudget,
    totalActual,
    hasActual,
    left: income - spent,
    savingsRate: income > 0 ? savingsAmount / income : 0,
    used: totalBudget > 0 ? totalActual / totalBudget : 0,
    top,
  };
}

export function suggestedBudgets(loc: BudgetLocale, income: number): Record<string, number> {
  const out: Record<string, number> = {};
  for (const c of loc.categories) out[c.id] = Math.round((income * c.share) / loc.roundTo) * loc.roundTo;
  return out;
}

export const TEMPLATE_FILES: Record<BlogLang, { xlsx: string; pdf: string }> = {
  ja: { xlsx: '/downloads/kakeibo-template-2027.xlsx', pdf: '/downloads/kakeibo-template-2027.pdf' },
  de: { xlsx: '/downloads/haushaltsbuch-vorlage-2027.xlsx', pdf: '/downloads/haushaltsbuch-vorlage-2027.pdf' },
  fr: { xlsx: '/downloads/tableau-budget-2027.xlsx', pdf: '/downloads/tableau-budget-2027.pdf' },
  en: { xlsx: '/downloads/monthly-budget-template-2027.xlsx', pdf: '/downloads/monthly-budget-template-2027.pdf' },
};

export const BUDGET_TOOL_PATH: Record<BlogLang, string> = {
  en: '/tools/monthly-budget-calculator',
  de: '/de/tools/haushaltsrechner',
  fr: '/fr/tools/calcul-budget-mensuel',
  ja: '/ja/tools/kakeibo-template',
};

export type BudgetCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  breadcrumbTools: string;
  // planner
  incomeTitle: string;
  expensesTitle: string;
  budgetCol: string;
  actualCol: string;
  actualHint: string;
  fillButton: string;
  fillHint: string;
  clearActual: string;
  resultPlanLabel: string;
  resultActualLabel: string;
  resultPlanSub: (income: string, budget: string) => string;
  resultActualSub: (income: string, actual: string) => string;
  over: (amount: string) => string;
  under: (amount: string) => string;
  ringSavings: string;
  ringUsed: string;
  statBudget: string;
  statActual: string;
  statSavings: string;
  statDiff: string;
  topTitle: string;
  ofIncome: string;
  negativeNote: string;
  privacyNote: string;
  // downloads
  downloadsTitle: string;
  downloadsIntro: string;
  xlsxTitle: string;
  xlsxText: string;
  pdfTitle: string;
  pdfText: string;
  downloadLabel: string;
  // page
  ctaTitle: string;
  ctaText: string;
  sections: { h2: string; body: string[] }[];
  faq: { q: string; a: string }[];
  relatedTitle: string;
  related: { href: string; label: string }[];
};

export const BUDGET_COPY: Record<BlogLang, BudgetCopy> = {
  ja: {
    metaTitle: '家計簿テンプレート無料【2027年版】エクセル・印刷用PDF・Web版',
    metaDescription:
      '無料の家計簿テンプレート2027年版。エクセル（12か月＋年間まとめ）、印刷して手書きで使えるPDF、ブラウザでそのまま使えるWeb版の3種類。予算と実績の差額が自動で計算されます。',
    h1: '家計簿テンプレート（無料・2027年版）',
    intro:
      '手取りと項目ごとの予算を入れるだけで、今月いくら残るかがすぐわかります。エクセル版と印刷用PDFもダウンロードできます。',
    breadcrumbTools: '無料ツール',
    incomeTitle: '収入（手取り）',
    expensesTitle: '支出の予算と実績',
    budgetCol: '予算',
    actualCol: '実績',
    actualHint: '実績は空欄でもOK。入力すると予算との差額が表示されます。',
    fillButton: '手取りから目安を入れる',
    fillHint: '一人暮らしの一般的な割合（住居費25%、食費14%、貯金22%など）で予算を自動入力します。',
    clearActual: '実績をクリア',
    resultPlanLabel: '予算を立てたあとの残り',
    resultActualLabel: '今月の残り',
    resultPlanSub: (i, b) => `収入 ${i} − 予算 ${b}`,
    resultActualSub: (i, a) => `収入 ${i} − 実績 ${a}`,
    over: (a) => `${a} オーバー`,
    under: (a) => `あと ${a}`,
    ringSavings: '貯蓄率',
    ringUsed: '予算消化',
    statBudget: '予算の合計',
    statActual: '実績の合計',
    statSavings: '貯金',
    statDiff: '予算との差',
    topTitle: '支出の大きい項目（収入に対する割合）',
    ofIncome: '収入の',
    negativeNote: '支出が収入を上回っています。固定費（住居費・通信費・保険料）から見直すのが効果的です。',
    privacyNote: '計算はブラウザ内だけで行われます。入力した内容は保存・送信されません。',
    downloadsTitle: 'テンプレートをダウンロード（無料）',
    downloadsIntro: '登録やメールアドレスは不要です。クリックするとすぐにダウンロードできます。',
    xlsxTitle: 'エクセル版（.xlsx）',
    xlsxText: '1月〜12月のシート＋年間まとめ。支出を記録すると、項目ごとの実績と差額が自動で計算されます。Googleスプレッドシート・Numbersでも使えます。',
    pdfTitle: '印刷用PDF（A4）',
    pdfText: '手書き派の方向け。年間まとめ・月の予算表・支出記録の3ページ。毎月2ページ目と3ページ目を印刷して使います。',
    downloadLabel: 'ダウンロード',
    ctaTitle: '記録はスマホでもっと簡単に',
    ctaText:
      'Spendlerは、このテンプレートと同じ「予算と実績」で管理できるiPhoneの家計簿アプリ。銀行連携なしで、支出は数秒で記録できます。',
    sections: [
      {
        h2: '3種類の家計簿テンプレートの違い',
        body: [
          'このページでは、同じ項目・同じ考え方で作った3種類の家計簿テンプレートを無料で配布しています。上の「Web版」はブラウザでそのまま使えて、手取りと予算を入れるだけで今月の残りと貯蓄率がわかります。まずは家計の全体像をつかみたい人に向いています。',
          '毎日の支出をしっかり記録したいなら「エクセル版」がおすすめです。月ごとのシートに日付・内容・項目・金額を入力すると、予算との差額と年間の合計が自動で計算されます。紙に書くほうが続く人は「印刷用PDF」を使ってください。',
        ],
      },
      {
        h2: '家計簿テンプレートの使い方',
        body: [
          'まず手取り収入を入力し、項目ごとに1か月の予算を決めます。予算の目安がわからない場合は「手取りから目安を入れる」を押すと、一般的な割合で予算が入ります。そこから家賃など金額が決まっているものを実際の金額に直してください。',
          '月の途中や月末に、項目ごとの実績（実際に使った金額）を入れると、予算より使いすぎた項目がひと目でわかります。最初の1か月は予算どおりにいかなくて当たり前です。実績を見て、翌月の予算を少しずつ現実に近づけていきましょう。',
        ],
      },
      {
        h2: '家計の理想の割合の目安',
        body: [
          'よく使われる目安は、手取りに対して住居費25%前後、食費（外食を除く）14%前後、水道光熱費5%、通信費3%、貯金15〜20%以上です。ただし、住んでいる地域や家族の人数によって大きく変わるので、あくまで出発点として使ってください。',
          '貯金は「余ったらする」ではなく、予算の項目として最初に確保するのが続けるコツです。給料日に先に貯金分を分けておく方法は、先取り貯金の記事でくわしく紹介しています。',
        ],
      },
    ],
    faq: [
      {
        q: 'テンプレートは本当に無料ですか？',
        a: 'はい、すべて無料です。会員登録やメールアドレスの入力も不要で、個人の家計管理であれば自由に使ったり、項目を変えたりできます。',
      },
      {
        q: 'エクセルがなくても使えますか？',
        a: '使えます。.xlsxファイルはGoogleスプレッドシートやMacのNumbersでも開けます。パソコンを使わない場合は、印刷用PDFを印刷して手書きで使ってください。',
      },
      {
        q: '家計簿の項目は変更できますか？',
        a: 'エクセル版では、「1月」シートの項目名を書き換えると、すべての月の支出記録の選択肢と年間まとめに反映されます。項目は10〜15個くらいにしておくと、記録が面倒になりにくいです。',
      },
      {
        q: '共働きや夫婦でも使えますか？',
        a: '使えます。収入欄に2人分の手取りを入れ、共通の支出を予算に入れてください。お小遣いを項目として追加すると、2人で管理しやすくなります。',
      },
    ],
    relatedTitle: '関連記事',
    related: [
      { href: '/ja/blog/excel-kakeibo', label: 'エクセル家計簿の作り方' },
      { href: '/ja/blog/kakeibo-koumoku', label: '家計簿の項目一覧：分け方とおすすめの費目' },
      { href: '/ja/blog/yosan-no-tatekata', label: '家計の予算の立て方｜5ステップ' },
      { href: '/ja/blog/kakeibo-tsukekata', label: '家計簿のつけ方：初心者でも続く簡単な方法' },
    ],
  },
  de: {
    metaTitle: 'Haushaltsrechner: Was bleibt am Monatsende übrig? (kostenlos)',
    metaDescription:
      'Kostenloser Haushaltsrechner: Einnahmen und Ausgaben pro Kategorie eintragen und sofort sehen, was übrig bleibt, wie hoch deine Sparquote ist und wo das meiste Geld hingeht. Mit Excel-Vorlage und PDF zum Ausdrucken.',
    h1: 'Haushaltsrechner',
    intro:
      'Trag dein Nettoeinkommen und deine Ausgaben pro Kategorie ein und sieh sofort, was am Monatsende übrig bleibt. Dazu gibt es das Haushaltsbuch als Excel-Vorlage und PDF.',
    breadcrumbTools: 'Kostenlose Tools',
    incomeTitle: 'Einnahmen (netto)',
    expensesTitle: 'Ausgaben: Budget und Ist',
    budgetCol: 'Budget',
    actualCol: 'Ist',
    actualHint: 'Die Ist-Spalte ist optional. Wenn du sie ausfüllst, siehst du die Abweichung vom Budget.',
    fillButton: 'Richtwerte aus dem Einkommen',
    fillHint: 'Füllt die Budgets mit üblichen Anteilen vom Netto aus (z. B. Wohnen 35 %, Lebensmittel 14 %, Sparen 18 %).',
    clearActual: 'Ist-Werte löschen',
    resultPlanLabel: 'Übrig nach Budget',
    resultActualLabel: 'Übrig diesen Monat',
    resultPlanSub: (i, b) => `Einnahmen ${i} − Budget ${b}`,
    resultActualSub: (i, a) => `Einnahmen ${i} − Ausgaben ${a}`,
    over: (a) => `${a} drüber`,
    under: (a) => `noch ${a}`,
    ringSavings: 'Sparquote',
    ringUsed: 'genutzt',
    statBudget: 'Budget gesamt',
    statActual: 'Ausgaben gesamt',
    statSavings: 'Sparen',
    statDiff: 'Abweichung',
    topTitle: 'Größte Ausgaben (Anteil am Einkommen)',
    ofIncome: 'vom Einkommen',
    negativeNote: 'Du gibst mehr aus, als du einnimmst. Am meisten bringt es meist, zuerst die Fixkosten (Wohnen, Verträge, Versicherungen) zu prüfen.',
    privacyNote: 'Wird nur in deinem Browser berechnet. Nichts, was du eingibst, wird gespeichert oder gesendet.',
    downloadsTitle: 'Haushaltsbuch-Vorlage herunterladen (kostenlos)',
    downloadsIntro: 'Ohne Anmeldung und ohne E-Mail-Adresse. Einfach klicken und loslegen.',
    xlsxTitle: 'Excel-Vorlage (.xlsx)',
    xlsxText: 'Ein Blatt pro Monat (Januar bis Dezember) plus Jahresübersicht. Ausgaben eintragen, Summen und Abweichungen rechnen sich automatisch. Läuft auch in Google Tabellen und Numbers.',
    pdfTitle: 'PDF zum Ausdrucken (A4)',
    pdfText: 'Für alle, die lieber mit Stift arbeiten: Jahresübersicht, Monatsbudget und Ausgabenliste. Seite 2 und 3 jeden Monat neu ausdrucken.',
    downloadLabel: 'Herunterladen',
    ctaTitle: 'Noch einfacher auf dem iPhone',
    ctaText:
      'Spendler funktioniert wie dieser Rechner: Budget pro Kategorie, Monatsübersicht, Auswertungen. Ausgaben trägst du in Sekunden ein, ganz ohne Bankverbindung.',
    sections: [
      {
        h2: 'So funktioniert der Haushaltsrechner',
        body: [
          'Trag oben dein monatliches Nettoeinkommen ein und vergib für jede Kategorie ein Budget. Der Rechner zeigt dir sofort, wie viel nach deinem Plan übrig bleibt und wie hoch deine Sparquote ist. Wenn du nicht weißt, wo du anfangen sollst, nutze „Richtwerte aus dem Einkommen“ und passe danach die festen Beträge wie die Miete an.',
          'Am Monatsende trägst du in der Spalte „Ist“ ein, was du wirklich ausgegeben hast. Dann siehst du, welche Kategorien über dem Budget liegen und was tatsächlich übrig geblieben ist.',
        ],
      },
      {
        h2: 'Wie viel sollte von welchem Posten übrig bleiben?',
        body: [
          'Eine einfache Orientierung ist die 50-30-20-Regel: etwa 50 % für Fixkosten und Grundbedarf, 30 % für Wünsche und 20 % zum Sparen. In teuren Städten liegen allein die Wohnkosten oft schon bei 35 bis 40 % vom Netto. Dann ist es normal, beim Rest etwas knapper zu planen.',
          'Wichtiger als die perfekte Quote ist, dass Sparen ein fester Posten im Budget ist und nicht nur das, was am Ende übrig bleibt. Richte am besten direkt nach dem Gehaltseingang einen Dauerauftrag aufs Sparkonto ein.',
        ],
      },
      {
        h2: 'Vom Rechner zum Haushaltsbuch',
        body: [
          'Der Rechner zeigt dir ein Bild von einem Monat. Wenn du dauerhaft den Überblick behalten willst, lade dir die kostenlose Excel-Vorlage herunter: Sie hat ein Blatt pro Monat und eine Jahresübersicht, die sich automatisch füllt. Wer lieber auf Papier arbeitet, nimmt das PDF zum Ausdrucken.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ist der Haushaltsrechner kostenlos?',
        a: 'Ja, der Rechner und beide Vorlagen sind komplett kostenlos und ohne Anmeldung nutzbar.',
      },
      {
        q: 'Werden meine Zahlen gespeichert?',
        a: 'Nein. Die Berechnung läuft nur in deinem Browser. Wenn du die Seite neu lädst, sind die Eingaben weg. Für eine dauerhafte Übersicht nutze die Excel-Vorlage oder eine App.',
      },
      {
        q: 'Soll ich mit Brutto oder Netto rechnen?',
        a: 'Mit Netto, also dem Betrag, der tatsächlich auf deinem Konto ankommt. Nur dieses Geld kannst du verplanen.',
      },
      {
        q: 'Welche Kategorien brauche ich?',
        a: 'Für die meisten Haushalte reichen 10 bis 15 Kategorien. Wichtig ist, dass Wohnen, Lebensmittel, Mobilität, Versicherungen, Verträge und Sparen getrennt sind. Alles Kleine kann unter „Sonstiges“ laufen.',
      },
    ],
    relatedTitle: 'Das könnte dich auch interessieren',
    related: [
      { href: '/de/blog/haushaltsbuch-vorlage', label: 'Haushaltsbuch-Vorlage kostenlos (Excel) mit Anleitung' },
      { href: '/de/blog/monatsbudget-planen', label: 'Monatsbudget planen in 6 Schritten' },
      { href: '/de/blog/50-30-20-regel', label: 'Die 50-30-20-Regel einfach erklärt' },
      { href: '/de/blog/fixe-und-variable-kosten', label: 'Fixe und variable Kosten im Haushalt' },
    ],
  },
  fr: {
    metaTitle: 'Calcul budget mensuel : simulateur gratuit + tableau Excel',
    metaDescription:
      'Calculez votre budget mensuel gratuitement : revenus, dépenses par poste, reste à vivre et taux d’épargne en un coup d’œil. Avec tableau de budget Excel et PDF à imprimer.',
    h1: 'Calcul du budget mensuel',
    intro:
      'Entrez vos revenus nets et vos dépenses par poste pour voir tout de suite ce qu’il vous reste en fin de mois. Tableau Excel et PDF à imprimer inclus.',
    breadcrumbTools: 'Outils gratuits',
    incomeTitle: 'Revenus (nets)',
    expensesTitle: 'Dépenses : budget et réel',
    budgetCol: 'Budget',
    actualCol: 'Réel',
    actualHint: 'La colonne « Réel » est facultative. Remplissez-la pour voir l’écart avec votre budget.',
    fillButton: 'Remplir selon mes revenus',
    fillHint: 'Propose un budget à partir de proportions courantes (logement 33 %, courses 15 %, épargne 20 %…).',
    clearActual: 'Effacer le réel',
    resultPlanLabel: 'Reste après budget',
    resultActualLabel: 'Reste ce mois-ci',
    resultPlanSub: (i, b) => `Revenus ${i} − budget ${b}`,
    resultActualSub: (i, a) => `Revenus ${i} − dépenses ${a}`,
    over: (a) => `${a} de dépassement`,
    under: (a) => `encore ${a}`,
    ringSavings: 'Épargne',
    ringUsed: 'utilisé',
    statBudget: 'Budget total',
    statActual: 'Dépenses totales',
    statSavings: 'Épargne',
    statDiff: 'Écart',
    topTitle: 'Plus gros postes (part des revenus)',
    ofIncome: 'des revenus',
    negativeNote: 'Vos dépenses dépassent vos revenus. Commencez par revoir les charges fixes : logement, abonnements, assurances.',
    privacyNote: 'Calculé uniquement dans votre navigateur. Rien n’est enregistré ni envoyé.',
    downloadsTitle: 'Télécharger le tableau de budget (gratuit)',
    downloadsIntro: 'Sans inscription ni adresse e-mail.',
    xlsxTitle: 'Tableau Excel (.xlsx)',
    xlsxText: 'Une feuille par mois (janvier à décembre) et un bilan annuel. Saisissez vos dépenses, les totaux et les écarts se calculent tout seuls. Compatible Google Sheets et Numbers.',
    pdfTitle: 'PDF à imprimer (A4)',
    pdfText: 'Pour ceux qui préfèrent le papier : bilan annuel, budget du mois et relevé des dépenses. Imprimez les pages 2 et 3 chaque mois.',
    downloadLabel: 'Télécharger',
    ctaTitle: 'Encore plus simple sur iPhone',
    ctaText:
      'Spendler reprend le même principe : un budget par catégorie, un bilan du mois et des rapports. Vous notez une dépense en quelques secondes, sans connexion bancaire.',
    sections: [
      {
        h2: 'Comment calculer son budget mensuel',
        body: [
          'Indiquez vos revenus nets du mois, puis un montant pour chaque poste de dépenses. Le simulateur affiche immédiatement ce qu’il reste après votre budget et votre taux d’épargne. Si vous ne savez pas par où commencer, cliquez sur « Remplir selon mes revenus », puis corrigez les montants fixes comme le loyer.',
          'En fin de mois, notez vos dépenses réelles dans la colonne « Réel ». Vous voyez alors quels postes ont dépassé et ce qu’il vous reste vraiment.',
        ],
      },
      {
        h2: 'Quelle répartition viser ?',
        body: [
          'Un repère simple est la règle 50/30/20 : 50 % pour les besoins, 30 % pour les envies et 20 % pour l’épargne. Dans les grandes villes, le logement dépasse souvent 33 % des revenus ; il faut alors resserrer un peu les autres postes.',
          'L’essentiel est de traiter l’épargne comme une dépense prévue, pas comme ce qui reste à la fin. Un virement automatique juste après le salaire est le moyen le plus fiable.',
        ],
      },
    ],
    faq: [
      {
        q: 'Le simulateur est-il gratuit ?',
        a: 'Oui, le simulateur et les deux modèles sont gratuits, sans inscription.',
      },
      {
        q: 'Mes données sont-elles enregistrées ?',
        a: 'Non. Le calcul se fait uniquement dans votre navigateur et rien n’est envoyé. Pour suivre votre budget dans la durée, utilisez le tableau Excel ou une application.',
      },
      {
        q: 'Qu’est-ce que le reste à vivre ?',
        a: 'C’est ce qu’il vous reste une fois les charges fixes payées. Notre article sur le reste à vivre explique comment le calculer et l’augmenter.',
      },
    ],
    relatedTitle: 'À lire aussi',
    related: [
      { href: '/fr/blog/tableau-budget', label: 'Tableau de budget gratuit (Excel) : mode d’emploi' },
      { href: '/fr/blog/budget-mensuel', label: 'Budget mensuel : comment le préparer en 5 étapes' },
      { href: '/fr/blog/regle-50-30-20', label: 'La règle 50/30/20 expliquée' },
      { href: '/fr/blog/reste-a-vivre', label: 'Reste à vivre : comment le calculer' },
    ],
  },
  en: {
    metaTitle: 'Monthly Budget Calculator (Free) + Budget Template',
    metaDescription:
      'Free monthly budget calculator: enter your take-home pay and spending by category to see what’s left, your savings rate and where your money goes. Includes a free Excel budget template and printable PDF.',
    h1: 'Monthly budget calculator',
    intro:
      'Enter your take-home pay and a budget for each category to see what’s left at the end of the month. Free Excel template and printable PDF included.',
    breadcrumbTools: 'Free tools',
    incomeTitle: 'Income (after tax)',
    expensesTitle: 'Spending: budget vs. actual',
    budgetCol: 'Budget',
    actualCol: 'Actual',
    actualHint: 'Actual is optional. Fill it in to see how you did against your budget.',
    fillButton: 'Suggest from my income',
    fillHint: 'Fills in budgets using common shares of take-home pay (housing 30%, groceries 11%, savings 17%, and so on).',
    clearActual: 'Clear actuals',
    resultPlanLabel: 'Left after budgeting',
    resultActualLabel: 'Left this month',
    resultPlanSub: (i, b) => `Income ${i} − budget ${b}`,
    resultActualSub: (i, a) => `Income ${i} − spent ${a}`,
    over: (a) => `${a} over`,
    under: (a) => `${a} left`,
    ringSavings: 'Saved',
    ringUsed: 'Used',
    statBudget: 'Total budget',
    statActual: 'Total spent',
    statSavings: 'Savings',
    statDiff: 'vs. budget',
    topTitle: 'Biggest categories (share of income)',
    ofIncome: 'of income',
    negativeNote: 'You’re spending more than you earn. Fixed costs like housing, insurance and subscriptions are usually the best place to start cutting.',
    privacyNote: 'Calculated in your browser. Nothing you enter is saved or sent anywhere.',
    downloadsTitle: 'Download the free budget template',
    downloadsIntro: 'No sign-up, no email address.',
    xlsxTitle: 'Excel template (.xlsx)',
    xlsxText: 'One sheet per month (January to December) plus a yearly summary. Log your spending and the totals and differences calculate themselves. Works in Google Sheets and Numbers too.',
    pdfTitle: 'Printable PDF (A4)',
    pdfText: 'For pen-and-paper budgeters: yearly overview, monthly budget and spending log. Print pages 2 and 3 each month.',
    downloadLabel: 'Download',
    ctaTitle: 'Easier on your iPhone',
    ctaText:
      'Spendler works like this calculator: a budget per category, a monthly overview and reports. Log spending in seconds, with no bank linking.',
    sections: [
      {
        h2: 'How to use the monthly budget calculator',
        body: [
          'Start with your take-home pay, then give every category a monthly budget. The calculator shows what’s left after your plan and your savings rate as you type. Not sure where to start? Tap “Suggest from my income”, then change the fixed amounts like rent to what you actually pay.',
          'At the end of the month, fill in the Actual column. You’ll see which categories went over and how much really stayed in your account.',
        ],
      },
      {
        h2: 'What’s a good budget split?',
        body: [
          'A common starting point is the 50/30/20 rule: about 50% for needs, 30% for wants and 20% for savings and debt payoff. If you live somewhere expensive, housing alone can take 35% or more, and that’s fine as long as the rest of the budget adjusts.',
          'If you like every dollar to have a job, aim for “left after budgeting” to be zero. That’s zero-based budgeting, and it works well with this calculator.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is this budget calculator free?',
        a: 'Yes. The calculator and both templates are free, with no sign-up.',
      },
      {
        q: 'Do you save my numbers?',
        a: 'No. Everything is calculated in your browser and nothing is sent anywhere. To track your budget month after month, use the Excel template or an app.',
      },
      {
        q: 'Should I budget with gross or net income?',
        a: 'Use net income, the amount that actually lands in your account after taxes and deductions. That’s the money you can spend.',
      },
    ],
    relatedTitle: 'Keep reading',
    related: [
      { href: '/blog/how-to-make-a-budget', label: 'How to make a budget in 5 steps' },
      { href: '/blog/budget-categories', label: 'Budget categories list: 50+ examples' },
      { href: '/blog/zero-based-budgeting', label: 'Zero-based budgeting: a simple guide' },
      { href: '/blog/weekly-budget', label: 'How to make a weekly budget' },
    ],
  },
};
