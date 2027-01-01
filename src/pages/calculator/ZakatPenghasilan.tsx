/**
 * Page: Kalkulator Zakat Penghasilan — `/kalkulator/zakat-penghasilan`.
 * BAZNAS's rupiah nisab, 2.5% each month, or on the year's total when a
 * single month stays below it. Always in rupiah: the nisab is Indonesian.
 */
import { useState } from 'react';
import { HandCoins, Info } from 'lucide-react';
import { CalcHeader } from '@/components/calculator/CalcHeader';
import { Field } from '@/components/calculator/Field';
import { PayZakat } from '@/components/calculator/PayZakat';
import { WhatsAppButton } from '@/components/share/WhatsAppButton';
import { FaqPanel } from '@/components/ui-atoms/FaqPanel';
import { MoneyInput } from '@/components/ui-atoms/MoneyInput';
import { Panel } from '@/components/ui-atoms/Panel';
import { StatCard } from '@/components/ui-atoms/StatCard';
import { useRouteMeta } from '@/hooks/useDocumentMeta';
import { useAntam } from '@/lib/antam';
import { formatIdr } from '@/lib/gold';
import { registerStrings, useI18n } from '@/lib/i18n';
import { INCOME_NISAB, computeIncomeZakat } from '@/lib/incomeZakat';
import { parseAmount } from '@/lib/number';
import { pathFor } from '@/lib/routes';
import { buildResultText } from '@/lib/share';
import { todayInWib } from '@/lib/time';
import { cn, fill } from '@/lib/utils';
import { incomeZakatFaq } from '@/lib/zakatFaq';

registerStrings({
  'income.title': { id: 'Kalkulator Zakat Penghasilan', en: 'Income Zakat Calculator' },
  'income.subtitle': {
    id: 'Hitung zakat gaji dan penghasilan lain: 2,5% jika mencapai nisab BAZNAS {monthly} per bulan atau {annual} per tahun.',
    en: 'Work out zakat on your salary and other income in Indonesia: 2.5% once it reaches the BAZNAS nisab of {monthly} a month or {annual} a year.',
  },
  'income.params': { id: 'Penghasilan Anda', en: 'Your income' },
  'income.salary': { id: 'Gaji dan tunjangan per bulan', en: 'Salary and allowances per month' },
  'income.other': { id: 'Penghasilan lain per bulan', en: 'Other income per month' },
  'income.otherHelp': { id: 'Usaha sampingan, honor, sewa, dan sejenisnya.', en: 'Side business, fees, rent and similar.' },
  'income.extra': { id: 'THR dan bonus per tahun', en: 'Holiday allowance and bonuses per year' },
  'income.result': { id: 'Hasil perhitungan', en: 'Result' },
  'income.empty': { id: 'Isi penghasilan Anda untuk melihat hasilnya.', en: 'Enter your income to see the result.' },
  'income.due': { id: 'Wajib zakat', en: 'Zakat is due' },
  'income.notDue': { id: 'Belum wajib zakat', en: 'Zakat not due' },
  'income.reason.monthly': {
    id: 'Penghasilan bulanan Anda {income} sudah mencapai nisab bulanan.',
    en: 'Your monthly income of {income} reaches the monthly nisab.',
  },
  'income.reason.yearly': {
    id: 'Penghasilan bulanan Anda di bawah nisab, tetapi totalnya setahun {income} mencapai nisab tahunan.',
    en: 'Your monthly income is below the nisab, but the year’s total of {income} reaches the annual nisab.',
  },
  'income.reason.below': {
    id: 'Penghasilan Anda setahun {income}, kurang {short} dari nisab tahunan. Anda tetap bisa bersedekah.',
    en: 'Your income for the year is {income}, {short} short of the annual nisab. You can still give charity.',
  },
  'income.perMonth': { id: 'Zakat per bulan', en: 'Zakat per month' },
  'income.perYear': { id: 'Zakat per tahun', en: 'Zakat per year' },
  'income.extraZakat': {
    id: 'termasuk {amount} dari THR dan bonus, dibayar saat diterima',
    en: 'including {amount} on holiday allowance and bonuses, paid when you receive them',
  },
  'income.nisabMonth': { id: 'Nisab per bulan', en: 'Monthly nisab' },
  'income.nisabYear': { id: 'Nisab per tahun', en: 'Annual nisab' },
  'income.nisabNote': { id: 'Nisab {year}: {decree}.', en: 'Nisab for {year}: {decree}.' },
  'income.nisabOld': {
    id: 'Cek di situs BAZNAS apakah angka {now} sudah terbit.',
    en: 'Check the BAZNAS site for whether the {now} figure is out.',
  },
  'income.disclaimer': {
    id: 'Perhitungan ini bersifat panduan. Untuk kepastian hukum, konsultasikan dengan BAZNAS atau lembaga amil zakat resmi.',
    en: 'This calculation is guidance only. For rulings, consult BAZNAS or an official zakat institution.',
  },
});

export default function IncomeZakatPage() {
  const { lang, t } = useI18n();
  useRouteMeta('calcIncomeZakat');
  const antam = useAntam();
  const [salaryRaw, setSalaryRaw] = useState('');
  const [otherRaw, setOtherRaw] = useState('');
  const [extraRaw, setExtraRaw] = useState('');

  const idr = (v: number) => formatIdr(v, lang);
  const r = computeIncomeZakat({
    monthly: parseAmount(salaryRaw, lang),
    otherMonthly: parseAmount(otherRaw, lang),
    yearlyExtra: parseAmount(extraRaw, lang),
  });
  const empty = r.annualIncome === 0;
  const due = r.mode !== 'below';
  const monthly = r.mode === 'monthly';
  const thisYear = Number(todayInWib().slice(0, 4));
  const { year, decree } = INCOME_NISAB;

  return (
    <>
      <CalcHeader
        title={t('income.title')}
        subtitle={fill(t('income.subtitle'), { monthly: idr(INCOME_NISAB.monthly), annual: idr(INCOME_NISAB.annual) })}
      />
      <div className="grid grid-cols-1 gap-4 pb-4 lg:grid-cols-12">
        <Panel title={t('income.params')} className="h-fit lg:col-span-5">
          <div className="flex flex-col gap-5">
            <Field label={t('income.salary')} htmlFor="income-salary">
              <MoneyInput id="income-salary" value={salaryRaw} onChange={setSalaryRaw} prefix="Rp" decimals={0} placeholder="0" />
            </Field>
            <Field label={t('income.other')} htmlFor="income-other" help={t('income.otherHelp')}>
              <MoneyInput id="income-other" value={otherRaw} onChange={setOtherRaw} prefix="Rp" decimals={0} placeholder="0" />
            </Field>
            <Field label={t('income.extra')} htmlFor="income-extra">
              <MoneyInput id="income-extra" value={extraRaw} onChange={setExtraRaw} prefix="Rp" decimals={0} placeholder="0" />
            </Field>
          </div>
        </Panel>

        <Panel glow title={t('income.result')} className="min-w-0 lg:col-span-7">
          <div className="flex flex-col gap-5">
            <div aria-live="polite" data-testid="income-result">
              {empty ? (
                <p className="text-sm text-t3">{t('income.empty')}</p>
              ) : (
                <>
                  <span
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-display text-sm font-semibold',
                      due ? 'border-goldline bg-gold/10 text-gold' : 'border-hairline bg-bg2 text-t2',
                    )}
                  >
                    <HandCoins className="h-4 w-4" aria-hidden />
                    {t(due ? 'income.due' : 'income.notDue')}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-t2">
                    {fill(t(`income.reason.${r.mode}`), {
                      income: idr(monthly ? r.monthlyIncome : r.annualIncome),
                      short: idr(r.annualShortfall),
                    })}
                  </p>
                  {due && (
                    <div className="mt-5">
                      <div className="label-micro">{t(monthly ? 'income.perMonth' : 'income.perYear')}</div>
                      <div className="text-gold-gradient mt-1 break-all font-mono text-[32px] font-bold leading-none tabular md:text-[48px]">
                        {idr(monthly ? r.monthlyZakat : r.annualZakat)}
                      </div>
                      {monthly && (
                        <p className="mt-2 text-sm text-t2">
                          {t('income.perYear')}: <span className="font-mono tabular">{idr(r.annualZakat)}</span>
                          {r.extraZakat > 0 && <>, {fill(t('income.extraZakat'), { amount: idr(r.extraZakat) })}</>}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            <div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <StatCard label={t('income.nisabMonth')} value={INCOME_NISAB.monthly} format={idr} disableCountUp />
                <StatCard label={t('income.nisabYear')} value={INCOME_NISAB.annual} format={idr} disableCountUp />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-t3">
                {thisYear > year
                  ? `${fill(t('income.nisabNote'), { year, decree })} ${fill(t('income.nisabOld'), { now: thisYear })}`
                  : fill(t('income.nisabNote'), { year, decree })}
              </p>
            </div>

            {due && (
              <div className="flex flex-col gap-4 border-t border-hairline pt-5">
                <PayZakat />
                <WhatsAppButton
                  className="self-start"
                  text={buildResultText(
                    t('income.title'),
                    [
                      ...(monthly ? ([[t('income.perMonth'), idr(r.monthlyZakat), true]] as [string, string, boolean][]) : []),
                      [t('income.perYear'), idr(r.annualZakat), !monthly],
                      [`${t('income.nisabMonth')} (${year})`, idr(INCOME_NISAB.monthly)],
                    ],
                    pathFor('calcIncomeZakat', lang),
                    t,
                  )}
                />
              </div>
            )}
          </div>
        </Panel>
      </div>

      <FaqPanel items={incomeZakatFaq(antam, lang)} className="mb-12 mt-4">
        <p className="mt-5 flex gap-2 border-t border-hairline pt-3 text-[12px] leading-relaxed text-t3">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          {t('income.disclaimer')}
        </p>
      </FaqPanel>
    </>
  );
}
