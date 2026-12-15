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
 * Social insurance uses the 標準報酬月額 grade of (年収 ÷ 12); bonuses are not modelled separately.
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

/** 標準報酬月額（健康保険 第1〜50級）: [等級の月額, 報酬月額の上限（未満）] */
const GRADES: [number, number][] = [
  [58_000, 63_000], [68_000, 73_000], [78_000, 83_000], [88_000, 93_000], [98_000, 101_000],
  [104_000, 107_000], [110_000, 114_000], [118_000, 122_000], [126_000, 130_000], [134_000, 138_000],
  [142_000, 146_000], [150_000, 155_000], [160_000, 165_000], [170_000, 175_000], [180_000, 185_000],
  [190_000, 195_000], [200_000, 210_000], [220_000, 230_000], [240_000, 250_000], [260_000, 270_000],
  [280_000, 290_000], [300_000, 310_000], [320_000, 330_000], [340_000, 350_000], [360_000, 370_000],
  [380_000, 395_000], [410_000, 425_000], [440_000, 455_000], [470_000, 485_000], [500_000, 515_000],
  [530_000, 545_000], [560_000, 575_000], [590_000, 605_000], [620_000, 635_000], [650_000, 665_000],
  [680_000, 695_000], [710_000, 730_000], [750_000, 770_000], [790_000, 810_000], [830_000, 855_000],
  [880_000, 905_000], [930_000, 955_000], [980_000, 1_005_000], [1_030_000, 1_055_000], [1_090_000, 1_115_000],
  [1_150_000, 1_175_000], [1_210_000, 1_235_000], [1_270_000, 1_295_000], [1_330_000, 1_355_000], [1_390_000, Infinity],
];

/** 報酬月額 → 標準報酬月額 */
export function standardMonthly(monthlyPay: number): number {
  for (const [grade, upper] of GRADES) if (monthlyPay < upper) return grade;
  return 1_390_000;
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
  const std = standardMonthly(monthly);
  const healthStd = Math.min(std, R.healthCapMonthly);
  const pensionStd = Math.min(Math.max(std, 88_000), R.pensionCapMonthly);
  const health = Math.round(healthStd * R.health) * 12;
  const care = over40 ? Math.round(healthStd * R.care) * 12 : 0;
  const child = Math.round(healthStd * R.child) * 12;
  const pension = Math.round(pensionStd * R.pension) * 12;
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
