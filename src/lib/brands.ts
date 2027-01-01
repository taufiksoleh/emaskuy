/**
 * EmasKuy — gold-bar brands with their own price page (/harga-emas/…).
 *
 * Everything is worked out from antam.json. UBS and Galeri24 are optional
 * there (the content agent drops a brand it has no same-day quote for), so
 * a quote can be null and callers must cope with that.
 */
import { brandRows, antamOneGram, type AntamData } from './antam';
import { formatDateOnly, formatIdr, formatNumber } from './gold';
import type { GoldBrand } from './routes';
import type { Lang } from './strings';

export const BRAND_NAME: Record<GoldBrand, string> = { antam: 'Antam', ubs: 'UBS', galeri24: 'Galeri24' };

/** Where a visitor can check the price before buying or selling. */
export const BRAND_PRICE_SOURCE: Record<GoldBrand, { title: string; url: string }> = {
  antam: { title: 'Logam Mulia', url: 'https://www.logammulia.com/id/harga-emas-hari-ini' },
  ubs: { title: 'Galeri 24', url: 'https://galeri24.co.id/harga-emas/' },
  galeri24: { title: 'Galeri 24', url: 'https://galeri24.co.id/harga-emas/' },
};

export interface BrandQuoteView {
  sellPerGram: number;
  buybackPerGram: number;
  /** Selling price minus buyback, rupiah per gram */
  spread: number;
  /** Spread as a share of the selling price, percent */
  spreadPct: number;
  /** How far the buyback must rise to reach today's selling price, percent */
  breakEvenPct: number;
}

/** The brand's 1 g quote, or null when the file has none for it. */
export function brandQuote(d: AntamData, brand: GoldBrand): BrandQuoteView | null {
  const q =
    brand === 'antam'
      ? { sellPerGram: antamOneGram(d), buybackPerGram: d.antam.buybackPerGram }
      : d.others?.[brand];
  if (!q || q.sellPerGram <= 0 || q.buybackPerGram <= 0) return null;
  const spread = q.sellPerGram - q.buybackPerGram;
  return {
    sellPerGram: q.sellPerGram,
    buybackPerGram: q.buybackPerGram,
    spread,
    spreadPct: (spread / q.sellPerGram) * 100,
    breakEvenPct: (q.sellPerGram / q.buybackPerGram - 1) * 100,
  };
}

export interface Resale {
  /** What was paid for the gold */
  paid: number;
  /** What the buyback price returns today, before tax and fees */
  received: number;
  profit: number;
  profitPct: number;
}

/** Selling `grams` at the buyback price after paying `paidPerGram`. */
export function resale(grams: number, paidPerGram: number, buybackPerGram: number): Resale | null {
  if (!(grams > 0 && paidPerGram > 0 && buybackPerGram > 0)) return null;
  const paid = grams * paidPerGram;
  const received = grams * buybackPerGram;
  return { paid, received, profit: received - paid, profitPct: (received / paid - 1) * 100 };
}

export interface FaqItem {
  q: string;
  a: string;
}

/** Questions for the brand page and its FAQ markup; those that need a quote are left out without one. */
export function brandFaq(d: AntamData, brand: GoldBrand, lang: Lang): FaqItem[] {
  const id = lang === 'id';
  const name = BRAND_NAME[brand];
  const q = brandQuote(d, brand);
  const date = formatDateOnly(d.priceDate, lang);
  const idr = (v: number) => formatIdr(v, lang);
  const pct = (v: number) => `${formatNumber(v, lang, { decimals: 1 })}%`;
  const items: FaqItem[] = [];

  if (q) {
    items.push(
      id
        ? {
            q: `Berapa harga emas ${name} 1 gram hari ini?`,
            a: `Harga jual emas ${name} 1 gram ${idr(q.sellPerGram)} dan harga buyback ${idr(q.buybackPerGram)} per gram, menurut data per ${date}.`,
          }
        : {
            q: `How much is a 1-gram ${name} gold bar today?`,
            a: `A 1-gram ${name} bar sells for ${idr(q.sellPerGram)} and the buyback price is ${idr(q.buybackPerGram)} per gram, as of ${date}.`,
          },
    );
  }

  items.push(
    id
      ? {
          q: 'Kenapa harga buyback lebih rendah dari harga jual?',
          a:
            'Buyback adalah harga saat penjual membeli kembali emas Anda. Selisihnya menutup biaya cetak, distribusi, dan margin penjual.' +
            (q ? ` Untuk ${name} 1 gram, selisihnya ${idr(q.spread)} atau ${pct(q.spreadPct)} dari harga jual.` : ''),
        }
      : {
          q: 'Why is the buyback price lower than the selling price?',
          a:
            'Buyback is what the seller pays to take your gold back. The gap covers minting, distribution and the seller’s margin.' +
            (q ? ` For a 1-gram ${name} bar it is ${idr(q.spread)}, or ${pct(q.spreadPct)} of the selling price.` : ''),
        },
  );

  if (q) {
    items.push(
      id
        ? {
            q: `Kapan emas ${name} balik modal?`,
            a: `Jika Anda membeli 1 gram hari ini, harga buyback perlu naik sekitar ${pct(q.breakEvenPct)} agar sama dengan harga beli, sebelum pajak atau biaya lain.`,
          }
        : {
            q: `When does ${name} gold break even?`,
            a: `If you buy 1 gram today, the buyback price has to rise by about ${pct(q.breakEvenPct)} to match what you paid, before any tax or fees.`,
          },
    );
  }

  const rows = brandRows(d);
  if (rows.length > 1) {
    const best = rows.reduce((a, b) => (b.spreadPct < a.spreadPct ? b : a));
    const list = rows.map((r) => `${BRAND_NAME[r.brand]} ${pct(r.spreadPct)}`).join(', ');
    items.push(
      id
        ? {
            q: 'Merek mana yang selisih jual dan buyback-nya paling kecil?',
            a: `Per ${date}, selisih terkecil untuk ukuran 1 gram ada di ${BRAND_NAME[best.brand]} (${list}). Pertimbangkan juga tempat Anda akan menjualnya kembali dan kelengkapan sertifikatnya.`,
          }
        : {
            q: 'Which brand has the smallest gap between selling and buyback prices?',
            a: `As of ${date}, ${BRAND_NAME[best.brand]} has the smallest gap for a 1-gram bar (${list}). Also consider where you will sell it back and whether its certificate is complete.`,
          },
    );
  }
  return items;
}
