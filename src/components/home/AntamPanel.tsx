/**
 * Harga Emas Antam — today's Antam (Logam Mulia) prices from
 * src/content/antam.json next to the live spot price: 1-gram and buyback
 * price, the sell–buyback spread, the premium over spot, every bar size the
 * source quoted, Galeri24 and UBS when quoted, and the recent history of
 * Antam, buyback and spot.
 */
import { Link } from 'react-router';
import { ArrowRight, Scale } from 'lucide-react';
import { useDisplay } from '@/hooks/useDisplay';
import { useGoldPrice } from '@/hooks/useGoldPrice';
import { antamOneGram, useAntam } from '@/lib/antam';
import { formatDateOnly, formatIdr, formatNumber, formatPct, xauUsdToIdrGram } from '@/lib/gold';
import { registerStrings, useI18n } from '@/lib/i18n';
import { convertMoney, formatMoney } from '@/lib/money';
import { brandPath } from '@/lib/routes';
import { fill } from '@/lib/utils';
import { AntamHistoryChart } from '../prices/AntamHistoryChart';
import { AntamSizeTable } from '../prices/AntamSizeTable';
import { BrandTable } from '../prices/BrandTable';
import { StaleBadge } from '../prices/StaleBadge';
import { SummaryCard } from '../prices/SummaryCard';
import { Panel } from '../ui-atoms/Panel';
import { Reveal } from '../ui-atoms/Reveal';
import { SourceChips } from '../ui-atoms/SourceChips';

registerStrings({
  'antam.title': { id: 'Harga Emas Antam', en: 'Antam Gold Prices' },
  'antam.sell1g': { id: 'Antam 1 gram', en: 'Antam 1 gram' },
  'antam.premium': { id: 'Premium vs spot', en: 'Premium over spot' },
  'antam.premium.above': { id: 'di atas spot', en: 'above spot' },
  'antam.premium.below': { id: 'di bawah spot', en: 'below spot' },
  'antam.bullet.1': {
    id: 'Premium di atas spot menutup biaya pencetakan, sertifikat, dan distribusi. Persentasenya paling tinggi di ukuran kecil.',
    en: 'The premium over spot covers minting, certification and distribution. It is highest on small bars.',
  },
  'antam.bullet.2': {
    id: 'Saat menjual kembali, yang Anda terima adalah harga buyback, bukan harga jual. Selisihnya adalah biaya bolak-balik Anda.',
    en: 'When you sell back you get the buyback price, not the selling price. The gap is your round-trip cost.',
  },
  'antam.bullet.3': {
    id: 'Penjualan kembali di atas nilai tertentu dapat dikenai PPh 22. Cek ketentuan terbaru di gerai sebelum menjual.',
    en: 'Sales above a certain amount may be subject to PPh 22 income tax. Check the current rules at the outlet before selling.',
  },
  'antam.more': { id: 'Harga Antam lengkap & hitung hasil jual kembali', en: 'Full Antam prices & resale calculator' },
  'antam.source': { id: 'Sumber', en: 'Source' },
  'antam.disclaimer': { id: 'Bukan saran investasi', en: 'Not investment advice' },
});

export function AntamPanel() {
  const { lang, t } = useI18n();
  const { gold, usdIdr, rates, lastUpdated } = useGoldPrice();
  const { currency } = useDisplay();
  const antam = useAntam();

  const spot = gold && gold.price > 0 && usdIdr > 0 ? xauUsdToIdrGram(gold.price, usdIdr) : null;
  const sell1g = antamOneGram(antam);
  const buyback = antam.antam.buybackPerGram;
  const spread = sell1g - buyback;
  const premium = spot !== null ? sell1g - spot : null;
  const asOf = formatDateOnly(antam.priceDate, lang);
  // Antam prices are in rupiah; other currencies get an approximate figure.
  const approx = (idr: number) => {
    const v = currency === 'IDR' ? null : convertMoney(idr, 'IDR', currency, rates);
    return v === null ? asOf : `${asOf} · ≈ ${formatMoney(v, currency, lang)}`;
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-4 md:px-6">
      <Reveal duration={0.5}>
        <Panel
          glow
          className="relative overflow-hidden"
          title={
            <h2 className="flex flex-wrap items-center gap-2.5 font-display text-xl font-semibold leading-[1.3] tracking-[-0.02em] text-t1">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-goldline bg-gold/10">
                <Scale className="h-4 w-4 text-gold" aria-hidden />
              </span>
              {t('antam.title')}
              <span className="font-body text-xs font-normal text-t3">{fill(t('antam.asOf'), { date: asOf })}</span>
              <StaleBadge data={antam} now={lastUpdated || undefined} />
            </h2>
          }
        >
          <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <SummaryCard label={t('antam.sell1g')} value={formatIdr(sell1g, lang)} sub={approx(sell1g)} />
            <SummaryCard label={t('antam.buyback')} value={formatIdr(buyback, lang)} sub={approx(buyback)} />
            <SummaryCard
              label={t('antam.spread')}
              value={formatIdr(spread, lang)}
              sub={`${formatNumber((spread / sell1g) * 100, lang, { decimals: 1 })}%`}
            />
            <SummaryCard
              label={t('antam.premium')}
              value={premium !== null ? formatIdr(premium, lang) : '—'}
              sub={
                premium !== null && spot
                  ? `${formatPct((premium / spot) * 100, lang)} ${t(premium < 0 ? 'antam.premium.below' : 'antam.premium.above')}`
                  : undefined
              }
              tone={premium !== null && premium < 0 ? 'down' : 'gold'}
            />
          </div>

          <AntamSizeTable data={antam} spot={spot} className="mt-5" />
          <BrandTable data={antam} className="mt-5" />
          <AntamHistoryChart data={antam} className="mt-5" />
          <Link
            to={brandPath('antam', lang)}
            className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-gold hover:underline"
          >
            {t('antam.more')}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>

          <ul className="mt-5 space-y-3">
            {(['antam.bullet.1', 'antam.bullet.2', 'antam.bullet.3'] as const).map((key) => (
              <li key={key} className="flex items-start gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <p className="text-sm leading-relaxed text-t2">{t(key)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-hairline pt-3">
            <p className="text-[11px] leading-relaxed text-t3">
              {antam.note[lang]} · {t('antam.disclaimer')}
            </p>
            <p className="label-micro mt-3">{t('antam.source')}</p>
            <SourceChips sources={[{ title: antam.source.name, url: antam.source.url }]} className="mt-2" />
          </div>
        </Panel>
      </Reveal>
    </section>
  );
}
