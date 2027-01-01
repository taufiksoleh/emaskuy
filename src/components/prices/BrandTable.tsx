/**
 * BrandTable — selling price, buyback and spread of each brand's 1 g bar,
 * linked to the brand's page. Renders nothing when only Antam is quoted.
 */
import { Link } from 'react-router';
import '@/lib/price-strings';
import { brandRows, type AntamData } from '@/lib/antam';
import { BRAND_NAME } from '@/lib/brands';
import { formatIdr, formatNumber } from '@/lib/gold';
import { registerStrings, useI18n } from '@/lib/i18n';
import { brandPath, type GoldBrand } from '@/lib/routes';
import { cn } from '@/lib/utils';

registerStrings({
  'antam.brands': { id: 'Perbandingan merek · 1 gram', en: 'Brand comparison · 1 gram' },
  'antam.col.brand': { id: 'Merek', en: 'Brand' },
  'antam.col.sell': { id: 'Harga jual', en: 'Selling price' },
  'antam.col.spread': { id: 'Selisih', en: 'Spread' },
});

/** `current` is the brand whose page this is: highlighted, not linked. */
export function BrandTable({ data, current, className }: { data: AntamData; current?: GoldBrand; className?: string }) {
  const { lang, t } = useI18n();
  const brands = brandRows(data);
  if (brands.length === 0) return null;
  return (
    <div className={className}>
      <h3 className="label-micro">{t('antam.brands')}</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left font-mono text-[13px] tabular sm:text-sm">
          <thead>
            <tr className="border-b border-hairline text-[11px] uppercase tracking-wider text-t3">
              <th className="py-2 pr-3 font-medium">{t('antam.col.brand')}</th>
              <th className="py-2 pr-3 text-right font-medium">{t('antam.col.sell')}</th>
              <th className="py-2 text-right font-medium sm:pr-3">{t('antam.col.buyback')}</th>
              <th className="py-2 pl-3 text-right font-medium sm:pl-0">{t('antam.col.spread')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {brands.map((b) => (
              <tr key={b.brand} className={cn('text-t2', b.brand === current && 'bg-gold/5')}>
                <td className="py-2 pr-3 font-body text-t1">
                  {b.brand === current ? (
                    <span className="font-semibold text-gold">{BRAND_NAME[b.brand]}</span>
                  ) : (
                    <Link
                      to={brandPath(b.brand, lang)}
                      className="underline decoration-dotted underline-offset-4 hover:text-gold"
                    >
                      {BRAND_NAME[b.brand]}
                    </Link>
                  )}
                </td>
                <td className="py-2 pr-3 text-right text-t1">{formatIdr(b.sellPerGram, lang)}</td>
                <td className="py-2 text-right sm:pr-3">{formatIdr(b.buybackPerGram, lang)}</td>
                <td className="py-2 pl-3 text-right sm:pl-0">{formatNumber(b.spreadPct, lang, { decimals: 1 })}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
