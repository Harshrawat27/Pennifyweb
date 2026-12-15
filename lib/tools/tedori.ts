/**
 * Japanese take-home pay (手取り) estimate for 2026 (令和8年), single employee, no dependents.
 * Approximate (概算). Re-check every year: tax reform (Dec/Mar), 協会けんぽ rates (March),
 * 雇用保険 (April), 子ども・子育て支援金 (April).
 *
 * Sources (checked 2026-12-15):
 * - 令和8年度税制改正: 基礎控除 104万 (合計所得489万以下) / 67万 (〜655万) / 62万 (〜2,350万),
 *   給与所得控除 最低74万 (給与収入220万以下).
 * - 協会けんぽ 令和8年度: 健康保険 全国平均 9.9%, 介護保険 1.62%, 子ども・子育て支援金 0.23% (労使折半).
 * - 厚生労働省 令和8年度 雇用保険料率: 労働者負担 5/1,000 (一般の事業).
 * - 厚生年金 18.3% (労使折半).
 */

export const TEDORI_RATES = {
  year: 2026,
  health: 0.099 / 2,
  care: 0.0162 / 2,
  child: 0.0023 / 2,
  pension: 0.183 / 2,
  employment: 0.005,
  /** 標準報酬月額の上限 */
  healthCapMonthly: 1_390_000,
  pensionCapMonthly: 650_000,
  residentBasic: 430_000,
  residentRate: 0.1,
  residentPerCapita: 5_000,
  residentAdjust: 2_500,
  /** 住民税が非課税になる合計所得の目安（単身・1級地） */
  residentExemptIncome: 450_000,
  reconstruction: 1.021,
};

/** 給与所得控除（令和8年分） */
export function employmentDeduction(salary: number): number {
  if (salary <= 2_200_000) return Math.min(salary, 740_000);
  if (salary <= 3_600_000) return salary * 0.3 + 80_000;
  if (salary <= 6_600_000) return salary * 0.2 + 440_000;
  if (salary <= 8_500_000) return salary * 0.1 + 1_100_000;
  return 1_950_000;
}

/** 所得税の基礎控除（令和8年分） */
export function basicDeduction(totalIncome: number): number {
  if (totalIncome <= 4_890_000) return 1_040_000;
  if (totalIncome <= 6_550_000) return 670_000;
  if (totalIncome <= 23_500_000) return 620_000;
  if (totalIncome <= 24_000_000) return 480_000;
  if (totalIncome <= 24_500_000) return 320_000;
  if (totalIncome <= 25_000_000) return 160_000;
  return 0;
}

/** 所得税の速算表 */
export function incomeTaxBase(taxable: number): number {
  const t = Math.floor(taxable / 1000) * 1000;
  if (t <= 0) return 0;
  if (t <= 1_949_000) return t * 0.05;
  if (t <= 3_299_000) return t * 0.1 - 97_500;
  if (t <= 6_949_000) return t * 0.2 - 427_500;
  if (t <= 8_999_000) return t * 0.23 - 636_000;
  if (t <= 17_999_000) return t * 0.33 - 1_536_000;
  if (t <= 39_999_000) return t * 0.4 - 2_796_000;
  return t * 0.45 - 4_796_000;
}

export type TedoriResult = {
  gross: number;
  social: { health: number; care: number; child: number; pension: number; employment: number; total: number };
  incomeTax: number;
  residentTax: number;
  takeHome: number;
  monthly: number;
  rate: number;
};

export function calculateTedori(gross: number, over40: boolean): TedoriResult {
  const R = TEDORI_RATES;
  const salary = Math.max(0, Math.round(gross || 0));
  const monthly = salary / 12;
  const healthBase = Math.min(monthly, R.healthCapMonthly) * 12;
  const pensionBase = Math.min(monthly, R.pensionCapMonthly) * 12;
  const health = Math.round(healthBase * R.health);
  const care = over40 ? Math.round(healthBase * R.care) : 0;
  const child = Math.round(healthBase * R.child);
  const pension = Math.round(pensionBase * R.pension);
  const employment = Math.round(salary * R.employment);
  const socialTotal = health + care + child + pension + employment;

  const employmentIncome = Math.max(0, salary - employmentDeduction(salary));
  const taxable = Math.max(0, employmentIncome - socialTotal - basicDeduction(employmentIncome));
  const incomeTax = Math.floor((incomeTaxBase(taxable) * R.reconstruction) / 100) * 100;

  let residentTax = 0;
  if (employmentIncome > R.residentExemptIncome) {
    const rTaxable = Math.floor(Math.max(0, employmentIncome - socialTotal - R.residentBasic) / 1000) * 1000;
    const adjust = rTaxable > 0 ? Math.min(R.residentAdjust, rTaxable * 0.05) : 0;
    residentTax = Math.max(0, Math.round(rTaxable * R.residentRate - adjust)) + R.residentPerCapita;
  }

  const takeHome = salary - socialTotal - incomeTax - residentTax;
  return {
    gross: salary,
    social: { health, care, child, pension, employment, total: socialTotal },
    incomeTax,
    residentTax,
    takeHome,
    monthly: takeHome / 12,
    rate: salary > 0 ? takeHome / salary : 0,
  };
}

export const TEDORI_PATH = '/ja/tools/tedori-keisan';
