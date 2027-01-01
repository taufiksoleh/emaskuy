/**
 * AntamHistoryChart — recorded Antam 1 g and buyback prices with the spot
 * price of the same days.
 */
import { useHistory } from '@/hooks/useHistory';
import { historyWithSpot, type AntamData } from '@/lib/antam';
import { formatDate, formatNumber } from '@/lib/gold';
import { registerStrings, useI18n } from '@/lib/i18n';
import { MultiLineChart } from '../ui-atoms/MultiLineChart';

registerStrings({
  'antam.history': { id: 'Riwayat harga per gram', en: 'Price history per gram' },
  'antam.series.antam': { id: 'Antam 1 gram', en: 'Antam 1 gram' },
  'antam.series.buyback': { id: 'Buyback Antam', en: 'Antam buyback' },
  'antam.series.spot': { id: 'Spot (emas murni)', en: 'Spot (pure gold)' },
});

export function AntamHistoryChart({ data, className }: { data: AntamData; className?: string }) {
  const { lang, t } = useI18n();
  const history = useHistory('1y');
  const chartRows = historyWithSpot(data, history.points);
  const idrShort = (v: number) => `Rp${formatNumber(v / 1e6, lang, { decimals: 2, minDecimals: 2 })} jt`;
  if (chartRows.length < 2) return null;
  return (
    <div className={className}>
      <h3 className="label-micro">{t('antam.history')}</h3>
      <div className="mt-2">
        <MultiLineChart
          ariaLabel={t('antam.history')}
          formatY={idrShort}
          formatX={(ms) => formatDate(ms, lang)}
          series={[
            { key: 'antam', label: t('antam.series.antam'), color: 'var(--gold)', points: chartRows.map((r) => ({ t: r.t, v: r.sell1g })) },
            { key: 'buyback', label: t('antam.series.buyback'), color: 'var(--info)', points: chartRows.map((r) => ({ t: r.t, v: r.buyback })) },
            { key: 'spot', label: t('antam.series.spot'), color: 'var(--text-3)', dashed: true, points: chartRows.map((r) => ({ t: r.t, v: r.spot })) },
          ]}
        />
      </div>
    </div>
  );
}
