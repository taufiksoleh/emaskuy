import { describe, expect, it } from 'vitest';
import { antamData } from './antam';
import { INCOME_NISAB, computeIncomeZakat } from './incomeZakat';
import { goldZakatFaq, incomeZakatFaq } from './zakatFaq';

const none = { monthly: 0, otherMonthly: 0, yearlyExtra: 0 };

describe('INCOME_NISAB', () => {
  it('has a monthly figure that is a twelfth of the annual one', () => {
    expect(INCOME_NISAB.monthly * 12).toBe(INCOME_NISAB.annual);
  });
});

describe('computeIncomeZakat', () => {
  it('matches the BAZNAS example: Rp10 million a month', () => {
    const r = computeIncomeZakat({ ...none, monthly: 10_000_000 });
    expect(r.mode).toBe('monthly');
    expect(r.monthlyZakat).toBe(250_000);
    expect(r.annualZakat).toBe(3_000_000);
  });

  it('is due at exactly the monthly nisab, adding other regular income', () => {
    const r = computeIncomeZakat({ ...none, monthly: 7_000_000, otherMonthly: 640_144 });
    expect(r.mode).toBe('monthly');
    expect(computeIncomeZakat({ ...none, monthly: INCOME_NISAB.monthly - 1 }).mode).toBe('below');
  });

  it('adds up the year when only bonuses lift it over the nisab', () => {
    const r = computeIncomeZakat({ ...none, monthly: 7_000_000, yearlyExtra: 8_000_000 });
    expect(r.mode).toBe('yearly');
    expect(r.annualIncome).toBe(92_000_000);
    expect(r.annualZakat).toBe(2_300_000);
    expect(r.monthlyZakat).toBe(0);
  });

  it('charges one-off income separately for monthly payers, and the parts add up', () => {
    const r = computeIncomeZakat({ monthly: 10_000_000, otherMonthly: 0, yearlyExtra: 10_000_000 });
    expect(r.extraZakat).toBe(250_000);
    expect(r.monthlyZakat * 12 + r.extraZakat).toBe(r.annualZakat);
  });

  it('says how far below the nisab the year is, and ignores invalid input', () => {
    const r = computeIncomeZakat({ monthly: 5_000_000, otherMonthly: NaN, yearlyExtra: -1 });
    expect(r.mode).toBe('below');
    expect(r.annualZakat).toBe(0);
    expect(r.annualShortfall).toBe(INCOME_NISAB.annual - 60_000_000);
  });
});

describe('zakat questions', () => {
  it('have the same number of answers in both languages, with no blanks', () => {
    const d = antamData();
    for (const faq of [goldZakatFaq, incomeZakatFaq]) {
      expect(faq(d, 'id').length).toBe(faq(d, 'en').length);
      for (const f of [...faq(d, 'id'), ...faq(d, 'en')]) expect(f.q + f.a).not.toMatch(/undefined|NaN/);
    }
    expect(incomeZakatFaq(d, 'id')[1].a).toContain('Rp250.000 per bulan');
  });
});
