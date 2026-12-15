import type { BlogLang } from '@/lib/blog';

/**
 * Savings calculator (Sparrechner / 貯金シミュレーション / simulateur d'épargne / savings goal calculator).
 * Monthly deposits at the end of each month, interest compounded monthly (nominal annual rate ÷ 12).
 * Runs only in the browser.
 */

export type SavingsMode = 'final' | 'goal';

export type SavingsLocale = {
  locale: string;
  currency: string;
  defaults: { start: number; monthly: number; rate: number; years: number; goal: number };
  maxYears: number;
};

export const SAVINGS_LOCALE: Record<BlogLang, SavingsLocale> = {
  de: { locale: 'de-DE', currency: 'EUR', defaults: { start: 1000, monthly: 200, rate: 2.5, years: 10, goal: 10000 }, maxYears: 40 },
  fr: { locale: 'fr-FR', currency: 'EUR', defaults: { start: 1000, monthly: 150, rate: 2.5, years: 10, goal: 10000 }, maxYears: 40 },
  en: { locale: 'en-US', currency: 'USD', defaults: { start: 1000, monthly: 300, rate: 4, years: 5, goal: 20000 }, maxYears: 40 },
  ja: { locale: 'ja-JP', currency: 'JPY', defaults: { start: 100000, monthly: 30000, rate: 0, years: 5, goal: 1000000 }, maxYears: 40 },
};

export type YearRow = { year: number; deposits: number; interest: number; balance: number };

export type SavingsResult = {
  monthly: number;
  final: number;
  deposits: number;
  interest: number;
  rows: YearRow[];
  /** Goal mode: goal already reached by the start amount + interest alone. */
  goalReachedWithoutSaving: boolean;
};

function grow(start: number, monthly: number, annualRate: number, years: number): YearRow[] {
  const r = annualRate / 100 / 12;
  let balance = start;
  let deposits = start;
  const rows: YearRow[] = [];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + r) + monthly;
      deposits += monthly;
    }
    rows.push({ year: y, deposits, interest: balance - deposits, balance });
  }
  return rows;
}

/** Monthly saving needed to reach `goal` after `years`. */
export function monthlyForGoal(start: number, goal: number, annualRate: number, years: number): number {
  const n = years * 12;
  const r = annualRate / 100 / 12;
  const grown = r === 0 ? start : start * Math.pow(1 + r, n);
  const missing = goal - grown;
  if (missing <= 0) return 0;
  const factor = r === 0 ? n : (Math.pow(1 + r, n) - 1) / r;
  return missing / factor;
}

export function calculateSavings(input: {
  mode: SavingsMode;
  start: number;
  monthly: number;
  rate: number;
  years: number;
  goal: number;
}): SavingsResult {
  const start = Math.max(0, input.start || 0);
  const rate = Math.max(0, Math.min(30, input.rate || 0));
  const years = Math.max(1, Math.round(input.years || 1));
  let monthly = Math.max(0, input.monthly || 0);
  let goalReachedWithoutSaving = false;
  if (input.mode === 'goal') {
    monthly = Math.ceil(monthlyForGoal(start, Math.max(0, input.goal || 0), rate, years));
    goalReachedWithoutSaving = monthly === 0 && start > 0;
  }
  const rows = grow(start, monthly, rate, years);
  const last = rows[rows.length - 1];
  return {
    monthly,
    final: last.balance,
    deposits: last.deposits,
    interest: last.interest,
    rows,
    goalReachedWithoutSaving,
  };
}

export const SAVINGS_TOOL_PATH: Record<BlogLang, string> = {
  en: '/tools/savings-goal-calculator',
  de: '/de/tools/sparrechner',
  fr: '/fr/tools/simulateur-epargne',
  ja: '/ja/tools/chokin-simulation',
};

export type SavingsCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  breadcrumbTools: string;
  modeFinal: string;
  modeFinalHint: string;
  modeGoal: string;
  modeGoalHint: string;
  startLabel: string;
  monthlyLabel: string;
  goalLabel: string;
  rateLabel: string;
  rateHint: string;
  yearsLabel: string;
  yearsUnit: (n: number) => string;
  resultFinalLabel: string;
  resultGoalLabel: string;
  resultFinalSub: (years: string, monthly: string) => string;
  resultGoalSub: (goal: string, years: string) => string;
  goalReached: string;
  ringLabel: string;
  depositsLabel: string;
  interestLabel: string;
  chartTitle: string;
  tableToggle: string;
  tableYear: string;
  tableDeposits: string;
  tableInterest: string;
  tableBalance: string;
  taxNote: string;
  privacyNote: string;
  ctaTitle: string;
  ctaText: string;
  sections: { h2: string; body: string[] }[];
  faq: { q: string; a: string }[];
  relatedTitle: string;
  related: { href: string; label: string }[];
};

export const SAVINGS_COPY: Record<BlogLang, SavingsCopy> = {
  de: {
    metaTitle: 'Sparrechner: Wie viel hast du mit Zinsen? (kostenlos)',
    metaDescription:
      'Kostenloser Sparrechner mit Zinseszins: Startkapital, monatliche Sparrate, Zinssatz und Laufzeit eingeben und Endkapital, Einzahlungen und Zinsen sehen. Oder ausrechnen, wie viel du für dein Sparziel pro Monat zurücklegen musst.',
    h1: 'Sparrechner',
    intro:
      'Rechne aus, wie viel aus deiner monatlichen Sparrate mit Zinsen wird oder wie viel du pro Monat sparen musst, um dein Sparziel zu erreichen.',
    breadcrumbTools: 'Kostenlose Tools',
    modeFinal: 'Endkapital berechnen',
    modeFinalHint: 'Was wird aus meiner Sparrate?',
    modeGoal: 'Sparrate für ein Ziel',
    modeGoalHint: 'Wie viel muss ich pro Monat sparen?',
    startLabel: 'Startkapital',
    monthlyLabel: 'Monatliche Sparrate',
    goalLabel: 'Sparziel',
    rateLabel: 'Zinssatz pro Jahr',
    rateHint: 'Trag den aktuellen Zins deines Tagesgeld- oder Festgeldkontos ein. 0 % = Sparen ohne Zinsen.',
    yearsLabel: 'Laufzeit',
    yearsUnit: (n) => (n === 1 ? '1 Jahr' : `${n} Jahre`),
    resultFinalLabel: 'Dein Endkapital',
    resultGoalLabel: 'Nötige Sparrate pro Monat',
    resultFinalSub: (y, m) => `nach ${y.replace(/Jahre$/, 'Jahren')} mit ${m} pro Monat`,
    resultGoalSub: (g, y) => `um ${g} in ${y.replace(/Jahre$/, 'Jahren')} zu erreichen`,
    goalReached: 'Dein Startkapital erreicht das Ziel schon allein durch die Zinsen. Du musst nichts mehr dazusparen.',
    ringLabel: 'Zinsen',
    depositsLabel: 'Eingezahlt',
    interestLabel: 'Zinsen',
    chartTitle: 'Entwicklung pro Jahr',
    tableToggle: 'Tabelle pro Jahr anzeigen',
    tableYear: 'Jahr',
    tableDeposits: 'Eingezahlt',
    tableInterest: 'Zinsen',
    tableBalance: 'Kontostand',
    taxNote: 'Berechnung vor Steuern, mit monatlicher Verzinsung. Zinsen über dem Sparerpauschbetrag sind steuerpflichtig.',
    privacyNote: 'Wird nur in deinem Browser berechnet. Nichts, was du eingibst, wird gespeichert oder gesendet.',
    ctaTitle: 'Sparziele im Blick behalten',
    ctaText:
      'Mit Spendler setzt du Sparziele, siehst deinen Fortschritt und weißt jeden Monat, was übrig bleibt. Auf dem iPhone, ohne Bankverbindung.',
    sections: [
      {
        h2: 'So funktioniert der Sparrechner',
        body: [
          'Im Modus „Endkapital berechnen“ gibst du dein Startkapital, deine monatliche Sparrate, den Zinssatz und die Laufzeit ein. Der Rechner zeigt dir, wie viel am Ende auf dem Konto ist und welcher Teil davon aus Zinsen stammt.',
          'Im Modus „Sparrate für ein Ziel“ drehst du die Frage um: Du gibst dein Sparziel und die Laufzeit ein und siehst, wie viel du jeden Monat zurücklegen musst. Das ist praktisch für Ziele wie einen Notgroschen, ein Auto oder eine Reise.',
        ],
      },
      {
        h2: 'Was ist der Zinseszins?',
        body: [
          'Beim Zinseszins bekommst du nicht nur Zinsen auf dein eingezahltes Geld, sondern auch auf die Zinsen, die schon gutgeschrieben wurden. Über wenige Jahre ist der Effekt klein, über 20 oder 30 Jahre wird er groß. Im Diagramm siehst du, wie der Zinsanteil mit der Zeit wächst.',
          'Wichtiger als ein hoher Zinssatz ist am Anfang aber die Sparrate selbst. Wer regelmäßig spart, am besten per Dauerauftrag direkt nach dem Gehaltseingang, kommt fast immer weiter als jemand, der auf den perfekten Zins wartet.',
        ],
      },
    ],
    faq: [
      {
        q: 'Rechnet der Sparrechner mit Zinseszins?',
        a: 'Ja. Die Zinsen werden monatlich gutgeschrieben und weiter verzinst. Die Sparrate wird jeweils am Monatsende eingezahlt.',
      },
      {
        q: 'Sind Steuern berücksichtigt?',
        a: 'Nein, die Berechnung erfolgt vor Steuern. In Deutschland sind Kapitalerträge bis zum Sparerpauschbetrag steuerfrei, darüber fällt die Abgeltungsteuer an.',
      },
      {
        q: 'Welchen Zinssatz soll ich eintragen?',
        a: 'Den Zins, den deine Bank aktuell für Tagesgeld oder Festgeld zahlt. Zinsen ändern sich, rechne zur Sicherheit auch einmal mit einem etwas niedrigeren Wert.',
      },
      {
        q: 'Wie viel sollte ich im Monat sparen?',
        a: 'Eine gängige Orientierung sind 10 bis 20 % vom Nettoeinkommen. Wie du deine eigene Sparquote findest, erklären wir im Artikel „Wie viel sollte ich im Monat sparen?“.',
      },
    ],
    relatedTitle: 'Das könnte dich auch interessieren',
    related: [
      { href: '/de/blog/wie-viel-sparen-im-monat', label: 'Wie viel sollte ich im Monat sparen?' },
      { href: '/de/blog/sparziele-erreichen', label: 'Sparziele erreichen: So klappt es wirklich' },
      { href: '/de/blog/52-wochen-challenge', label: '52-Wochen-Challenge 2027' },
      { href: '/de/tools/notgroschen-rechner', label: 'Notgroschen-Rechner' },
    ],
  },
  en: {
    metaTitle: 'Savings Goal Calculator: How Much to Save Each Month',
    metaDescription:
      'Free savings goal calculator: find out how much to save each month to reach your goal, or how much your savings will grow with interest. Includes a year-by-year breakdown.',
    h1: 'Savings goal calculator',
    intro:
      'Find out how much to save each month to hit your goal, or see how much your monthly savings will grow to with interest.',
    breadcrumbTools: 'Free tools',
    modeFinal: 'How much will I have?',
    modeFinalHint: 'Grow my monthly savings',
    modeGoal: 'Reach a goal',
    modeGoalHint: 'How much per month?',
    startLabel: 'Starting balance',
    monthlyLabel: 'Monthly savings',
    goalLabel: 'Savings goal',
    rateLabel: 'Annual interest rate',
    rateHint: 'Use your savings account’s current rate. Set 0% to plan without interest.',
    yearsLabel: 'Time',
    yearsUnit: (n) => (n === 1 ? '1 year' : `${n} years`),
    resultFinalLabel: 'You’ll have',
    resultGoalLabel: 'Save each month',
    resultFinalSub: (y, m) => `after ${y}, saving ${m} a month`,
    resultGoalSub: (g, y) => `to reach ${g} in ${y}`,
    goalReached: 'Your starting balance reaches the goal on interest alone. No monthly savings needed.',
    ringLabel: 'interest',
    depositsLabel: 'You put in',
    interestLabel: 'Interest earned',
    chartTitle: 'Growth by year',
    tableToggle: 'Show year-by-year table',
    tableYear: 'Year',
    tableDeposits: 'Deposits',
    tableInterest: 'Interest',
    tableBalance: 'Balance',
    taxNote: 'Before taxes, compounded monthly. Interest on savings is usually taxable income.',
    privacyNote: 'Calculated in your browser. Nothing you enter is saved or sent anywhere.',
    ctaTitle: 'Track your goals on your iPhone',
    ctaText:
      'Spendler lets you set savings goals, see your progress and know what’s left each month. No bank linking.',
    sections: [
      {
        h2: 'How to use the savings goal calculator',
        body: [
          'Choose “Reach a goal”, enter your goal, what you’ve already saved and how many years you have. The calculator shows exactly how much to set aside each month. It works for any goal: an emergency fund, a car, a wedding or a down payment.',
          'Choose “How much will I have?” to go the other way: enter what you can save each month and see what it grows to, including interest.',
        ],
      },
      {
        h2: 'Make the monthly number automatic',
        body: [
          'Once you know your monthly number, set up an automatic transfer to savings on payday. Saving first and spending what’s left is the most reliable way to hit a goal, because you never have to decide again.',
          'For several goals at once, give each its own pot. That’s the idea behind sinking funds: a little each month for every known future expense.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does the calculator include compound interest?',
        a: 'Yes. Interest is added monthly and earns interest itself. Deposits are made at the end of each month.',
      },
      {
        q: 'What interest rate should I use?',
        a: 'Use the current rate on your savings account. Rates change, so it’s smart to also check the result at a slightly lower rate.',
      },
      {
        q: 'How much should I save each month?',
        a: 'A common target is 10–20% of take-home pay, but your goal and timeline matter more. Our guide on how much to save each month walks through it.',
      },
    ],
    relatedTitle: 'Keep reading',
    related: [
      { href: '/blog/how-much-should-i-save-each-month', label: 'How much should I save each month?' },
      { href: '/blog/sinking-funds', label: 'Sinking funds: what they are and how to set them up' },
      { href: '/blog/pay-yourself-first', label: 'Pay yourself first' },
      { href: '/tools/emergency-fund-calculator', label: 'Emergency fund calculator' },
    ],
  },
  fr: {
    metaTitle: 'Simulateur d’épargne gratuit : combien aurez-vous ?',
    metaDescription:
      'Simulateur d’épargne gratuit avec intérêts composés : capital de départ, versement mensuel, taux et durée. Ou calculez combien épargner par mois pour atteindre votre objectif.',
    h1: 'Simulateur d’épargne',
    intro:
      'Calculez ce que deviendra votre épargne mensuelle avec les intérêts, ou combien mettre de côté chaque mois pour atteindre votre objectif.',
    breadcrumbTools: 'Outils gratuits',
    modeFinal: 'Capital final',
    modeFinalHint: 'Que va devenir mon épargne ?',
    modeGoal: 'Objectif d’épargne',
    modeGoalHint: 'Combien épargner par mois ?',
    startLabel: 'Capital de départ',
    monthlyLabel: 'Versement mensuel',
    goalLabel: 'Objectif',
    rateLabel: 'Taux annuel',
    rateHint: 'Indiquez le taux actuel de votre placement (livret, compte à terme…). 0 % = épargne sans intérêts.',
    yearsLabel: 'Durée',
    yearsUnit: (n) => (n === 1 ? '1 an' : `${n} ans`),
    resultFinalLabel: 'Votre capital final',
    resultGoalLabel: 'À épargner par mois',
    resultFinalSub: (y, m) => `après ${y}, avec ${m} par mois`,
    resultGoalSub: (g, y) => `pour atteindre ${g} en ${y}`,
    goalReached: 'Votre capital de départ atteint l’objectif grâce aux seuls intérêts. Aucun versement nécessaire.',
    ringLabel: 'intérêts',
    depositsLabel: 'Versé',
    interestLabel: 'Intérêts',
    chartTitle: 'Évolution par année',
    tableToggle: 'Afficher le tableau par année',
    tableYear: 'Année',
    tableDeposits: 'Versements',
    tableInterest: 'Intérêts',
    tableBalance: 'Capital',
    taxNote: 'Calcul avant impôts et prélèvements sociaux, intérêts capitalisés chaque mois. Certains livrets réglementés sont exonérés.',
    privacyNote: 'Calculé uniquement dans votre navigateur. Rien n’est enregistré ni envoyé.',
    ctaTitle: 'Suivez vos objectifs sur iPhone',
    ctaText:
      'Avec Spendler, vous fixez des objectifs d’épargne, suivez vos progrès et savez chaque mois ce qu’il vous reste. Sans connexion bancaire.',
    sections: [
      {
        h2: 'Comment utiliser le simulateur d’épargne',
        body: [
          'En mode « Capital final », indiquez votre capital de départ, votre versement mensuel, le taux et la durée. Le simulateur affiche le montant obtenu et la part qui vient des intérêts.',
          'En mode « Objectif d’épargne », c’est l’inverse : indiquez votre objectif et la durée pour savoir combien verser chaque mois. Pratique pour une épargne de précaution, un voyage ou un apport.',
        ],
      },
      {
        h2: 'Les intérêts composés',
        body: [
          'Avec les intérêts composés, vos intérêts produisent eux-mêmes des intérêts. Sur quelques années l’effet reste modeste, sur 20 ou 30 ans il devient important. Le graphique montre comment la part des intérêts grandit avec le temps.',
          'Au départ, c’est surtout la régularité qui compte. Un virement automatique juste après la paie fait plus pour votre épargne que la recherche du meilleur taux.',
        ],
      },
    ],
    faq: [
      {
        q: 'Le simulateur tient-il compte des intérêts composés ?',
        a: 'Oui. Les intérêts sont ajoutés chaque mois et produisent à leur tour des intérêts. Les versements ont lieu en fin de mois.',
      },
      {
        q: 'Les impôts sont-ils pris en compte ?',
        a: 'Non, le calcul est fait avant impôts et prélèvements sociaux. Certains livrets réglementés sont exonérés, d’autres placements sont imposés.',
      },
      {
        q: 'Combien épargner par mois ?',
        a: 'Un repère courant est 10 à 20 % de vos revenus nets. Notre article « Combien épargner par mois ? » vous aide à trouver le bon montant.',
      },
    ],
    relatedTitle: 'À lire aussi',
    related: [
      { href: '/fr/blog/combien-epargner-par-mois', label: 'Combien épargner par mois ?' },
      { href: '/fr/blog/comment-epargner', label: 'Comment épargner, même avec un petit salaire' },
      { href: '/fr/blog/defi-52-semaines', label: 'Le défi des 52 semaines' },
      { href: '/fr/tools/calcul-epargne-de-precaution', label: 'Calculer son épargne de précaution' },
    ],
  },
  ja: {
    metaTitle: '貯金シミュレーション｜毎月いくら貯めればいい？（利息込み・無料）',
    metaDescription:
      '無料の貯金シミュレーション。毎月の積立額・利率・期間から将来の貯金額を計算したり、目標額から毎月いくら貯めればいいかを逆算できます。年ごとの推移表つき。',
    h1: '貯金シミュレーション',
    intro:
      '毎月の積立で将来いくら貯まるか、目標額を達成するには毎月いくら貯めればいいかを計算します。利息を入れた積立シミュレーションにも使えます。',
    breadcrumbTools: '無料ツール',
    modeFinal: 'いくら貯まる？',
    modeFinalHint: '毎月の積立額から計算',
    modeGoal: '目標から逆算',
    modeGoalHint: '毎月いくら貯めればいい？',
    startLabel: '今の貯金額',
    monthlyLabel: '毎月の積立額',
    goalLabel: '目標金額',
    rateLabel: '年利',
    rateHint: '普通預金なら0%のままでOK。定期預金などは、利用している口座の今の金利を入れてください。',
    yearsLabel: '期間',
    yearsUnit: (n) => `${n}年`,
    resultFinalLabel: '貯まる金額',
    resultGoalLabel: '毎月の積立額',
    resultFinalSub: (y, m) => `毎月${m}を${y}続けた場合`,
    resultGoalSub: (g, y) => `${y}で${g}を貯めるには`,
    goalReached: '今の貯金と利息だけで目標に届きます。追加の積立は必要ありません。',
    ringLabel: '利息',
    depositsLabel: '積立元本',
    interestLabel: '利息',
    chartTitle: '年ごとの推移',
    tableToggle: '年ごとの表を見る',
    tableYear: '年',
    tableDeposits: '元本',
    tableInterest: '利息',
    tableBalance: '残高',
    taxNote: '税引前・月複利で計算しています。預金の利息には約20%の税金がかかります。',
    privacyNote: '計算はブラウザ内だけで行われます。入力した内容は保存・送信されません。',
    ctaTitle: '貯金目標をスマホで管理',
    ctaText:
      'Spendlerなら、貯金目標の進み具合と毎月の残りがひと目でわかります。銀行連携なしで使えるiPhoneの家計簿アプリです。',
    sections: [
      {
        h2: '貯金シミュレーションの使い方',
        body: [
          '「いくら貯まる？」では、今の貯金額・毎月の積立額・年利・期間を入れると、最終的に貯まる金額と、そのうち利息がいくらかがわかります。',
          '「目標から逆算」では、目標金額と期間を入れると、毎月いくら積み立てればいいかがわかります。生活防衛資金、車、旅行、結婚資金など、目標がはっきりしているときに便利です。',
        ],
      },
      {
        h2: '貯金を続けるコツ',
        body: [
          '毎月の金額が決まったら、給料日に自動で別口座へ移す「先取り貯金」にするのがいちばん確実です。残ったら貯めるやり方では、どうしても使ってしまいがちです。',
          '金利が低い普通預金では、貯まる金額のほとんどは自分で積み立てた元本です。だからこそ、利率よりも「毎月いくら、何年続けるか」を決めることが大切です。',
        ],
      },
    ],
    faq: [
      {
        q: '利息は複利で計算していますか？',
        a: 'はい。毎月の利息が元本に加わり、その利息にも利息がつく月複利で計算しています。積立は毎月末に行う想定です。',
      },
      {
        q: '税金は考慮されていますか？',
        a: 'いいえ、税引前の金額です。預金の利息には所得税・住民税などあわせて約20%が源泉徴収されます。',
      },
      {
        q: '毎月いくら貯金すればいいですか？',
        a: '手取りの10〜20%がよく使われる目安です。まずは無理のない金額から先取りで始め、慣れてきたら少しずつ増やしましょう。',
      },
    ],
    relatedTitle: '関連記事',
    related: [
      { href: '/ja/blog/sakidori-chokin', label: '先取り貯金のやり方' },
      { href: '/ja/blog/chokin-houhou', label: '貯金の方法10選' },
      { href: '/ja/blog/chokin-dekinai', label: '貯金できない人の7つの特徴と改善方法' },
      { href: '/ja/tools/seikatsu-bouei-shikin', label: '生活防衛資金シミュレーター' },
    ],
  },
};
