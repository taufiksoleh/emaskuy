/**
 * Page: Harga Emas Antam / UBS / Galeri24 — `/harga-emas/:brand`
 * (`/en/gold-price/:brand`). What the brand's gold bar costs today, what the
 * seller pays to take it back, and what that gap means for the visitor.
 *
 * Prices come from antam.json. UBS and Galeri24 are quoted for 1 g only and
 * can be missing on a day; the page then says so and never shows another
 * brand's price in their place.
 */
import { useState } from 'react';
import { Link, NavLink, useParams } from 'react-router';
import { Briefcase, HandCoins, Info } from 'lucide-react';
import { Field } from '@/components/calculator/Field';
import { AntamHistoryChart } from '@/components/prices/AntamHistoryChart';
import { AntamSizeTable } from '@/components/prices/AntamSizeTable';
import { BrandTable } from '@/components/prices/BrandTable';
import { StaleBadge } from '@/components/prices/StaleBadge';
import { SummaryCard } from '@/components/prices/SummaryCard';
import { MoneyInput } from '@/components/ui-atoms/MoneyInput';
import { Panel } from '@/components/ui-atoms/Panel';
import { SourceChips } from '@/components/ui-atoms/SourceChips';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useGoldPrice } from '@/hooks/useGoldPrice';
import { brandRows, useAntam } from '@/lib/antam';
import { BRAND_NAME, BRAND_PRICE_SOURCE, brandFaq, brandQuote, resale, type BrandQuoteView } from '@/lib/brands';
import { formatDateOnly, formatIdr, formatNumber, formatPct, xauUsdToIdrGram } from '@/lib/gold';
import { registerStrings, useI18n } from '@/lib/i18n';
import { formatRaw, parseAmount } from '@/lib/number';
import '@/lib/price-strings';
import { GOLD_BRANDS, brandFromSlug, brandPath, pathFor, type GoldBrand } from '@/lib/routes';
import { brandHead } from '@/lib/seo';
import { cn, fill } from '@/lib/utils';
import NotFound from './NotFound';

registerStrings({
  'brand.label': { id: 'Harga emas batangan', en: 'Gold bar prices' },
  'brand.h1': { id: 'Harga Emas {brand} Hari Ini', en: '{brand} Gold Price Today' },
  'brand.pick': { id: 'Pilih merek', en: 'Choose a brand' },
  'brand.sell': { id: 'Harga jual 1 gram', en: 'Selling price, 1 gram' },
  'brand.sellSub': { id: 'yang Anda bayar', en: 'what you pay' },
  'brand.buybackSub': { id: 'yang Anda terima saat menjual', en: 'what you get when you sell' },
  'brand.spreadSub': { id: '{pct} dari harga jual', en: '{pct} of the selling price' },
  'brand.breakEven': { id: 'Titik balik modal', en: 'Break-even' },
  'brand.breakEvenSub': { id: 'kenaikan buyback yang dibutuhkan', en: 'rise in buyback needed' },
  'brand.missing': {
    id: 'Belum ada harga {brand} untuk {date}. Cek harga terbarunya di sumber di bawah, atau bandingkan merek lain.',
    en: 'There is no {brand} price for {date} yet. Check the source below for the latest one, or compare other brands.',
  },
  'brand.calc': { id: 'Hitung hasil jual kembali', en: 'Work out your resale value' },
  'brand.calc.grams': { id: 'Berat emas', en: 'Gold weight' },
  'brand.calc.paid': { id: 'Harga beli per gram', en: 'Price you paid per gram' },
  'brand.calc.paidHelp': { id: 'Ganti dengan harga saat Anda membeli.', en: 'Change it to what you paid.' },
  'brand.calc.received': { id: 'Uang yang Anda terima', en: 'You receive' },
  'brand.calc.profit': { id: 'Untung', en: 'Profit' },
  'brand.calc.loss': { id: 'Rugi', en: 'Loss' },
  'brand.calc.empty': { id: 'Isi berat dan harga beli.', en: 'Enter a weight and a price.' },
  'brand.calc.note': {
    id: 'Memakai harga buyback {date}. Belum termasuk pajak atau potongan gerai, jika ada.',
    en: 'Uses the buyback price of {date}. Any tax or outlet deduction is not included.',
  },
  'brand.compare': { id: 'Bandingkan merek', en: 'Compare brands' },
  'brand.sizesAndHistory': { id: 'Ukuran dan riwayat harga', en: 'Sizes and price history' },
  'brand.faq': { id: 'Pertanyaan umum', en: 'Common questions' },
  'brand.toPortfolio': { id: 'Catat emas Anda di portofolio', en: 'Track your gold in the portfolio' },
  'brand.toZakat': { id: 'Hitung zakat emas', en: 'Calculate gold zakat' },
  'brand.source': { id: 'Cek harga di sumber', en: 'Check the price at the source' },
  'brand.disclaimer': {
    id: 'Harga dicatat sekali sehari dan bisa berbeda di tiap gerai. EmasKuy tidak menjual emas; halaman ini bukan saran investasi.',
    en: 'Prices are recorded once a day and can differ by outlet. EmasKuy does not sell gold; this page is not investment advice.',
  },
});

export default function BrandPricePage() {
  const { slug } = useParams<{ slug: string }>();
  const brand = brandFromSlug(slug);
  // Keyed so the calculator starts from the new brand's price.
  return brand ? <BrandView key={brand} brand={brand} /> : <NotFound />;
}

function BrandView({ brand }: { brand: GoldBrand }) {
  const { lang, t } = useI18n();
  const antam = useAntam();
  const { gold, usdIdr } = useGoldPrice();
  useDocumentMeta(brandHead(brand, lang, antam));

  const name = BRAND_NAME[brand];
  const quote = brandQuote(antam, brand);
  const date = formatDateOnly(antam.priceDate, lang);
  const spot = gold && gold.price > 0 && usdIdr > 0 ? xauUsdToIdrGram(gold.price, usdIdr) : null;
  const pct1 = (v: number) => `${formatNumber(v, lang, { decimals: 1 })}%`;
  const source = BRAND_PRICE_SOURCE[brand];
  const sources = brand === 'antam' ? [{ title: antam.source.name, url: antam.source.url }, source] : [source];

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-12 md:px-6">
      <div className="pb-5 pt-8 md:pt-10">
        <div className="label-micro text-gold">{t('brand.label')}</div>
        <h1 className="mt-3 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-t1 md:text-[40px]">
          {fill(t('brand.h1'), { brand: name })}
        </h1>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-t3">
          {fill(t('antam.asOf'), { date })}
          <StaleBadge data={antam} />
        </p>
        <nav aria-label={t('brand.pick')} className="mt-4 flex flex-wrap gap-2">
          {GOLD_BRANDS.map((b) => (
            <NavLink
              key={b}
              to={brandPath(b, lang)}
              className={({ isActive }) =>
                cn(
                  'rounded-lg border px-4 py-2 font-display text-sm font-medium transition-colors',
                  isActive
                    ? 'border-goldline bg-gold/10 text-gold'
                    : 'border-hairline bg-bg2 text-t2 hover:border-goldline hover:text-gold',
                )
              }
            >
              {BRAND_NAME[b]}
            </NavLink>
          ))}
        </nav>
      </div>

      {quote ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryCard
            label={t('brand.sell')}
            value={formatIdr(quote.sellPerGram, lang)}
            sub={t('brand.sellSub')}
            tone="gold"
          />
          <SummaryCard
            label={t('antam.buyback')}
            value={formatIdr(quote.buybackPerGram, lang)}
            sub={t('brand.buybackSub')}
          />
          <SummaryCard
            label={t('antam.spread')}
            value={formatIdr(quote.spread, lang)}
            sub={fill(t('brand.spreadSub'), { pct: pct1(quote.spreadPct) })}
          />
          <SummaryCard
            label={t('brand.breakEven')}
            value={`+${pct1(quote.breakEvenPct)}`}
            sub={t('brand.breakEvenSub')}
          />
        </div>
      ) : (
        <p role="status" className="rounded-[10px] border border-goldline bg-gold/5 p-4 text-sm leading-relaxed text-t2">
          {fill(t('brand.missing'), { brand: name, date })}
        </p>
      )}

      <div className={cn('mt-4 grid grid-cols-1 gap-4', quote && 'lg:grid-cols-2')}>
        {quote && <ResaleCalculator quote={quote} date={date} />}
        {brandRows(antam).length > 0 && (
          <Panel title={t('brand.compare')}>
            <BrandTable data={antam} current={brand} />
          </Panel>
        )}
      </div>

      {brand === 'antam' && (
        <Panel title={t('brand.sizesAndHistory')} className="mt-4">
          <AntamSizeTable data={antam} spot={spot} />
          <AntamHistoryChart data={antam} className="mt-6" />
        </Panel>
      )}

      <Panel title={t('brand.faq')} className="mt-4">
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          {brandFaq(antam, brand, lang).map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-display text-base font-medium text-t1">{q}</h3>
              <p className="mt-1.5 text-sm leading-[1.65] text-t2">{a}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-6 flex flex-wrap gap-3">
        {(
          [
            { page: 'portfolio', key: 'brand.toPortfolio', Icon: Briefcase },
            { page: 'calcZakat', key: 'brand.toZakat', Icon: HandCoins },
          ] as const
        ).map(({ page, key, Icon }) => (
          <Link
            key={page}
            to={pathFor(page, lang)}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-bg2 px-4 py-2.5 font-display text-sm font-medium text-t2 transition-colors hover:border-goldline hover:text-gold"
          >
            <Icon className="h-4 w-4" aria-hidden />
            {t(key)}
          </Link>
        ))}
      </div>

      <p className="label-micro mt-6">{t('brand.source')}</p>
      <SourceChips sources={sources} className="mt-2" />
      <p className="mt-4 flex max-w-3xl items-start gap-2 text-xs leading-relaxed text-t3">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        {t('brand.disclaimer')}
      </p>
    </div>
  );
}

function ResaleCalculator({ quote, date }: { quote: BrandQuoteView; date: string }) {
  const { lang, t } = useI18n();
  const [gramsRaw, setGramsRaw] = useState('1');
  // Null until edited, so the field follows a refreshed price and the number format of the language.
  const [paidRaw, setPaidRaw] = useState<string | null>(null);
  const paidText = paidRaw ?? formatRaw(quote.sellPerGram, lang, 0);
  const result = resale(parseAmount(gramsRaw, lang), parseAmount(paidText, lang), quote.buybackPerGram);
  const gain = result !== null && result.profit >= 0;

  return (
    <Panel title={t('brand.calc')}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label={t('brand.calc.grams')} htmlFor="resale-grams">
          <MoneyInput id="resale-grams" value={gramsRaw} onChange={setGramsRaw} suffix="gr" decimals={3} />
        </Field>
        <Field label={t('brand.calc.paid')} htmlFor="resale-paid" help={t('brand.calc.paidHelp')}>
          <MoneyInput id="resale-paid" value={paidText} onChange={setPaidRaw} prefix="Rp" decimals={0} />
        </Field>
      </div>
      <div className="mt-4 rounded-lg border border-hairline bg-bg2 p-4" aria-live="polite">
        {result ? (
          <>
            <div className="label-micro">{t('brand.calc.received')}</div>
            <div className="mt-1 break-all font-mono text-2xl font-semibold tabular text-gold">
              {formatIdr(result.received, lang)}
            </div>
            <div className="mt-2 font-mono text-sm tabular" style={{ color: gain ? 'var(--up)' : 'var(--down)' }}>
              {t(gain ? 'brand.calc.profit' : 'brand.calc.loss')} {formatIdr(Math.abs(result.profit), lang)} (
              {formatPct(result.profitPct, lang)})
            </div>
          </>
        ) : (
          <p className="text-sm text-t3">{t('brand.calc.empty')}</p>
        )}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-t3">{fill(t('brand.calc.note'), { date })}</p>
    </Panel>
  );
}
