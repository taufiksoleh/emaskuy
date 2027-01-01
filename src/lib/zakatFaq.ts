/**
 * Questions on the two zakat pages, used by the pages, their FAQ markup and
 * the prerendered HTML. Figures and rules follow baznas.go.id/zakatemas and
 * baznas.go.id/zakatpenghasilan; rupiah examples use the Antam buyback
 * price, which is what BAZNAS values gold at.
 */
import type { AntamData } from './antam';
import type { FaqItem } from './brands';
import { formatDateOnly, formatIdr, formatNumber } from './gold';
import { INCOME_NISAB, computeIncomeZakat } from './incomeZakat';
import type { Lang } from './strings';
import { NISAB_GRAMS, ZAKAT_RATE } from './zakat';

export function goldZakatFaq(d: AntamData, lang: Lang): FaqItem[] {
  const idr = (v: number) => formatIdr(v, lang);
  const buyback = d.antam.buybackPerGram;
  const date = formatDateOnly(d.priceDate, lang);
  const nisab = idr(NISAB_GRAMS * buyback);
  const example = idr(100 * ZAKAT_RATE * buyback);
  const grams = formatNumber(100 * ZAKAT_RATE, lang, { decimals: 1 });
  return lang === 'id'
    ? [
        {
          q: 'Berapa nisab zakat emas hari ini?',
          a: `Nisab zakat emas adalah ${NISAB_GRAMS} gram emas murni. BAZNAS memakai harga buyback Antam, jadi dengan buyback ${idr(buyback)} per gram (${date}) nilainya ${nisab}.`,
        },
        {
          q: 'Bagaimana cara menghitung zakat emas?',
          a: `Kalikan 2,5% dengan emas yang sudah tersimpan satu tahun hijriah (haul). Contohnya, 100 gram emas murni berarti zakat ${grams} gram, atau ${example} dengan harga buyback ${date}.`,
        },
        {
          q: 'Bagaimana menghitung zakat perhiasan?',
          a: 'Perhiasan dihitung dari kandungan emas murninya: 10 gram emas 18K (75%) sama dengan 7,5 gram emas murni. Ulama berbeda pendapat tentang perhiasan yang dipakai sehari-hari: mazhab Hanafi mewajibkan zakatnya, mayoritas ulama tidak selama dipakai sewajarnya.',
        },
        {
          q: 'Apakah zakat emas boleh dibayar dengan uang?',
          a: 'Boleh. Zakat bisa dibayar dengan emas, atau dengan uang senilai emas tersebut pada hari pembayaran.',
        },
      ]
    : [
        {
          q: "What is today's nisab for gold?",
          a: `The nisab is ${NISAB_GRAMS} grams of pure gold. BAZNAS, Indonesia's zakat agency, values it at Antam's buyback price: at ${idr(buyback)} per gram (${date}) that is ${nisab}.`,
        },
        {
          q: 'How is zakat on gold calculated?',
          a: `Take 2.5% of the gold you have held for a lunar year (haul). For example, 100 grams of pure gold means ${grams} grams of zakat, or ${example} at the ${date} buyback price.`,
        },
        {
          q: 'How does jewelry count?',
          a: 'Jewelry counts by its pure-gold content: 10 grams of 18K gold (75%) is 7.5 grams of pure gold. Scholars differ on jewelry in daily use: the Hanafi school requires zakat on it, most others do not within normal use.',
        },
        {
          q: 'Can I pay zakat on gold in money?',
          a: 'Yes. Zakat may be paid in gold, or in money worth that gold on the day you pay.',
        },
      ];
}

export function incomeZakatFaq(d: AntamData, lang: Lang): FaqItem[] {
  const idr = (v: number) => formatIdr(v, lang);
  const salary = 10_000_000;
  const { monthlyZakat } = computeIncomeZakat({ monthly: salary, otherMonthly: 0, yearlyExtra: 0 });
  const { year, decree, annual, monthly } = INCOME_NISAB;
  const liveNisab = idr(NISAB_GRAMS * d.antam.buybackPerGram);
  const date = formatDateOnly(d.priceDate, lang);
  return lang === 'id'
    ? [
        {
          q: `Berapa nisab zakat penghasilan ${year}?`,
          a: `BAZNAS menetapkan ${idr(annual)} per tahun atau ${idr(monthly)} per bulan (${decree}). Zakatnya 2,5% dari penghasilan.`,
        },
        {
          q: 'Berapa zakat untuk gaji Rp10 juta per bulan?',
          a: `${idr(monthlyZakat)} per bulan, yaitu 2,5% × ${idr(salary)}, karena gaji tersebut sudah melewati nisab bulanan.`,
        },
        {
          q: 'Bagaimana kalau gaji bulanan di bawah nisab?',
          a: `Jumlahkan penghasilan selama setahun, termasuk THR dan bonus. Kalau totalnya mencapai ${idr(annual)}, zakatnya 2,5% dari total itu. Kalau tidak, belum wajib zakat penghasilan.`,
        },
        {
          q: 'Dihitung dari gaji kotor atau bersih?',
          a: 'Contoh perhitungan bulanan BAZNAS memakai jumlah penghasilan tanpa potongan, sedangkan untuk penghasilan yang dikumpulkan setahun BAZNAS menyebut penghasilan bersih. Kalau Anda mengikuti pendapat yang mengurangi kebutuhan pokok atau utang lebih dulu, masukkan angka setelah dikurangi.',
        },
        {
          q: 'Kenapa nisabnya lebih rendah dari harga 85 gram emas sekarang?',
          a: `BAZNAS memakai harga rata-rata emas 14 karat selama ${year - 1}, bukan emas 24 karat hari ini. Sebagai pembanding, 85 gram emas dengan harga buyback Antam ${date} bernilai ${liveNisab}. Ada pendapat yang memakai acuan emas 24 karat, sehingga batasnya lebih tinggi.`,
        },
      ]
    : [
        {
          q: `What is the ${year} nisab for zakat on income in Indonesia?`,
          a: `BAZNAS, Indonesia's zakat agency, set it at ${idr(annual)} a year or ${idr(monthly)} a month (${decree}). The zakat is 2.5% of the income.`,
        },
        {
          q: 'How much is the zakat on a salary of Rp10 million a month?',
          a: `${idr(monthlyZakat)} a month, which is 2.5% × ${idr(salary)}, because the salary is above the monthly nisab.`,
        },
        {
          q: 'What if my monthly salary is below the nisab?',
          a: `Add up the whole year's income, including holiday allowance and bonuses. If it reaches ${idr(annual)}, zakat is 2.5% of that total. If not, no zakat on income is due.`,
        },
        {
          q: 'Is it based on gross or net income?',
          a: "BAZNAS's monthly example uses total income with nothing deducted, while for income added up over a year it refers to net income. If you follow the view that basic needs or debts come off first, enter the amount after deducting them.",
        },
        {
          q: 'Why is the nisab lower than 85 grams of gold costs today?',
          a: `BAZNAS uses the average price of 14-karat gold during ${year - 1}, not 24-karat gold today. For comparison, 85 grams at Antam's ${date} buyback price is ${liveNisab}. Some hold that 24-karat gold is the right reference, which sets a higher threshold.`,
        },
      ];
}
