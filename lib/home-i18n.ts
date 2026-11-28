// Homepage text in every supported language.
// To add a language: copy HOME_EN, translate it, add it to HOME_DICTS,
// and create app/<lang>/page.tsx (see app/de/page.tsx).

export type HomeLang = 'en' | 'de' | 'ja' | 'fr';

export type HomeDict = {
  htmlLang: string;
  nav: { features: string; reports: string; blog: string; getApp: string };
  badgeAlt: string;
  hero: {
    pill: string;
    titleA: string;
    titleB: string;
    sub: string;
    checks: [string, string, string];
  };
  card: {
    aiCategorized: string;
    tx: { name: string; tag: string }[];
    thisMonth: string;
    amount: string;
    ofBudget: string;
  };
  stats: [string, string][];
  features: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { label: string; title: string; desc: string; alt: string }[];
  };
  monthly: {
    eyebrow: string;
    title: string;
    text: string;
    imageAlt: string;
    items: { title: string; desc: string }[];
  };
  cta: { eyebrow: string; title: string; text: string; note: string };
  footer: {
    tagline: string;
    privacy: string;
    terms: string;
    blog: string;
    contact: string;
    rights: string;
  };
  links: { privacy: string; support: string; blog: string; terms: string };
};

export const HOME_EN: HomeDict = {
  htmlLang: 'en',
  nav: { features: 'Features', reports: 'Reports', blog: 'Blog', getApp: 'Get the App' },
  badgeAlt: 'Download on the App Store',
  hero: {
    pill: 'AI-Powered Personal Finance',
    titleA: 'Track every penny.',
    titleB: 'AI handles the rest.',
    sub: 'Add a transaction, Spendler categorizes it instantly. Set budgets, track goals, monitor subscriptions — all in one clean app.',
    checks: ['No bank linking', 'Works offline', '40+ categories'],
  },
  card: {
    aiCategorized: 'AI Categorized',
    tx: [
      { name: 'Rice', tag: 'Groceries' },
      { name: 'Netflix', tag: 'Streaming' },
      { name: 'Petrol', tag: 'Fuel' },
    ],
    thisMonth: 'This month',
    amount: '$1,289',
    ofBudget: '27% of budget',
  },
  stats: [
    ['40+', 'Smart categories'],
    ['25+', 'Currencies'],
    ['100%', 'Offline capable'],
    ['< 1s', 'AI categorization'],
  ],
  features: {
    eyebrow: '✦ Everything you need',
    title: 'One app, your entire financial life',
    sub: 'From daily transactions to long-term goals — explore every feature Spendler has to offer.',
    items: [
      {
        label: 'Dashboard',
        title: 'Everything at a glance',
        desc: "Open the app and instantly see your total balance, how much you've spent this month vs your budget, and your most recent transactions — all on one screen.",
        alt: 'Spendler home dashboard showing balance and transactions',
      },
      {
        label: 'Reports',
        title: 'See where your money really goes',
        desc: 'A beautiful donut chart breaks down your spending by category every month. Tap any slice to drill into the numbers. Navigate month by month to spot trends.',
        alt: 'Spendler monthly spending report with donut chart',
      },
      {
        label: 'Budget & Goals',
        title: 'Plan spending. Save for goals.',
        desc: "Set per-category budgets so you always know when you're close to your limit. Add savings goals for big purchases and track your progress every month.",
        alt: 'Spendler budget tracking and savings goals',
      },
      {
        label: '40+ Categories',
        title: '40+ categories built in',
        desc: 'Food & Drink, Transport, Shopping, Health, Entertainment and more — organized into groups that match how you actually spend. Fully customizable too.',
        alt: 'Spendler 40+ spending categories',
      },
      {
        label: 'Subscriptions',
        title: 'Know your monthly commitments',
        desc: 'Every recurring payment in one place. See the total monthly cost of all your subscriptions, when each renews next, and which category it belongs to.',
        alt: 'Spendler subscription tracker showing recurring payments',
      },
      {
        label: 'Smart Rules',
        title: 'Automate what you repeat',
        desc: 'Create keyword rules once — "healthy food" → Gym & Fitness, "outside food" → Restaurants. Every matching transaction is instantly categorized, no AI needed.',
        alt: 'Spendler smart rules for auto-categorization',
      },
    ],
  },
  monthly: {
    eyebrow: '📅 Monthly View',
    title: 'Every transaction, perfectly organized',
    text: 'Browse your full transaction history by month. Search anything, filter by category, and see your top spending categories at a glance.',
    imageAlt: 'Monthly transactions view',
    items: [
      { title: 'Instant search', desc: 'Find any transaction by name in milliseconds' },
      { title: 'Top categories', desc: 'See which categories consumed most of your budget' },
      { title: 'Income & expenses', desc: 'Track both sides to see your true net cashflow' },
    ],
  },
  cta: {
    eyebrow: 'Get started in minutes',
    title: 'Take control of your money',
    text: 'Track expenses, set budgets, and hit your financial goals. Works offline, no bank linking needed, and genuinely easy to use.',
    note: 'Works offline · No bank linking · 25+ currencies',
  },
  footer: {
    tagline: 'Personal finance, crystal clear.',
    privacy: 'Privacy',
    terms: 'Terms',
    blog: 'Blog',
    contact: 'Contact',
    rights: 'All rights reserved.',
  },
  links: { privacy: '/privacy', support: '/support', blog: '/blog', terms: '/terms' },
};

export const HOME_DE: HomeDict = {
  htmlLang: 'de',
  nav: { features: 'Funktionen', reports: 'Auswertungen', blog: 'Blog', getApp: 'App laden' },
  badgeAlt: 'Im App Store laden',
  hero: {
    pill: 'Haushaltsbuch mit KI',
    titleA: 'Jeden Cent im Blick.',
    titleB: 'Die KI erledigt den Rest.',
    sub: 'Ausgabe eintragen – Spendler ordnet sie sofort der richtigen Kategorie zu. Budgets setzen, Sparziele verfolgen, Abos im Blick behalten – alles in einer übersichtlichen App.',
    checks: ['Ohne Bankverbindung', 'Funktioniert offline', '40+ Kategorien'],
  },
  card: {
    aiCategorized: 'Von der KI zugeordnet',
    tx: [
      { name: 'Reis', tag: 'Lebensmittel' },
      { name: 'Netflix', tag: 'Streaming' },
      { name: 'Benzin', tag: 'Tanken' },
    ],
    thisMonth: 'Dieser Monat',
    amount: '1.289 €',
    ofBudget: '27 % des Budgets',
  },
  stats: [
    ['40+', 'Kategorien'],
    ['25+', 'Währungen'],
    ['100 %', 'offline nutzbar'],
    ['< 1 s', 'KI-Kategorisierung'],
  ],
  features: {
    eyebrow: '✦ Alles, was du brauchst',
    title: 'Eine App für deine gesamten Finanzen',
    sub: 'Von täglichen Ausgaben bis zu langfristigen Sparzielen – entdecke alle Funktionen von Spendler.',
    items: [
      {
        label: 'Übersicht',
        title: 'Alles auf einen Blick',
        desc: 'Öffne die App und sieh sofort deinen Kontostand, wie viel du diesen Monat im Vergleich zu deinem Budget ausgegeben hast, und deine letzten Buchungen – alles auf einem Bildschirm.',
        alt: 'Spendler Startbildschirm mit Kontostand und Buchungen',
      },
      {
        label: 'Auswertungen',
        title: 'Sieh, wohin dein Geld wirklich geht',
        desc: 'Ein übersichtliches Ringdiagramm zeigt deine Ausgaben pro Kategorie für jeden Monat. Tippe auf ein Segment, um die Details zu sehen, und vergleiche Monat für Monat.',
        alt: 'Spendler Monatsauswertung mit Ringdiagramm',
      },
      {
        label: 'Budgets & Ziele',
        title: 'Ausgaben planen. Für Ziele sparen.',
        desc: 'Lege Budgets pro Kategorie fest, damit du immer weißt, wann du dich deinem Limit näherst. Erstelle Sparziele für größere Anschaffungen und verfolge jeden Monat deinen Fortschritt.',
        alt: 'Spendler Budgets und Sparziele',
      },
      {
        label: '40+ Kategorien',
        title: '40+ Kategorien bereits eingebaut',
        desc: 'Essen & Trinken, Mobilität, Shopping, Gesundheit, Freizeit und mehr – so gruppiert, wie du tatsächlich Geld ausgibst. Und vollständig anpassbar.',
        alt: 'Spendler mit über 40 Ausgabenkategorien',
      },
      {
        label: 'Abos',
        title: 'Deine monatlichen Fixkosten im Griff',
        desc: 'Alle wiederkehrenden Zahlungen an einem Ort: Gesamtkosten pro Monat, nächstes Verlängerungsdatum und Kategorie jedes Abos.',
        alt: 'Spendler Übersicht der wiederkehrenden Zahlungen',
      },
      {
        label: 'Smarte Regeln',
        title: 'Automatisiere, was sich wiederholt',
        desc: 'Lege einmal Stichwort-Regeln an – zum Beispiel „Supermarkt“ → Lebensmittel. Jede passende Ausgabe wird sofort der richtigen Kategorie zugeordnet.',
        alt: 'Spendler Regeln für die automatische Kategorisierung',
      },
    ],
  },
  monthly: {
    eyebrow: '📅 Monatsansicht',
    title: 'Jede Ausgabe, perfekt sortiert',
    text: 'Durchsuche alle Buchungen Monat für Monat, filtere nach Kategorie und sieh auf einen Blick, wofür du am meisten ausgibst.',
    imageAlt: 'Monatsansicht der Buchungen',
    items: [
      { title: 'Schnelle Suche', desc: 'Finde jede Buchung in Sekundenbruchteilen' },
      { title: 'Top-Kategorien', desc: 'Sieh, welche Kategorien den Großteil deines Budgets ausmachen' },
      { title: 'Einnahmen & Ausgaben', desc: 'Behalte beide Seiten im Blick und kenne deinen echten Überschuss' },
    ],
  },
  cta: {
    eyebrow: 'In wenigen Minuten startklar',
    title: 'Übernimm die Kontrolle über dein Geld',
    text: 'Ausgaben erfassen, Budgets setzen und Sparziele erreichen. Funktioniert offline, ohne Bankverbindung, und ist wirklich einfach zu bedienen.',
    note: 'Offline nutzbar · Ohne Bankverbindung · 25+ Währungen',
  },
  footer: {
    tagline: 'Persönliche Finanzen, glasklar.',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    blog: 'Blog',
    contact: 'Kontakt',
    rights: 'Alle Rechte vorbehalten.',
  },
  links: { privacy: '/de/privacy', support: '/de/support', blog: '/de/blog', terms: '/terms' },
};

export const HOME_JA: HomeDict = {
  htmlLang: 'ja',
  nav: { features: '機能', reports: 'レポート', blog: 'ブログ', getApp: 'アプリを入手' },
  badgeAlt: 'App Storeからダウンロード',
  hero: {
    pill: 'AI搭載の家計簿アプリ',
    titleA: '1円まで、しっかり記録。',
    titleB: '分類はAIにおまかせ。',
    sub: '支出を入力するだけで、Spendlerが瞬時にカテゴリを分類。予算の設定、貯金目標の管理、サブスクの確認まで、すべてひとつのシンプルなアプリで。',
    checks: ['銀行連携なし', 'オフライン対応', '40以上のカテゴリ'],
  },
  card: {
    aiCategorized: 'AIで自動分類',
    tx: [
      { name: 'お米', tag: '食料品' },
      { name: 'Netflix', tag: '動画配信' },
      { name: 'ガソリン', tag: '燃料費' },
    ],
    thisMonth: '今月',
    amount: '¥128,900',
    ofBudget: '予算の27%',
  },
  stats: [
    ['40+', 'カテゴリ'],
    ['25+', '対応通貨'],
    ['100%', 'オフライン対応'],
    ['1秒未満', 'AIで分類'],
  ],
  features: {
    eyebrow: '✦ 必要な機能がすべて',
    title: 'お金のことは、このアプリひとつで',
    sub: '毎日の支出から長期の貯金目標まで。Spendlerの機能をご紹介します。',
    items: [
      {
        label: 'ホーム',
        title: 'すべてがひと目でわかる',
        desc: 'アプリを開くと、残高、今月の予算に対する支出、最近の取引をひとつの画面で確認できます。',
        alt: '残高と取引が表示されたSpendlerのホーム画面',
      },
      {
        label: 'レポート',
        title: 'お金の行き先が見える',
        desc: 'カテゴリ別の支出を毎月ドーナツグラフで表示。グラフをタップすると詳細を確認でき、月ごとの変化もチェックできます。',
        alt: 'ドーナツグラフで表示されたSpendlerの月別レポート',
      },
      {
        label: '予算と目標',
        title: '支出を計画して、目標に向けて貯める',
        desc: 'カテゴリごとに予算を設定すれば、使いすぎる前に気づけます。大きな買い物のための貯金目標を作って、毎月の進み具合を確認できます。',
        alt: 'Spendlerの予算と貯金目標の画面',
      },
      {
        label: '40以上のカテゴリ',
        title: '40以上のカテゴリを最初から用意',
        desc: '食費、交通費、買い物、健康、娯楽など、実際のお金の使い方に合わせてグループ分け。自由にカスタマイズもできます。',
        alt: 'Spendlerの40以上の支出カテゴリ',
      },
      {
        label: 'サブスク',
        title: '毎月の固定費を把握',
        desc: '定期的な支払いをすべてひとつの場所に。サブスクの月額合計、次回の更新日、カテゴリをまとめて確認できます。',
        alt: 'Spendlerの定期的な支払いの一覧',
      },
      {
        label: 'スマートルール',
        title: 'くり返しは自動化',
        desc: '「スーパー」→食料品のように、キーワードのルールを一度作るだけ。当てはまる支出はすぐに自動で分類されます。',
        alt: 'Spendlerの自動分類ルール',
      },
    ],
  },
  monthly: {
    eyebrow: '📅 月別ビュー',
    title: '取引をすっきり整理',
    text: '取引の履歴を月ごとに確認。キーワードで検索したり、カテゴリで絞り込んだり、支出の多いカテゴリをひと目で確認できます。',
    imageAlt: '月別の取引一覧',
    items: [
      { title: 'すばやい検索', desc: '名前ですぐに取引を見つけられます' },
      { title: '支出の多いカテゴリ', desc: '予算を多く使っているカテゴリがわかります' },
      { title: '収入と支出', desc: '両方を記録して、本当の収支を把握できます' },
    ],
  },
  cta: {
    eyebrow: '数分ではじめられます',
    title: 'お金の主導権を、自分の手に',
    text: '支出を記録して、予算を立てて、貯金目標を達成。オフラインでも使えて、銀行連携も不要。本当にかんたんです。',
    note: 'オフライン対応 · 銀行連携なし · 25以上の通貨に対応',
  },
  footer: {
    tagline: 'お金の流れを、すっきりクリアに。',
    privacy: 'プライバシー',
    terms: '利用規約',
    blog: 'ブログ',
    contact: 'お問い合わせ',
    rights: 'All rights reserved.',
  },
  links: { privacy: '/ja/privacy', support: '/ja/support', blog: '/ja/blog', terms: '/terms' },
};

export const HOME_FR: HomeDict = {
  htmlLang: 'fr',
  nav: { features: 'Fonctionnalités', reports: 'Rapports', blog: 'Blog', getApp: 'Télécharger' },
  badgeAlt: 'Télécharger dans l’App Store',
  hero: {
    pill: 'Gestion de budget avec IA',
    titleA: 'Suivez chaque centime.',
    titleB: 'L’IA s’occupe du reste.',
    sub: 'Ajoutez une dépense, Spendler la classe instantanément. Fixez des budgets, suivez vos objectifs d’épargne et vos abonnements, le tout dans une seule application claire.',
    checks: ['Sans connexion bancaire', 'Fonctionne hors ligne', '40+ catégories'],
  },
  card: {
    aiCategorized: 'Classé par l’IA',
    tx: [
      { name: 'Riz', tag: 'Courses' },
      { name: 'Netflix', tag: 'Streaming' },
      { name: 'Essence', tag: 'Carburant' },
    ],
    thisMonth: 'Ce mois-ci',
    amount: '1 289 €',
    ofBudget: '27 % du budget',
  },
  stats: [
    ['40+', 'Catégories'],
    ['25+', 'Devises'],
    ['100 %', 'Hors ligne'],
    ['< 1 s', 'Classement par IA'],
  ],
  features: {
    eyebrow: '✦ Tout ce qu’il vous faut',
    title: 'Une seule application pour toutes vos finances',
    sub: 'Des dépenses du quotidien aux objectifs à long terme : découvrez toutes les fonctionnalités de Spendler.',
    items: [
      {
        label: 'Accueil',
        title: 'Tout en un coup d’œil',
        desc: 'Ouvrez l’application et voyez immédiatement votre solde, vos dépenses du mois par rapport à votre budget et vos dernières opérations, sur un seul écran.',
        alt: 'Écran d’accueil de Spendler avec le solde et les opérations',
      },
      {
        label: 'Rapports',
        title: 'Voyez où va vraiment votre argent',
        desc: 'Un graphique en anneau répartit vos dépenses par catégorie chaque mois. Touchez une section pour voir le détail, et comparez les mois entre eux.',
        alt: 'Rapport mensuel de Spendler avec graphique en anneau',
      },
      {
        label: 'Budgets & objectifs',
        title: 'Planifiez vos dépenses. Épargnez pour vos projets.',
        desc: 'Fixez un budget par catégorie pour savoir quand vous approchez de votre limite. Créez des objectifs d’épargne pour vos gros achats et suivez votre progression chaque mois.',
        alt: 'Budgets et objectifs d’épargne dans Spendler',
      },
      {
        label: '40+ catégories',
        title: '40+ catégories prêtes à l’emploi',
        desc: 'Alimentation, transport, shopping, santé, loisirs et plus encore, regroupés selon votre façon réelle de dépenser. Entièrement personnalisables.',
        alt: 'Plus de 40 catégories de dépenses dans Spendler',
      },
      {
        label: 'Abonnements',
        title: 'Maîtrisez vos engagements mensuels',
        desc: 'Tous vos paiements récurrents au même endroit : coût mensuel total, prochaine date de renouvellement et catégorie de chaque abonnement.',
        alt: 'Suivi des abonnements dans Spendler',
      },
      {
        label: 'Règles intelligentes',
        title: 'Automatisez ce qui se répète',
        desc: 'Créez une fois des règles par mot-clé, par exemple « supermarché » → Courses. Chaque dépense correspondante est classée instantanément.',
        alt: 'Règles de classement automatique dans Spendler',
      },
    ],
  },
  monthly: {
    eyebrow: '📅 Vue mensuelle',
    title: 'Chaque opération, parfaitement rangée',
    text: 'Parcourez tout votre historique mois par mois. Recherchez n’importe quelle opération, filtrez par catégorie et voyez vos principaux postes de dépenses en un coup d’œil.',
    imageAlt: 'Vue mensuelle des opérations',
    items: [
      { title: 'Recherche instantanée', desc: 'Retrouvez une opération par son nom en un instant' },
      { title: 'Principales catégories', desc: 'Voyez quelles catégories pèsent le plus dans votre budget' },
      { title: 'Revenus et dépenses', desc: 'Suivez les deux pour connaître votre vrai solde du mois' },
    ],
  },
  cta: {
    eyebrow: 'Prêt en quelques minutes',
    title: 'Reprenez le contrôle de votre argent',
    text: 'Notez vos dépenses, fixez des budgets et atteignez vos objectifs d’épargne. Fonctionne hors ligne, sans connexion bancaire, et vraiment simple à utiliser.',
    note: 'Hors ligne · Sans connexion bancaire · 25+ devises',
  },
  footer: {
    tagline: 'Vos finances, en toute clarté.',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    blog: 'Blog',
    contact: 'Contact',
    rights: 'Tous droits réservés.',
  },
  links: { privacy: '/fr/privacy', support: '/fr/support', blog: '/fr/blog', terms: '/terms' },
};

export const HOME_DICTS: Record<HomeLang, HomeDict> = {
  en: HOME_EN,
  de: HOME_DE,
  ja: HOME_JA,
  fr: HOME_FR,
};

export const HOME_LANG_LABELS: Record<HomeLang, { label: string; href: string }> = {
  en: { label: 'English', href: '/' },
  de: { label: 'Deutsch', href: '/de' },
  ja: { label: '日本語', href: '/ja' },
  fr: { label: 'Français', href: '/fr' },
};
