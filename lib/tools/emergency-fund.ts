import type { BlogLang } from '@/lib/blog';

/**
 * Emergency fund calculator: shared logic + copy for all 4 languages.
 * Everything runs in the browser; nothing is stored or sent anywhere.
 */

export type Situation = 'dual' | 'employee' | 'family' | 'selfEmployed';

/** Recommended months of essential expenses per situation: [min, max, default]. */
export const SITUATION_MONTHS: Record<Situation, [number, number, number]> = {
  dual: [3, 4, 3],
  employee: [3, 6, 6],
  family: [6, 9, 6],
  selfEmployed: [6, 12, 12],
};

export const SITUATIONS: Situation[] = ['employee', 'dual', 'family', 'selfEmployed'];

export type LocaleConfig = {
  locale: string;
  currency: string;
  /** Sensible starting values in local currency. */
  defaults: { expenses: number; saved: number; monthly: number };
  /** A first milestone, e.g. 1,000 € or 10万円. */
  firstStep: number;
  /** Max for the expense slider. */
  expenseMax: number;
  expenseStep: number;
};

export const LOCALE_CONFIG: Record<BlogLang, LocaleConfig> = {
  en: {
    locale: 'en-US',
    currency: 'USD',
    defaults: { expenses: 3000, saved: 2000, monthly: 300 },
    firstStep: 1000,
    expenseMax: 15000,
    expenseStep: 50,
  },
  de: {
    locale: 'de-DE',
    currency: 'EUR',
    defaults: { expenses: 1800, saved: 1000, monthly: 200 },
    firstStep: 1000,
    expenseMax: 10000,
    expenseStep: 50,
  },
  fr: {
    locale: 'fr-FR',
    currency: 'EUR',
    defaults: { expenses: 1800, saved: 1000, monthly: 200 },
    firstStep: 1000,
    expenseMax: 10000,
    expenseStep: 50,
  },
  ja: {
    locale: 'ja-JP',
    currency: 'JPY',
    defaults: { expenses: 200000, saved: 300000, monthly: 30000 },
    firstStep: 100000,
    expenseMax: 1000000,
    expenseStep: 5000,
  },
};

export type EmergencyFundResult = {
  target: number;
  min: number;
  max: number;
  remaining: number;
  progress: number; // 0..1
  monthsToGoal: number | null; // null = no monthly saving
  firstStepReached: boolean;
  monthsToFirstStep: number | null;
};

export function calculateEmergencyFund(input: {
  expenses: number;
  months: number;
  situation: Situation;
  saved: number;
  monthly: number;
  firstStep: number;
}): EmergencyFundResult {
  const expenses = Math.max(0, input.expenses || 0);
  const saved = Math.max(0, input.saved || 0);
  const monthly = Math.max(0, input.monthly || 0);
  const [minM, maxM] = SITUATION_MONTHS[input.situation];
  const target = Math.round(expenses * input.months);
  const remaining = Math.max(0, target - saved);
  const progress = target > 0 ? Math.min(1, saved / target) : 0;
  const monthsToGoal = remaining === 0 ? 0 : monthly > 0 ? Math.ceil(remaining / monthly) : null;
  const firstStepReached = saved >= input.firstStep;
  const monthsToFirstStep = firstStepReached
    ? 0
    : monthly > 0
      ? Math.ceil((input.firstStep - saved) / monthly)
      : null;
  return {
    target,
    min: Math.round(expenses * minM),
    max: Math.round(expenses * maxM),
    remaining,
    progress,
    monthsToGoal,
    firstStepReached,
    monthsToFirstStep,
  };
}

export type EmergencyFundCopy = {
  // page
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  // calculator
  expensesLabel: string;
  expensesHint: string;
  situationLabel: string;
  situations: Record<Situation, { label: string; hint: string }>;
  monthsLabel: string;
  monthsUnit: (n: number) => string;
  recommended: (min: number, max: number) => string;
  savedLabel: string;
  monthlyLabel: string;
  resultLabel: string;
  rangeLabel: (min: string, max: string) => string;
  savedOfTarget: string;
  remainingLabel: string;
  reachLabel: string;
  whenLabel: string;
  reached: string;
  noMonthly: string;
  inMonths: (n: number, date: string) => string;
  firstStepTitle: (amount: string) => string;
  firstStepIn: (n: number) => string;
  firstStepDone: string;
  privacyNote: string;
  // app CTA
  ctaTitle: string;
  ctaText: string;
  // content
  sections: { h2: string; body: string[] }[];
  faq: { q: string; a: string }[];
  relatedTitle: string;
  related: { href: string; label: string }[];
  breadcrumbTools: string;
};

export const EMERGENCY_FUND_COPY: Record<BlogLang, EmergencyFundCopy> = {
  en: {
    slug: 'emergency-fund-calculator',
    metaTitle: 'Emergency Fund Calculator: How Much Do You Need?',
    metaDescription:
      'Free emergency fund calculator: enter your monthly expenses and situation to see how much to save (3–12 months), how far along you are and when you’ll reach it.',
    h1: 'Emergency fund calculator',
    intro:
      'Find out how big your emergency fund should be, based on your real monthly expenses and how secure your income is. Then see how long it takes to get there.',
    expensesLabel: 'Essential monthly expenses',
    expensesHint: 'Rent, bills, food, transport, insurance, debt payments. Not your salary.',
    situationLabel: 'Your situation',
    situations: {
      employee: { label: 'Employed, one income', hint: '3–6 months' },
      dual: { label: 'Two incomes', hint: '3–4 months' },
      family: { label: 'Sole earner / kids', hint: '6–9 months' },
      selfEmployed: { label: 'Self-employed', hint: '6–12 months' },
    },
    monthsLabel: 'Months to cover',
    monthsUnit: (n) => `${n} ${n === 1 ? 'month' : 'months'}`,
    recommended: (min, max) => `Recommended for you: ${min}–${max} months`,
    savedLabel: 'Already saved',
    monthlyLabel: 'You can save per month',
    resultLabel: 'Your emergency fund target',
    rangeLabel: (min, max) => `Recommended range: ${min} – ${max}`,
    savedOfTarget: 'saved',
    remainingLabel: 'Still to save',
    reachLabel: 'Goal reached',
    whenLabel: 'You’ll get there',
    reached: 'You’ve reached your target. Nice work.',
    noMonthly: 'Add a monthly amount to see when you’ll get there.',
    inMonths: (n, date) => `in ${n} ${n === 1 ? 'month' : 'months'} · ${date}`,
    firstStepTitle: (a) => `First milestone: ${a}`,
    firstStepIn: (n) => `Reached in ${n} ${n === 1 ? 'month' : 'months'}. Covers most small emergencies.`,
    firstStepDone: 'Done. You already have a starter cushion.',
    privacyNote: 'Calculated in your browser. Nothing you enter is saved or sent anywhere.',
    ctaTitle: 'Know your real monthly expenses',
    ctaText:
      'Your target is only as good as your expense number. Spendler tracks every expense in seconds and lets you set an emergency fund goal with a progress bar.',
    sections: [
      {
        h2: 'How much should your emergency fund be?',
        body: [
          'The common rule is three to six months of essential expenses. Use what you spend, not what you earn: if you take home $4,000 but spend $3,000, plan with $3,000.',
          'Aim for the lower end if your job is stable and there are two incomes in your home. Aim higher, six to twelve months, if you’re self-employed, your income varies, or you’re the only earner for your family.',
        ],
      },
      {
        h2: 'How the calculator works',
        body: [
          'Target = monthly essential expenses × months to cover. Progress is what you’ve already saved compared with that target. The time to reach your goal is the remaining amount divided by what you can save each month.',
          'If the full target feels far away, start with a first milestone of $1,000. It covers most car repairs, vet bills and broken appliances, and it keeps you out of credit card debt while you build the rest.',
        ],
      },
      {
        h2: 'Where to keep your emergency fund',
        body: [
          'Keep it safe and easy to reach: a high-yield savings account separate from your checking account works well. Avoid stocks for this money, since they can be down exactly when you need the cash.',
        ],
      },
    ],
    faq: [
      {
        q: 'What counts as an emergency?',
        a: 'Job loss, urgent medical or dental bills, essential car or home repairs, and urgent travel for family reasons. Holidays, gifts and planned purchases are not emergencies: save for those separately in sinking funds.',
      },
      {
        q: 'Should I pay off debt or build an emergency fund first?',
        a: 'Most people do both in order: build a small starter fund of about $1,000 first, then pay down high-interest debt, then grow the fund to three to six months.',
      },
      {
        q: 'Is 6 months of expenses too much?',
        a: 'Not if your income is irregular or you support a family. Beyond about 6–12 months, extra cash usually works harder in long-term savings or investments.',
      },
    ],
    relatedTitle: 'Read more',
    related: [
      { href: '/blog/how-much-emergency-fund', label: 'How much should you have in an emergency fund?' },
      { href: '/blog/sinking-funds', label: 'Sinking funds: save for expenses you know are coming' },
      { href: '/blog/how-much-should-i-save-each-month', label: 'How much should I save each month?' },
    ],
    breadcrumbTools: 'Free tools',
  },

  de: {
    slug: 'notgroschen-rechner',
    metaTitle: 'Notgroschen-Rechner: Wie viel Notgroschen brauchst du?',
    metaDescription:
      'Kostenloser Notgroschen-Rechner: Monatsausgaben und Situation eingeben und sehen, wie hoch dein Notgroschen sein sollte (3–12 Monate) und wann du ihn erreichst.',
    h1: 'Notgroschen-Rechner',
    intro:
      'Berechne, wie hoch dein Notgroschen sein sollte, basierend auf deinen echten Monatsausgaben und deiner Lebenssituation. Und sieh, wie lange du bis zum Ziel brauchst.',
    expensesLabel: 'Notwendige Ausgaben pro Monat',
    expensesHint: 'Miete, Nebenkosten, Lebensmittel, Mobilität, Versicherungen, Kredite. Nicht dein Gehalt.',
    situationLabel: 'Deine Situation',
    situations: {
      employee: { label: 'Angestellt, ein Einkommen', hint: '3–6 Monate' },
      dual: { label: 'Zwei Einkommen', hint: '3–4 Monate' },
      family: { label: 'Alleinverdiener / Kinder', hint: '6–9 Monate' },
      selfEmployed: { label: 'Selbstständig', hint: '6–12 Monate' },
    },
    monthsLabel: 'Abgedeckte Monate',
    monthsUnit: (n) => `${n} ${n === 1 ? 'Monat' : 'Monate'}`,
    recommended: (min, max) => `Empfohlen für dich: ${min}–${max} Monate`,
    savedLabel: 'Bereits gespart',
    monthlyLabel: 'Monatliche Sparrate',
    resultLabel: 'Dein Notgroschen-Ziel',
    rangeLabel: (min, max) => `Empfohlene Spanne: ${min} – ${max}`,
    savedOfTarget: 'gespart',
    remainingLabel: 'Noch zu sparen',
    reachLabel: 'Ziel erreicht',
    whenLabel: 'Ziel erreicht',
    reached: 'Du hast dein Ziel erreicht. Stark!',
    noMonthly: 'Gib eine monatliche Sparrate ein, um zu sehen, wann du dein Ziel erreichst.',
    inMonths: (n, date) => `in ${n} ${n === 1 ? 'Monat' : 'Monaten'} · ${date}`,
    firstStepTitle: (a) => `Erstes Zwischenziel: ${a}`,
    firstStepIn: (n) => `Erreicht in ${n} ${n === 1 ? 'Monat' : 'Monaten'}. Deckt die meisten kleinen Notfälle ab.`,
    firstStepDone: 'Geschafft. Du hast schon einen ersten Puffer.',
    privacyNote: 'Wird nur in deinem Browser berechnet. Deine Eingaben werden nicht gespeichert oder übertragen.',
    ctaTitle: 'Kenne deine echten Monatsausgaben',
    ctaText:
      'Dein Ziel ist nur so gut wie deine Ausgabenzahl. Mit Spendler erfasst du jede Ausgabe in Sekunden und legst ein Sparziel „Notgroschen“ mit Fortschrittsbalken an.',
    sections: [
      {
        h2: 'Wie hoch sollte der Notgroschen sein?',
        body: [
          'Die gängige Faustregel lautet drei bis sechs Monatsausgaben. Gemeint sind deine Ausgaben, nicht dein Nettogehalt: Wer 2.500 € netto verdient, aber 1.800 € ausgibt, rechnet mit 1.800 €.',
          'Eher drei Monate reichen, wenn dein Job sicher ist und es zwei Einkommen gibt. Eher sechs bis zwölf Monate, wenn du selbstständig bist, dein Einkommen schwankt oder du Alleinverdiener bist.',
        ],
      },
      {
        h2: 'So rechnet der Notgroschen-Rechner',
        body: [
          'Ziel = notwendige Monatsausgaben × abgedeckte Monate. Der Fortschritt zeigt, wie viel du davon schon gespart hast. Die Dauer bis zum Ziel ist der fehlende Betrag geteilt durch deine monatliche Sparrate.',
          'Wenn das volle Ziel weit weg wirkt, starte mit einem Zwischenziel von 1.000 €. Das deckt viele typische Notfälle ab, etwa eine Autoreparatur oder eine kaputte Waschmaschine, und schützt dich vor dem Dispo.',
        ],
      },
      {
        h2: 'Wo du den Notgroschen anlegen solltest',
        body: [
          'Sicher und schnell verfügbar: Ein Tagesgeldkonto, getrennt vom Girokonto, ist die klassische Wahl. Aktien und ETFs sind für den Notgroschen ungeeignet, weil sie genau dann im Minus sein können, wenn du das Geld brauchst.',
        ],
      },
    ],
    faq: [
      {
        q: 'Was ist ein Notfall – und was nicht?',
        a: 'Notfälle sind Jobverlust, dringende Reparaturen an Auto oder Wohnung, kaputte Haushaltsgeräte oder medizinische Kosten. Urlaub, Geschenke oder ein neues Handy sind planbar und gehören in eigene Sparziele.',
      },
      {
        q: 'Erst Schulden tilgen oder erst den Notgroschen aufbauen?',
        a: 'Meist beides nacheinander: zuerst ein kleiner Puffer von etwa 1.000 €, dann teure Schulden wie den Dispo tilgen, danach den Notgroschen auf drei bis sechs Monatsausgaben aufbauen.',
      },
      {
        q: 'Zählt das Girokonto zum Notgroschen?',
        a: 'Besser nicht. Geld auf dem Girokonto wird schnell für den Alltag ausgegeben. Ein getrenntes Tagesgeldkonto macht klar, welches Geld nur für Notfälle da ist.',
      },
    ],
    relatedTitle: 'Mehr dazu',
    related: [
      { href: '/de/blog/notgroschen', label: 'Notgroschen: Wie viel brauchst du?' },
      { href: '/de/blog/wie-viel-sparen-im-monat', label: 'Wie viel sollte ich im Monat sparen?' },
      { href: '/de/blog/sparziele-erreichen', label: 'Sparziele erreichen' },
    ],
    breadcrumbTools: 'Kostenlose Rechner',
  },

  fr: {
    slug: 'calcul-epargne-de-precaution',
    metaTitle: 'Calcul de l’épargne de précaution : quel montant viser ?',
    metaDescription:
      'Calculateur gratuit d’épargne de précaution : indiquez vos dépenses mensuelles et votre situation pour savoir combien mettre de côté (3 à 12 mois) et quand vous y arriverez.',
    h1: 'Calculateur d’épargne de précaution',
    intro:
      'Calculez le montant de votre épargne de précaution à partir de vos vraies dépenses mensuelles et de la stabilité de vos revenus, puis voyez combien de temps il vous faut pour l’atteindre.',
    expensesLabel: 'Dépenses essentielles par mois',
    expensesHint: 'Loyer, charges, courses, transport, assurances, crédits. Pas votre salaire.',
    situationLabel: 'Votre situation',
    situations: {
      employee: { label: 'Salarié, un revenu', hint: '3 à 6 mois' },
      dual: { label: 'Deux revenus', hint: '3 à 4 mois' },
      family: { label: 'Seul revenu / enfants', hint: '6 à 9 mois' },
      selfEmployed: { label: 'Indépendant', hint: '6 à 12 mois' },
    },
    monthsLabel: 'Mois à couvrir',
    monthsUnit: (n) => `${n} mois`,
    recommended: (min, max) => `Recommandé pour vous : ${min} à ${max} mois`,
    savedLabel: 'Déjà épargné',
    monthlyLabel: 'Épargne possible par mois',
    resultLabel: 'Votre objectif d’épargne de précaution',
    rangeLabel: (min, max) => `Fourchette recommandée : ${min} – ${max}`,
    savedOfTarget: 'épargné',
    remainingLabel: 'Reste à épargner',
    reachLabel: 'Objectif atteint',
    whenLabel: 'Objectif atteint',
    reached: 'Vous avez atteint votre objectif. Bravo !',
    noMonthly: 'Indiquez un montant mensuel pour voir quand vous atteindrez votre objectif.',
    inMonths: (n, date) => `dans ${n} mois · ${date}`,
    firstStepTitle: (a) => `Premier palier : ${a}`,
    firstStepIn: (n) => `Atteint dans ${n} mois. De quoi couvrir la plupart des petits imprévus.`,
    firstStepDone: 'C’est fait : vous avez déjà un premier coussin.',
    privacyNote: 'Calcul effectué dans votre navigateur. Rien de ce que vous saisissez n’est enregistré ni envoyé.',
    ctaTitle: 'Connaissez vos vraies dépenses',
    ctaText:
      'Votre objectif n’est juste que si vos dépenses le sont. Spendler note chaque dépense en quelques secondes et vous permet de suivre un objectif d’épargne de précaution.',
    sections: [
      {
        h2: 'Quel montant pour l’épargne de précaution ?',
        body: [
          'La règle courante : trois à six mois de dépenses essentielles. On part de ce que vous dépensez, pas de ce que vous gagnez : avec 2 500 € de salaire et 1 800 € de dépenses, on calcule sur 1 800 €.',
          'Visez le bas de la fourchette si votre emploi est stable et qu’il y a deux revenus dans le foyer. Visez six à douze mois si vous êtes indépendant, si vos revenus varient ou si vous êtes le seul revenu de la famille.',
        ],
      },
      {
        h2: 'Comment fonctionne le calculateur',
        body: [
          'Objectif = dépenses essentielles mensuelles × nombre de mois à couvrir. La progression compare ce que vous avez déjà épargné à cet objectif. La durée correspond au reste à épargner divisé par votre épargne mensuelle.',
          'Si l’objectif complet paraît loin, commencez par un premier palier de 1 000 €. Il couvre la plupart des petits imprévus et vous évite le découvert pendant que vous construisez le reste.',
        ],
      },
      {
        h2: 'Où placer son épargne de précaution',
        body: [
          'Sur un support sûr et disponible à tout moment, comme un livret d’épargne séparé de votre compte courant. Évitez les placements en bourse pour cet argent : ils peuvent être en baisse au moment précis où vous en avez besoin.',
        ],
      },
    ],
    faq: [
      {
        q: 'Qu’est-ce qu’une vraie urgence ?',
        a: 'Une perte d’emploi, une réparation indispensable de la voiture ou du logement, un appareil essentiel en panne, des frais de santé. Les vacances, les cadeaux ou un nouveau téléphone sont prévisibles : épargnez pour eux à part.',
      },
      {
        q: 'Rembourser ses dettes ou constituer son épargne d’abord ?',
        a: 'Souvent les deux, dans l’ordre : un petit coussin d’environ 1 000 € d’abord, puis le remboursement des crédits coûteux, puis l’épargne de précaution complète de trois à six mois.',
      },
      {
        q: 'Le compte courant compte-t-il dans l’épargne de précaution ?',
        a: 'Mieux vaut l’éviter : l’argent du compte courant se dépense vite. Un livret séparé montre clairement quel argent est réservé aux urgences.',
      },
    ],
    relatedTitle: 'À lire aussi',
    related: [
      { href: '/fr/blog/epargne-de-precaution', label: 'Épargne de précaution : combien et où la placer ?' },
      { href: '/fr/blog/combien-epargner-par-mois', label: 'Combien épargner par mois ?' },
      { href: '/fr/blog/comment-epargner', label: 'Comment épargner' },
    ],
    breadcrumbTools: 'Outils gratuits',
  },

  ja: {
    slug: 'seikatsu-bouei-shikin',
    metaTitle: '生活防衛資金シミュレーター｜いくら必要か自動計算',
    metaDescription:
      '生活防衛資金はいくら必要？毎月の生活費と働き方を入力するだけで、目安額（生活費の3〜12か月分）と今の達成率、貯まる時期がわかる無料シミュレーターです。',
    h1: '生活防衛資金シミュレーター',
    intro:
      '毎月の生活費と働き方から、あなたに必要な生活防衛資金の目安を計算します。今の貯金でどこまで来ているか、あと何か月で貯まるかもすぐにわかります。',
    expensesLabel: '1か月の生活費（必要な支出）',
    expensesHint: '家賃、光熱費、食費、通信費、保険、ローンなど。手取り収入ではなく支出で考えます。',
    situationLabel: '働き方・家族構成',
    situations: {
      employee: { label: '会社員・公務員（単身）', hint: '3〜6か月分' },
      dual: { label: '共働き', hint: '3〜4か月分' },
      family: { label: '片働き・子どもあり', hint: '6〜9か月分' },
      selfEmployed: { label: '自営業・フリーランス', hint: '6〜12か月分' },
    },
    monthsLabel: '何か月分を備えるか',
    monthsUnit: (n) => `${n}か月分`,
    recommended: (min, max) => `あなたの目安：${min}〜${max}か月分`,
    savedLabel: '今の貯金額',
    monthlyLabel: '毎月貯められる金額',
    resultLabel: 'あなたの生活防衛資金の目安',
    rangeLabel: (min, max) => `目安の範囲：${min} 〜 ${max}`,
    savedOfTarget: '達成',
    remainingLabel: 'あと必要な金額',
    reachLabel: '達成済み',
    whenLabel: '達成まで',
    reached: '目標額に到達しています。しっかり備えられています。',
    noMonthly: '毎月の積立額を入れると、達成時期がわかります。',
    inMonths: (n, date) => `あと${n}か月 · ${date}`,
    firstStepTitle: (a) => `最初の目標：${a}`,
    firstStepIn: (n) => `${n}か月で到達。急な出費の多くに対応できます。`,
    firstStepDone: '達成済み。最初のクッションはできています。',
    privacyNote: '計算はブラウザ内だけで行われます。入力した内容は保存・送信されません。',
    ctaTitle: '本当の生活費を知ることから',
    ctaText:
      '目安額の精度は、生活費の数字しだい。Spendlerなら支出を数秒で記録でき、「生活防衛資金」の貯金目標を進捗バー付きで管理できます。',
    sections: [
      {
        h2: '生活防衛資金はいくら必要？',
        body: [
          '一般的な目安は「生活費の3〜6か月分」です。基準にするのは手取り収入ではなく、毎月の支出です。手取り25万円でも生活費が20万円なら、20万円で計算します。',
          '会社員で収入が安定している人や共働きの家庭は少なめでも大丈夫です。自営業・フリーランスの人や、片働きで家族を支えている人は6か月〜1年分を目安にすると安心です。',
        ],
      },
      {
        h2: 'シミュレーターの計算方法',
        body: [
          '目安額 ＝ 1か月の生活費 × 備える月数。達成率は今の貯金額を目安額と比べたもの、達成までの期間は「あと必要な金額 ÷ 毎月の積立額」で計算しています。',
          '目安額が大きく感じるなら、まずは10万円を最初の目標にしましょう。家電の故障や急な医療費など、よくある出費の多くに対応できます。',
        ],
      },
      {
        h2: '生活防衛資金はどこに置く？',
        body: [
          'すぐに引き出せて元本割れしない普通預金や定期預金が基本です。普段使う口座とは分けておくと、うっかり使ってしまうのを防げます。値下がりする可能性がある株式や投資信託は、生活防衛資金には向いていません。',
        ],
      },
    ],
    faq: [
      {
        q: '生活防衛資金と貯金の違いは？',
        a: '生活防衛資金は、失業や病気、急な修理など「予想できない出費」のためだけのお金です。旅行や家電の買い替えなど予定している出費は、別の貯金で準備します。',
      },
      {
        q: '新NISAより先に生活防衛資金を貯めるべき？',
        a: '一般的には、まず生活防衛資金を確保してから投資を始めるのが安心です。投資したお金を急な出費で取り崩さずに済むからです。',
      },
      {
        q: 'どれくらいの期間で貯めればいい？',
        a: '無理のないペースで続けることが大切です。給料日に先取りで積み立てると、1〜2年で目安額に届く人も多くいます。まずは10万円を目指しましょう。',
      },
    ],
    relatedTitle: '関連記事',
    related: [
      { href: '/ja/blog/sakidori-chokin', label: '先取り貯金のやり方' },
      { href: '/ja/blog/chokin-dekinai', label: '貯金できない人の7つの特徴と改善方法' },
      { href: '/ja/blog/chokin-houhou', label: '貯金の方法10選' },
    ],
    breadcrumbTools: '無料ツール',
  },
};

export const TOOL_PATH: Record<BlogLang, string> = {
  en: `/tools/${EMERGENCY_FUND_COPY.en.slug}`,
  de: `/de/tools/${EMERGENCY_FUND_COPY.de.slug}`,
  fr: `/fr/tools/${EMERGENCY_FUND_COPY.fr.slug}`,
  ja: `/ja/tools/${EMERGENCY_FUND_COPY.ja.slug}`,
};
