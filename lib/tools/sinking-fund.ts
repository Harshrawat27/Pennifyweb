/**
 * Sinking fund calculator (English only). Runs only in the browser.
 */

export type SinkingFund = { id: number; name: string; target: number; saved: number; months: number };

export const SINKING_FUND_PATH = '/tools/sinking-fund-calculator';

export const DEFAULT_FUNDS: SinkingFund[] = [
  { id: 1, name: 'Christmas & gifts', target: 800, saved: 0, months: 12 },
  { id: 2, name: 'Car insurance', target: 900, saved: 150, months: 6 },
  { id: 3, name: 'Summer vacation', target: 2000, saved: 300, months: 7 },
  { id: 4, name: 'Car repairs', target: 600, saved: 0, months: 12 },
];

export const FUND_IDEAS = [
  'Annual subscriptions',
  'Back to school',
  'Birthdays',
  'Home repairs',
  'Medical / dental',
  'Pet costs',
  'New phone',
  'Wedding',
];

export type FundResult = { id: number; name: string; monthly: number; remaining: number; progress: number };

export function calculateFunds(funds: SinkingFund[]) {
  const rows: FundResult[] = funds.map((f) => {
    const target = Math.max(0, f.target || 0);
    const saved = Math.max(0, f.saved || 0);
    const months = Math.max(1, Math.round(f.months || 1));
    const remaining = Math.max(0, target - saved);
    return {
      id: f.id,
      name: f.name,
      remaining,
      monthly: Math.ceil(remaining / months),
      progress: target > 0 ? Math.min(1, saved / target) : 0,
    };
  });
  const monthly = rows.reduce((a, r) => a + r.monthly, 0);
  const target = funds.reduce((a, f) => a + Math.max(0, f.target || 0), 0);
  const saved = funds.reduce((a, f) => a + Math.min(Math.max(0, f.saved || 0), Math.max(0, f.target || 0)), 0);
  return {
    rows,
    monthly,
    biweekly: Math.ceil((monthly * 12) / 26),
    weekly: Math.ceil((monthly * 12) / 52),
    target,
    saved,
    progress: target > 0 ? saved / target : 0,
  };
}
