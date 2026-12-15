import type { BlogLang } from '@/lib/blog';
import { TOOL_PATH as EMERGENCY_PATH } from '@/lib/tools/emergency-fund';
import { BUDGET_TOOL_PATH } from '@/lib/tools/budget-planner';
import { SAVINGS_TOOL_PATH } from '@/lib/tools/savings';
import { SINKING_FUND_PATH } from '@/lib/tools/sinking-fund';
import { TEDORI_PATH } from '@/lib/tools/tedori';

/** Free-tools hub: paths, nav label and the list of tools per language. */

export type ToolCard = { href: string; title: string; text: string; icon: string };

export const TOOLS_HUB_PATH: Record<BlogLang, string> = {
  en: '/tools',
  de: '/de/tools',
  fr: '/fr/tools',
  ja: '/ja/tools',
};

export const TOOLS_LABEL: Record<BlogLang, string> = {
  en: 'Free tools',
  de: 'Kostenlose Tools',
  fr: 'Outils gratuits',
  ja: '無料ツール',
};

export const TOOLS_LABEL_SHORT: Record<BlogLang, string> = {
  en: 'Tools',
  de: 'Tools',
  fr: 'Outils',
  ja: 'ツール',
};

export const TOOLS: Record<BlogLang, ToolCard[]> = {
  ja: [
    { href: TEDORI_PATH, icon: '¥', title: '手取り計算シミュレーション', text: '年収から手取り額と、社会保険料・税金の内訳、家計の予算の目安を計算。' },
    { href: BUDGET_TOOL_PATH.ja, icon: '▤', title: '家計簿テンプレート（2027年版）', text: 'Web版・エクセル・印刷用PDFの3種類。予算と実績の差額が自動でわかる。' },
    { href: SAVINGS_TOOL_PATH.ja, icon: '↗', title: '貯金シミュレーション', text: '毎月いくら貯めればいい？目標額から逆算。利息込みの積立にも。' },
    { href: EMERGENCY_PATH.ja, icon: '◎', title: '生活防衛資金シミュレーター', text: '必要な生活防衛資金の目安額と、達成までの期間を計算。' },
  ],
  de: [
    { href: SAVINGS_TOOL_PATH.de, icon: '↗', title: 'Sparrechner', text: 'Was wird aus deiner Sparrate mit Zinsen? Oder: Wie viel musst du für dein Ziel sparen?' },
    { href: BUDGET_TOOL_PATH.de, icon: '▤', title: 'Haushaltsrechner', text: 'Einnahmen und Ausgaben eintragen und sehen, was am Monatsende übrig bleibt. Mit Excel-Vorlage.' },
    { href: EMERGENCY_PATH.de, icon: '◎', title: 'Notgroschen-Rechner', text: 'Wie hoch sollte dein Notgroschen sein und wann hast du ihn zusammen?' },
  ],
  fr: [
    { href: SAVINGS_TOOL_PATH.fr, icon: '↗', title: 'Simulateur d’épargne', text: 'Ce que deviendra votre épargne avec les intérêts, ou combien épargner par mois.' },
    { href: BUDGET_TOOL_PATH.fr, icon: '▤', title: 'Calcul du budget mensuel', text: 'Revenus, dépenses par poste et reste en fin de mois. Avec tableau Excel.' },
    { href: EMERGENCY_PATH.fr, icon: '◎', title: 'Calcul de l’épargne de précaution', text: 'Le montant à mettre de côté et le temps pour l’atteindre.' },
  ],
  en: [
    { href: BUDGET_TOOL_PATH.en, icon: '▤', title: 'Monthly budget calculator', text: 'See what’s left after your budget, with a free Excel template and printable PDF.' },
    { href: SAVINGS_TOOL_PATH.en, icon: '↗', title: 'Savings goal calculator', text: 'How much to save each month to hit your goal, with interest.' },
    { href: EMERGENCY_PATH.en, icon: '◎', title: 'Emergency fund calculator', text: 'Your target emergency fund and when you’ll reach it.' },
    { href: SINKING_FUND_PATH, icon: '◫', title: 'Sinking fund calculator', text: 'Add your upcoming expenses and get one monthly number to save.' },
  ],
};

export const TOOLS_HUB_COPY: Record<BlogLang, { metaTitle: string; description: string; h1: string; intro: string }> = {
  ja: {
    metaTitle: '無料のお金の計算ツール｜手取り・家計簿・貯金シミュレーション',
    description: '登録不要で使える無料のお金のツール集。手取り計算、家計簿テンプレート、貯金シミュレーション、生活防衛資金の計算ができます。',
    h1: '無料のお金の計算ツール',
    intro: '登録不要、ブラウザですぐに使えます。入力した内容は保存・送信されません。',
  },
  de: {
    metaTitle: 'Kostenlose Finanz-Rechner: Sparrechner, Haushaltsrechner & mehr',
    description: 'Kostenlose Rechner ohne Anmeldung: Sparrechner mit Zinsen, Haushaltsrechner mit Excel-Vorlage und Notgroschen-Rechner.',
    h1: 'Kostenlose Finanz-Rechner',
    intro: 'Ohne Anmeldung, direkt im Browser. Deine Eingaben werden nicht gespeichert oder gesendet.',
  },
  fr: {
    metaTitle: 'Outils gratuits pour votre budget : simulateurs et calculateurs',
    description: 'Simulateurs gratuits sans inscription : épargne, budget mensuel avec tableau Excel, épargne de précaution.',
    h1: 'Outils gratuits pour votre budget',
    intro: 'Sans inscription, directement dans votre navigateur. Rien n’est enregistré ni envoyé.',
  },
  en: {
    metaTitle: 'Free Budget & Savings Calculators',
    description: 'Free money calculators with no sign-up: monthly budget, savings goal, emergency fund and sinking fund calculators.',
    h1: 'Free budget & savings calculators',
    intro: 'No sign-up, right in your browser. Nothing you enter is saved or sent anywhere.',
  },
};
