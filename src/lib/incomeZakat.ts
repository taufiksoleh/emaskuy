/**
 * EmasKuy — zakat on income (zakat penghasilan), by the rules BAZNAS
 * publishes at https://baznas.go.id/zakatpenghasilan.
 *
 * BAZNAS sets the nisab in rupiah once a year by decree: 85 g of 14-karat
 * gold at the previous year's average price. It does not follow the live
 * gold price. When a new decree comes out, update INCOME_NISAB; every text
 * and test reads it from there.
 */
import { ZAKAT_RATE } from './zakat';

export const INCOME_NISAB = {
  /** Year the decree applies to */
  year: 2026,
  decree: 'SK Ketua BAZNAS No. 15 Tahun 2026',
  annual: 91_681_728,
  /** One twelfth of the annual figure */
  monthly: 7_640_144,
} as const;

export interface IncomeZakatInput {
  /** Salary and allowances, rupiah per month */
  monthly: number;
  /** Other regular income, rupiah per month */
  otherMonthly: number;
  /** Bonuses, holiday allowance and other one-off income, rupiah per year */
  yearlyExtra: number;
}

/** `monthly`: paid each month. `yearly`: only the year's total reaches the nisab. */
export type IncomeZakatMode = 'monthly' | 'yearly' | 'below';

export interface IncomeZakatResult {
  mode: IncomeZakatMode;
  monthlyIncome: number;
  annualIncome: number;
  /** Zakat on one month's regular income; 0 unless `monthly` */
  monthlyZakat: number;
  /** Zakat on the one-off income, paid when received; 0 unless `monthly` */
  extraZakat: number;
  /** Zakat on the whole year; 0 when below the nisab */
  annualZakat: number;
  /** Rupiah the year's income is short of the annual nisab */
  annualShortfall: number;
}

const nonNegative = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);

export function computeIncomeZakat(inp: IncomeZakatInput): IncomeZakatResult {
  const monthlyIncome = nonNegative(inp.monthly) + nonNegative(inp.otherMonthly);
  const extra = nonNegative(inp.yearlyExtra);
  const annualIncome = monthlyIncome * 12 + extra;
  const mode: IncomeZakatMode =
    monthlyIncome >= INCOME_NISAB.monthly ? 'monthly' : annualIncome >= INCOME_NISAB.annual ? 'yearly' : 'below';
  return {
    mode,
    monthlyIncome,
    annualIncome,
    monthlyZakat: mode === 'monthly' ? monthlyIncome * ZAKAT_RATE : 0,
    extraZakat: mode === 'monthly' ? extra * ZAKAT_RATE : 0,
    annualZakat: mode === 'below' ? 0 : annualIncome * ZAKAT_RATE,
    annualShortfall: Math.max(0, INCOME_NISAB.annual - annualIncome),
  };
}
