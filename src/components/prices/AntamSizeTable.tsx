/**
 * AntamSizeTable — every bar size the source quoted, with the per-gram
 * price, the premium over spot and the buyback value. Phones show the
 * common sizes first.
 */
import { useState } from 'react';
import '@/lib/price-strings';
import { antamRows, type AntamData } from '@/lib/antam';
import { formatIdr, formatNumber, formatPct } from '@/lib/gold';
import { registerStrings, useI18n } from '@/lib/i18n';
import { cn, fill } from '@/lib/utils';

registerStrings({
  'antam.sizes': { id: 'Harga per ukuran', en: 'Prices by bar size' },
  'antam.col.size': { id: 'Ukuran', en: 'Size' },
  'antam.col.price': { id: 'Harga', en: 'Price' },
  'antam.col.perGram': { id: 'Per gram', en: 'Per gram' },
  'antam.col.vsSpot': { id: 'vs spot', en: 'vs spot' },
  'antam.showAll': { id: 'Tampilkan semua ukuran ({n} lagi)', en: 'Show all sizes ({n} more)' },
});

/** Sizes shown on phones before "show all". */
const COMMON_SIZES = new Set([1, 5, 10, 25, 50, 100]);

/** `spot` is the live rupiah price per gram, or null while unknown. */
export function AntamSizeTable({ data, spot, className }: { data: AntamData; spot: number | null; className?: string }) {
  const { lang, t } = useI18n();
  const [allSizes, setAllSizes] = useState(false);
  const rows = antamRows(data, spot);
  const moreSizes = rows.filter((r) => !COMMON_SIZES.has(r.grams)).length;
  if (rows.length < 2) return null;
  return (
    <div className={className}>
      <h3 className="label-micro">{t('antam.sizes')}</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left font-mono text-[13px] tabular sm:text-sm">
          <thead>
            <tr className="border-b border-hairline text-[11px] uppercase tracking-wider text-t3">
              <th className="py-2 pr-3 font-medium">{t('antam.col.size')}</th>
              <th className="py-2 pr-3 text-right font-medium">{t('antam.col.price')}</th>
              <th className="hidden py-2 pr-3 text-right font-medium sm:table-cell">{t('antam.col.perGram')}</th>
              <th className="hidden py-2 pr-3 text-right font-medium sm:table-cell">{t('antam.col.vsSpot')}</th>
              <th className="py-2 text-right font-medium">{t('antam.col.buyback')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {rows.map((r) => (
              <tr
                key={r.grams}
                className={cn('text-t2', !allSizes && !COMMON_SIZES.has(r.grams) && 'hidden md:table-row')}
              >
                <td className="py-2 pr-3 text-t1">{formatNumber(r.grams, lang, { decimals: 1, minDecimals: 0 })} gr</td>
                <td className="py-2 pr-3 text-right text-t1">{formatIdr(r.sell, lang)}</td>
                <td className="hidden py-2 pr-3 text-right sm:table-cell">{formatIdr(r.perGram, lang)}</td>
                <td className="hidden py-2 pr-3 text-right sm:table-cell">
                  {r.vsSpotPct !== null ? formatPct(r.vsSpotPct, lang) : '—'}
                </td>
                <td className="py-2 text-right">{formatIdr(r.buybackTotal, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!allSizes && moreSizes > 0 && (
        <button
          type="button"
          onClick={() => setAllSizes(true)}
          className="mt-2 text-xs font-medium text-gold underline decoration-dotted underline-offset-4 md:hidden"
        >
          {fill(t('antam.showAll'), { n: moreSizes })}
        </button>
      )}
    </div>
  );
}
