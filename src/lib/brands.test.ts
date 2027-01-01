import { describe, expect, it } from 'vitest';
import type { AntamData } from './antam';
import { brandFaq, brandQuote, resale } from './brands';
import { brandHead } from './seo';

const data: AntamData = {
  schemaVersion: 1,
  priceDate: '2027-01-01',
  updatedAt: '2027-01-01T09:00:00+07:00',
  source: { name: 'test', url: 'https://example.com' },
  note: { id: 'catatan', en: 'note' },
  antam: { buybackPerGram: 2_000_000, sizes: [{ grams: 1, sell: 2_500_000 }] },
  others: { galeri24: { sellPerGram: 2_300_000, buybackPerGram: 2_185_000 } },
  history: [
    { date: '2026-12-07', sell1g: 2_000_000, buyback: null },
    { date: '2027-01-01', sell1g: 2_500_000, buyback: 2_000_000 },
  ],
};

describe('brandQuote', () => {
  it('derives the spread and the rise needed to break even', () => {
    const q = brandQuote(data, 'antam')!;
    expect(q.spread).toBe(500_000);
    expect(q.spreadPct).toBeCloseTo(20, 6);
    expect(q.breakEvenPct).toBeCloseTo(25, 6);
  });

  it('is null for a brand the file does not quote, never Antam’s price', () => {
    expect(brandQuote(data, 'ubs')).toBeNull();
    expect(brandQuote({ ...data, others: undefined }, 'galeri24')).toBeNull();
  });
});

describe('resale', () => {
  it('compares the buyback value with what was paid', () => {
    expect(resale(5, 2_500_000, 2_000_000)).toEqual({
      paid: 12_500_000,
      received: 10_000_000,
      profit: -2_500_000,
      profitPct: expect.closeTo(-20, 6),
    });
    expect(resale(2, 1_000_000, 2_000_000)!.profit).toBe(2_000_000);
  });

  it('gives nothing for empty or invalid input', () => {
    expect(resale(0, 1, 1)).toBeNull();
    expect(resale(NaN, 1, 1)).toBeNull();
    expect(resale(1, NaN, 1)).toBeNull();
  });
});

describe('brand texts', () => {
  it('names the brand with the smallest spread', () => {
    const last = brandFaq(data, 'antam', 'id').at(-1)!;
    expect(last.a).toContain('ada di Galeri24 (Antam 20,0%, Galeri24 5,0%)');
  });

  it('leaves out every price when the brand has no quote', () => {
    const faq = brandFaq(data, 'ubs', 'id');
    expect(faq.map((f) => f.q)).toEqual([
      'Kenapa harga buyback lebih rendah dari harga jual?',
      'Merek mana yang selisih jual dan buyback-nya paling kecil?',
    ]);
    expect(brandHead('ubs', 'id', data).description).not.toMatch(/Rp/);
    expect(brandHead('galeri24', 'en', data).description).toContain('Rp2,300,000');
  });
});
