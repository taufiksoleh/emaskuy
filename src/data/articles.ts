/**
 * EmasKuy — shared article dataset.
 *
 * Consumed by the home preview (3 newest) and the analysis page (full index
 * + in-app reader). Each article carries a structured bilingual body
 * (`sections` of H2 + paragraphs), a pull-quote, and a `callout` key that
 * tells the reader which live-data callout panel to render.
 */
import { registerStrings } from '@/lib/i18n';
import { withBase } from '@/lib/utils';

registerStrings({
  'article.cat.market': { id: 'Harga & Tren', en: 'Price & Trends' },
  'article.cat.macro': { id: 'Bank Sentral', en: 'Central Banks' },
  'article.cat.strategy': { id: 'Strategi', en: 'Strategy' },
  'article.cat.compare': { id: 'Perbandingan', en: 'Comparisons' },
  'article.cat.metals': { id: 'Logam', en: 'Metals' },
});

export type ArticleCategory = 'market' | 'macro' | 'strategy' | 'compare' | 'metals';

/** In filter order. */
export const ARTICLE_CATEGORIES: ArticleCategory[] = ['market', 'macro', 'strategy', 'compare', 'metals'];

/** Which live-data callout panel the reader renders mid-article. */
export type ArticleCallout = 'rally' | 'rates' | 'dca' | 'reserves' | 'compare' | 'ratio';

export interface ArticleSection {
  /** H2 heading (used for the reader TOC scroll-spy). */
  heading: { id: string; en: string };
  paragraphs: { id: string; en: string }[];
}

export interface Article {
  slug: string;
  category: ArticleCategory;
  /** Headlines /analisis; at most one article sets it (else the newest leads) */
  featured?: boolean;
  title: { id: string; en: string };
  excerpt: { id: string; en: string };
  /** Structured body for the in-app reader (bilingual). */
  sections: ArticleSection[];
  /** Inline pull-quote rendered mid-article. */
  pullQuote: { id: string; en: string };
  callout: ArticleCallout;
  image: string;
  publishedAt: number; // unix ms
  readMinutes: number;
  author: { id: string; en: string };
  /** Pages the article's facts come from */
  sources?: { title: string; url: string }[];
}

const TEAM = { id: 'Tim EmasKuy', en: 'EmasKuy Team' };

export const ARTICLES: Article[] = [
  {
    slug: 'gold-holds-3575-iran-strikes-markets-closed-antam-2427000',
    category: 'market',
    featured: true,
    title: {
      id: 'Serangan ke Iran Saat Pasar Libur, Emas Bertahan di $3.575 dan Antam Stagnan Rp2.427.000',
      en: 'Strikes on Iran Hit While Markets Are Shut; Gold Holds at $3,575 and Antam Stays at Rp2,427,000',
    },
    excerpt: {
      id: 'AS dan Israel menyerang Iran pada Jumat malam waktu AS, saat pasar emas global masih libur. Emas spot bertahan sekitar $3.575 setelah rebound 1,5% di hari terakhir 2026, dan ujian sesungguhnya baru datang Senin. Antam 1 gram stagnan di Rp2.427.000, sementara Galeri24 dan UBS naik Rp16.000–Rp17.000.',
      en: 'The US and Israel struck Iran on Friday evening US time, while global gold markets were still closed. Spot gold is holding near $3,575 after a 1.5% rebound on the last day of 2026, and the real test comes on Monday. Antam’s 1-gram bar is flat at Rp2,427,000, while Galeri24 and UBS rose Rp16,000–Rp17,000.',
    },
    sections: [
      {
        heading: { id: 'Serangan Datang Saat Pasar Tutup', en: 'Strikes Landed While Markets Were Shut' },
        paragraphs: [
          {
            id: 'Pada Jumat malam waktu AS, Presiden Trump mengonfirmasi bahwa AS menyerang Iran dengan rudal, serangan udara dan drone. Militer Israel mengumumkan operasi bersama, lalu mendeteksi rudal yang diluncurkan dari Iran ke arah Israel. Trump juga memperingatkan bahwa jika Iran menyerang infrastruktur energi kawasan, energi dan infrastruktur Iran akan dihancurkan.',
            en: 'On Friday evening US time, President Trump confirmed that the US struck Iran with missiles, air strikes and drones. The Israeli military announced a joint operation, then detected missiles launched from Iran toward Israel. Trump also warned that if Iran attacks regional energy infrastructure, Iran’s own energy and infrastructure would be destroyed.',
          },
          {
            id: 'Waktunya penting. Pasar AS dan London libur Tahun Baru pada 1 Januari, lalu disusul akhir pekan. Karena itu emas spot belum sempat bereaksi dan bertahan sekitar $3.575,71, hampir sama dengan penutupan 31 Desember di kisaran $3.577–$3.578. Perdagangan reguler baru dibuka kembali Senin, 4 Januari.',
            en: 'The timing matters. US and London markets were closed for New Year on Jan 1, followed by the weekend. So spot gold has not yet had a chance to react and is holding around $3,575.71, almost the same as the Dec 31 close in the $3,577–$3,578 area. Regular trading only resumes on Monday, Jan 4.',
          },
        ],
      },
      {
        heading: { id: 'Aset Aman atau Tekanan Inflasi?', en: 'Safe Haven or Inflation Pressure?' },
        paragraphs: [
          {
            id: 'Secara teori, konflik militer mendorong permintaan aset aman seperti emas. Tetapi serangan ke Iran juga menyangkut minyak. Brent terakhir ditutup $90,33 per barel pada 31 Desember, dan bursa ICE tutup pada 1 Januari. Jika minyak melonjak, inflasi AS bisa naik lagi, dan itu memberi Fed alasan untuk terus menaikkan suku bunga.',
            en: 'In theory, military conflict lifts demand for safe havens like gold. But strikes on Iran also involve oil. Brent last settled at $90.33 a barrel on Dec 31, and ICE was closed on Jan 1. If oil jumps, US inflation could climb again, and that gives the Fed a reason to keep raising rates.',
          },
          {
            id: 'Pasar sudah memperhitungkan Fed yang agresif. Suku bunga Fed kini 4,00%–4,25%, dan peluang kenaikan 25 bps pada Januari sekitar 85% serta Maret sekitar 65% menurut CME FedWatch. J.P. Morgan mencatat lonjakan harga energi dan kejutan inflasi sebagai risiko jangka pendek bagi emas, sehingga efek aset aman bisa tertahan oleh ekspektasi suku bunga.',
            en: 'Markets already price an aggressive Fed. The Fed’s rate is now 4.00%–4.25%, and the odds of a 25 bp hike are about 85% for January and about 65% for March on CME FedWatch. J.P. Morgan lists an energy price spike and inflation surprises as near-term risks for gold, so the safe-haven effect could be capped by rate expectations.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Penting', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Emas turun sekitar 17,4% sepanjang 2026, penurunan tahunan terbesar sejak 2013, dan di $3.578 masih sekitar 36% di bawah rekor Januari $5.594,82. Rebound 1,5% di hari terakhir tahun lalu disebut sebagai pantulan teknis dari area terlemah sejak akhir November.',
            en: 'Gold fell about 17.4% over 2026, its biggest annual decline since 2013, and at $3,578 it is still about 36% below January’s $5,594.82 record. The 1.5% rebound on the last day of the year was described as a technical bounce from the weakest area since late November.',
          },
          {
            id: 'Untuk emas berjangka, support 20 sesi ada di $3.533,60 dan low satu tahun di $3.515,40 (20 November). Hambatan pertama adalah rata-rata 20 hari di $3.685, lalu resisten 20 sesi di $3.801,80, dekat rata-rata 50 hari $3.802,56. Setelah reaksi Senin, pemicu berikutnya adalah data tenaga kerja AS 8 Januari, CPI 13 Januari dan keputusan Fed 27 Januari.',
            en: 'For gold futures, 20-session support is at $3,533.60 and the one-year low is $3,515.40 (Nov 20). The first resistance is the 20-day average at $3,685, then 20-session resistance at $3,801.80, near the 50-day average of $3,802.56. After Monday’s reaction, the next triggers are the US jobs report on Jan 8, CPI on Jan 13 and the Fed decision on Jan 27.',
          },
        ],
      },
      {
        heading: { id: 'Antam Stagnan, Galeri24 dan UBS Naik', en: 'Antam Flat, Galeri24 and UBS Higher' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram pada Sabtu, 2 Januari 2027, tidak berubah di Rp2.427.000, dan buyback tetap Rp2.143.000 per gram, menurut Liputan6 dan Okezone. Spread-nya Rp284.000, sekitar 11,7% dari harga jual. Pecahan 10 gram dijual Rp23.765.000 dan 100 gram Rp236.912.000, sementara 250 gram ke atas tercatat stok habis.',
            en: 'Antam’s 1-gram price on Saturday, Jan 2, 2027, was unchanged at Rp2,427,000, and buyback held at Rp2,143,000 per gram, according to Liputan6 and Okezone. The spread is Rp284,000, about 11.7% of the selling price. The 10-gram bar sells for Rp23,765,000 and the 100-gram bar for Rp236,912,000, while 250 grams and above are listed as out of stock.',
          },
          {
            id: 'Merek lain bergerak naik. Galeri24 1 gram naik Rp16.000 ke Rp2.318.000 dengan buyback naik Rp14.000 ke Rp2.181.000 (spread sekitar 5,9%). UBS naik Rp17.000 ke Rp2.341.000 dengan buyback naik Rp15.000 ke Rp2.158.000 (sekitar 7,8%). Selisih harga jual Antam dengan Galeri24 menyempit ke Rp109.000 dan dengan UBS ke Rp86.000 per gram.',
            en: 'Other brands moved higher. Galeri24’s 1-gram bar rose Rp16,000 to Rp2,318,000 with buyback up Rp14,000 to Rp2,181,000 (a spread of about 5.9%). UBS rose Rp17,000 to Rp2,341,000 with buyback up Rp15,000 to Rp2,158,000 (about 7.8%). Antam’s price gap over Galeri24 narrowed to Rp109,000 and over UBS to Rp86,000 per gram.',
          },
        ],
      },
      {
        heading: { id: 'Cara Menyikapi Pekan Depan', en: 'How to Approach the Week Ahead' },
        paragraphs: [
          {
            id: 'Skenarionya dua arah. Jika konflik meluas dan menyentuh pasokan energi, emas bisa mendapat dorongan aset aman saat pasar dibuka, tetapi minyak yang lebih mahal juga memperkuat argumen Fed untuk menaikkan suku bunga. Jika ketegangan mereda cepat, fokus pasar kembali ke data tenaga kerja dan inflasi AS. Dalam jangka panjang, J.P. Morgan memproyeksikan emas $4.500 pada kuartal IV 2027, dengan rata-rata tahunan $4.100.',
            en: 'The scenarios cut both ways. If the conflict widens and touches energy supply, gold could get a safe-haven lift when markets open, but pricier oil also strengthens the case for Fed hikes. If tensions ease quickly, the market’s focus returns to US jobs and inflation data. Longer term, J.P. Morgan projects gold at $4,500 in Q4 2027, averaging $4,100 for the year.',
          },
          {
            id: 'Bagi penabung emas, berita geopolitik di akhir pekan bukan alasan untuk membeli sekaligus sebelum pasar bereaksi. Harga Antam biasanya baru menyesuaikan setelah harga global bergerak, dan spread sekitar 11,7% berarti emas fisik paling cocok untuk jangka panjang. Mencicil (DCA) dengan jumlah tetap tetap menjadi cara yang lebih tenang. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For gold savers, weekend geopolitical news is not a reason to buy in a lump sum before markets react. Antam’s price usually adjusts only after global prices move, and a spread of about 11.7% means physical gold suits the long term best. Buying in fixed instalments (DCA) remains a calmer approach. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas belum sempat bereaksi terhadap serangan ke Iran; Senin akan menunjukkan mana yang lebih kuat, aset aman atau Fed.',
      en: 'Gold has not yet had a chance to react to the strikes on Iran; Monday will show which is stronger, the safe haven or the Fed.',
    },
    callout: 'compare',
    image: withBase('/article-gold-iran-strikes-weekend.png'),
    publishedAt: Date.parse('2027-01-02T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Marketcalls: US-Israel strikes on Iran resume as Trump warns Tehran', url: 'https://www.marketcalls.in/commodities/us-israel-strikes-on-iran-resume-as-trump-warns-tehran.html' },
      { title: 'JournalArta: Harga Emas Dunia Hari Ini Bertahan di US$3.575 per Ons', url: 'https://journalarta.com/news/2027/01/02/harga-emas-dunia-hari-ini-4/' },
      { title: 'Trading Economics: Gold - Price - Chart - Historical Data - News', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'JournalArta: Harga Emas Dunia Catat Penurunan Tahunan Terburuk, Turun 17%', url: 'https://journalarta.com/news/2027/01/01/kenaikan-suku-bunga-the-fed-tekan-emas-berjangka-turun-3252-dari-puncak' },
      { title: 'Kitco: Gold price will rise to $4,500/oz in 2027, silver will reach $56/oz as inflation cools and the Fed pauses – J.P. Morgan', url: 'https://www.kitco.com/news/article/2026-12-31/gold-price-will-rise-4500oz-2027-silver-will-reach-56oz-inflation-cools-and' },
      { title: 'Admiral Markets: Gold Price Forecast January 2027: 4 Key Dates to Watch', url: 'https://admiralmarkets.com/analytics/traders-blog/gold-price-forecast-january-2027' },
      { title: 'Liputan6: Harga Emas Antam 2 Januari 2027 Stabil, Simak Rincian di Sini', url: 'https://www.liputan6.com/bisnis/read/8363325/harga-emas-antam-2-januari-2027-stabil-simak-rincian-di-sini' },
      { title: 'Okezone: Harga Emas Antam 2 Januari 2027, Ini Daftar Terbarunya', url: 'https://economy.okezone.com/read/2027/01/02/320/3263307/harga-emas-antam-2-januari-2027-ini-daftar-terbarunya' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-ends-2026-with-rebound-3576-antam-2427000',
    category: 'market',
    title: {
      id: 'Emas Tutup 2026 dengan Rebound ke $3.576, Antam Naik ke Rp2.427.000',
      en: 'Gold Ends 2026 With a Rebound to $3,576 as Antam Rises to Rp2,427,000',
    },
    excerpt: {
      id: 'Di hari perdagangan terakhir 2026, emas naik 1,45% ke $3.576 karena ketegangan geopolitik dan tarif tembaga AS. Tetapi yield 10 tahun di atas 5% dan peluang kenaikan Fed Januari sekitar 87% masih membebani. Antam 1 gram naik Rp2.000 ke Rp2.427.000 dan buyback naik Rp4.000 ke Rp2.143.000.',
      en: 'On the last trading day of 2026, gold rose 1.45% to $3,576 on geopolitical tension and US copper tariffs. But a 10-year yield above 5% and roughly 87% odds of a January Fed hike still weigh on it. Antam’s 1-gram bar rose Rp2,000 to Rp2,427,000 and buyback rose Rp4,000 to Rp2,143,000.',
    },
    sections: [
      {
        heading: { id: 'Rebound di Hari Terakhir', en: 'A Rebound on the Last Day' },
        paragraphs: [
          {
            id: 'Emas menutup 2026 dengan kenaikan. Spot naik $51,10 atau 1,45% ke $3.576,20 pada Kamis sore waktu New York, setelah bergerak di kisaran $3.508,50–$3.594,80. Artinya emas sempat menguji level di bawah low Rabu sebelum berbalik naik lebih dari $80 dari titik terendahnya.',
            en: 'Gold closed out 2026 with a gain. Spot rose $51.10, or 1.45%, to $3,576.20 by Thursday afternoon in New York, after trading in a $3,508.50–$3,594.80 range. That means gold tested below Wednesday’s low before turning more than $80 higher from its bottom.',
          },
          {
            id: 'Perak bergerak lebih tajam, naik 4,41% ke $42,15. Kitco mencatat pemicunya adalah kekhawatiran eskalasi di Timur Tengah, termasuk kemungkinan serangan baru AS ke Iran, serta tarif AS 15% atas impor tembaga olahan yang berlaku mulai 1 Januari 2027. Tembaga berjangka New York sempat melonjak hingga 18% dalam sehari.',
            en: 'Silver moved more sharply, rising 4.41% to $42.15. Kitco said the drivers were fears of escalation in the Middle East, including possible new US strikes on Iran, and a 15% US tariff on refined copper imports that takes effect on Jan 1, 2027. New York copper futures jumped as much as 18% intraday.',
          },
        ],
      },
      {
        heading: { id: 'Kenapa Rebound Belum Cukup', en: 'Why the Rebound Is Not Enough' },
        paragraphs: [
          {
            id: 'Faktor yang menekan emas sepanjang Desember belum berubah. Yield obligasi AS 10 tahun sekitar 5,208%, penutupan akhir tahun pertama di atas 5% sejak 2001, dan indeks dolar sekitar 107,46, dekat level tertinggi hampir dua tahun. Emas tidak memberi bunga, sehingga yield setinggi itu membuat biaya memegangnya terasa mahal.',
            en: 'The forces that pressed gold through December have not changed. The US 10-year yield is about 5.208%, the first year-end close above 5% since 2001, and the dollar index is about 107.46, near its highest in almost two years. Gold pays no interest, so yields that high make holding it feel expensive.',
          },
          {
            id: 'Pasar juga makin yakin Fed akan menaikkan suku bunga lagi. Peluang kenaikan pada Januari sekitar 87% menurut CME FedWatch, naik dari sekitar 85%. Klaim pengangguran awal AS 188.000, sesuai perkiraan, menandakan pasar kerja masih kuat. Minyak WTI naik 5,58% ke $80,62, yang bisa menambah tekanan inflasi.',
            en: 'Markets are also more convinced the Fed will hike again. Odds of a January hike are about 87% on CME FedWatch, up from about 85%. US initial jobless claims came in at 188,000, in line with forecasts, a sign the labour market is still solid. WTI crude rose 5.58% to $80.62, which could add to inflation pressure.',
          },
        ],
      },
      {
        heading: { id: 'Tahun Terburuk sejak 2013 dan Level Penting', en: 'The Worst Year Since 2013 and Key Levels' },
        paragraphs: [
          {
            id: 'Meski ditutup dengan rebound, 2026 menjadi tahun dengan penurunan tahunan terbesar bagi emas sejak 2013. Di $3.576, emas sekitar 36% di bawah rekor Januari $5.594,82. Perak dan paladium masing-masing turun sekitar 43% sepanjang tahun, sementara minyak WTI naik sekitar 41%.',
            en: 'Despite the rebound at the close, 2026 was gold’s biggest annual decline since 2013. At $3,576, gold is about 36% below January’s $5,594.82 record. Silver and palladium each lost about 43% over the year, while WTI crude gained about 41%.',
          },
          {
            id: 'Support terdekat ada di $3.508 (low Kamis), lalu sekitar $3.427 (low 25 November). Hambatan ada di $3.595 (high Kamis), sekitar $3.700 dan $3.855 (high 9 Desember). Pasar libur Tahun Baru, dan pemicu berikutnya adalah data tenaga kerja AS 8 Januari, CPI 13 Januari dan keputusan Fed 27 Januari.',
            en: 'The nearest support is $3,508 (Thursday’s low), then about $3,427 (the Nov 25 low). Resistance sits at $3,595 (Thursday’s high), about $3,700 and $3,855 (the Dec 9 high). Markets are closed for New Year, and the next triggers are the US jobs report on Jan 8, CPI on Jan 13 and the Fed decision on Jan 27.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Merek Lain', en: 'Antam and Other Brands' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram pada Jumat, 1 Januari 2027, naik Rp2.000 ke Rp2.427.000, dan buyback naik Rp4.000 ke Rp2.143.000 per gram, menurut Liputan6 dan Okezone. Spread-nya Rp284.000, sekitar 11,7% dari harga jual. Pecahan 10 gram dijual Rp23.765.000 dan 100 gram Rp236.912.000.',
            en: 'Antam’s 1-gram price on Friday, Jan 1, 2027, rose Rp2,000 to Rp2,427,000, and buyback rose Rp4,000 to Rp2,143,000 per gram, according to Liputan6 and Okezone. The spread is Rp284,000, about 11.7% of the selling price. The 10-gram bar sells for Rp23,765,000 and the 100-gram bar for Rp236,912,000.',
          },
          {
            id: 'Merek lain lebih murah dan spread-nya lebih tipis. Galeri24 1 gram di Rp2.302.000 dengan buyback Rp2.167.000 (spread sekitar 5,9%), dan UBS di Rp2.324.000 dengan buyback Rp2.143.000 (sekitar 7,8%). Selisih harga jual Antam dengan Galeri24 Rp125.000 dan dengan UBS Rp103.000 per gram.',
            en: 'Other brands are cheaper with thinner spreads. Galeri24’s 1-gram bar is at Rp2,302,000 with a Rp2,167,000 buyback (a spread of about 5.9%), and UBS is at Rp2,324,000 with a Rp2,143,000 buyback (about 7.8%). Antam’s selling price is Rp125,000 above Galeri24 and Rp103,000 above UBS per gram.',
          },
        ],
      },
      {
        heading: { id: 'Cara Menyikapi Awal 2027', en: 'How to Approach Early 2027' },
        paragraphs: [
          {
            id: 'Pandangan untuk 2027 terbelah. Deutsche Bank memproyeksikan emas $4.500 di akhir 2027, didukung defisit anggaran AS yang besar, diversifikasi cadangan dari dolar dan pembelian bank sentral. MKS PAMP melihat kemungkinan turun ke $3.300 dulu sebelum naik ke $5.000. Dalam jangka pendek, Fed dan yield tetap penentunya.',
            en: 'Views for 2027 are split. Deutsche Bank projects gold at $4,500 by the end of 2027, supported by large US budget deficits, reserve diversification away from the dollar and central-bank buying. MKS PAMP sees a possible drop to $3,300 first before a rise to $5,000. In the short term, the Fed and yields remain the deciding factors.',
          },
          {
            id: 'Bagi penabung emas, rebound satu hari bukan sinyal untuk membeli sekaligus. Mencicil (DCA) dengan jumlah tetap tetap menjadi cara yang lebih tenang di tengah volatilitas, dan spread Antam sekitar 11,7% berarti emas fisik paling cocok untuk jangka panjang. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For gold savers, a one-day rebound is not a signal to buy in a lump sum. Buying in fixed instalments (DCA) remains a calmer approach amid the volatility, and Antam’s spread of about 11.7% means physical gold suits the long term best. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas menutup tahun terburuknya sejak 2013 dengan senyum tipis, tetapi Fed masih memegang kendali.',
      en: 'Gold closed its worst year since 2013 with a thin smile, but the Fed is still in control.',
    },
    callout: 'rates',
    image: withBase('/article-gold-year-end-rebound.png'),
    publishedAt: Date.parse('2027-01-01T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Precious metals rally on final trading day of 2026 as copper tariffs and geopolitical tensions roil markets', url: 'https://www.kitco.com/news/article/2026-12-31/precious-metals-rally-final-trading-day-2026-copper-tariffs-and' },
      { title: 'Kitco: Gold price will reach $4,500/oz, copper will hit $14,500/t as structural demand for bullion and electricity increases in 2027', url: 'https://www.kitco.com/news/article/2026-12-30/gold-price-will-reach-4500oz-copper-will-hit-14500t-structural-demand' },
      { title: 'Admiral Markets: Gold Price Forecast January 2027: 4 Key Dates to Watch', url: 'https://admiralmarkets.com/analytics/traders-blog/gold-price-forecast-january-2027' },
      { title: 'Liputan6: Harga Emas Antam 1 Januari 2027 Naik, Ini Rincian Terbarunya', url: 'https://www.liputan6.com/bisnis/read/8363025/harga-emas-antam-1-januari-2027-naik-ini-rincian-terbarunya' },
      { title: 'Okezone: Harga Emas Antam Hari Ini 1 Januari 2027 Naik Rp2.000', url: 'https://economy.okezone.com/read/2027/01/01/622/3263164/harga-emas-antam-hari-ini-1-januari-2027-naik-rp2-000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-near-five-week-low-hawkish-fed-minutes-antam-2412000',
    category: 'macro',
    title: {
      id: 'Risalah Fed Hawkish, Emas Dekat Terendah Lima Pekan di $3.522',
      en: 'Hawkish Fed Minutes Leave Gold Near a Five-Week Low at $3,522',
    },
    excerpt: {
      id: 'Risalah rapat Desember menunjukkan hampir semua pejabat Fed melihat kenaikan suku bunga lanjutan, dan dua sempat menimbang 50 bps. Emas turun 0,57% ke $3.522 saat dolar menyentuh 107,02. Antam 1 gram turun Rp2.000 ke Rp2.412.000, buyback turun Rp7.000, dan spread melebar ke sekitar 12,4%.',
      en: 'The December minutes showed almost all Fed officials expect further rate hikes, and two weighed 50 bp. Gold fell 0.57% to $3,522 as the dollar touched 107.02. Antam’s 1-gram bar fell Rp2,000 to Rp2,412,000, buyback fell Rp7,000, and the spread widened to about 12.4%.',
    },
    sections: [
      {
        heading: { id: 'Isi Risalah: Kenaikan Lanjutan', en: 'What the Minutes Said: More Hikes' },
        paragraphs: [
          {
            id: 'Risalah rapat Fed 8–9 Desember yang rilis Rabu sore waktu AS menegaskan arah pengetatan. Kenaikan 25 bps ke kisaran 4,00%–4,25% disetujui bulat, tetapi dua peserta sempat melihat alasan untuk kenaikan 50 bps. Hampir semua peserta menilai kenaikan lanjutan kemungkinan tepat, dan sebagian besar menilai kemajuan menuju target inflasi 2% telah macet.',
            en: 'Minutes of the Fed’s Dec 8–9 meeting, released Wednesday afternoon US time, confirmed the tightening path. The 25 bp hike to a 4.00%–4.25% range was unanimous, but two participants had seen merit in a 50 bp move. Almost all participants judged further increases likely appropriate, and most judged that progress toward the 2% inflation target had stalled.',
          },
          {
            id: 'Beberapa peserta bahkan menyebut kenaikan lebih dari 25 bps bisa tepat jika inflasi tidak menunjukkan kemajuan meyakinkan. Staf Fed menaikkan proyeksi inflasinya dibanding Oktober dan menilai risikonya condong ke atas, dengan inflasi baru diperkirakan sekitar 2% pada 2029.',
            en: 'A couple of participants even said hikes larger than 25 bp could become appropriate if inflation fails to show convincing progress. Fed staff raised their inflation forecast from October and saw the risks skewed to the upside, with inflation only expected to reach about 2% in 2029.',
          },
        ],
      },
      {
        heading: { id: 'Reaksi Emas, Dolar dan Yield', en: 'How Gold, the Dollar and Yields Reacted' },
        paragraphs: [
          {
            id: 'Emas spot turun $20,20 atau 0,57% ke $3.522,00 pada pukul 16.38 waktu New York, setelah bergerak antara $3.513,00 dan $3.573,70. Sehari sebelumnya emas sudah turun 1,5% ke $3.540-an. Perak turun 1,83% ke $40,32 dan mendekati $40, sementara Dow turun 0,98% dan S&P 500 turun 0,84%.',
            en: 'Spot gold fell $20.20, or 0.57%, to $3,522.00 at 4:38 p.m. New York time, after trading between $3,513.00 and $3,573.70. A day earlier gold had already fallen 1.5% to the $3,540s. Silver fell 1.83% to $40.32, approaching $40, while the Dow fell 0.98% and the S&P 500 fell 0.84%.',
          },
          {
            id: 'Indeks dolar sempat menyentuh 107,02, dekat tertinggi 22 bulan, dan yield Treasury 30 tahun naik ke 5,470%, kenaikan sepuluh sesi beruntun. Yield 10 tahun sedikit turun tetapi tetap di atas 5%. Pasar kini memperhitungkan peluang sekitar 60% untuk kenaikan 25 bps pada Januari dan Maret, naik dari sekitar 40% sebulan lalu. Satu-satunya keringanan datang dari minyak: WTI turun 3,26% ke $76,36.',
            en: 'The dollar index touched 107.02, near a 22-month high, and the 30-year Treasury yield rose to 5.470%, a tenth straight session of gains. The 10-year yield eased slightly but stayed above 5%. Markets now price about a 60% chance of 25 bp hikes in both January and March, up from about 40% a month ago. The only relief came from oil: WTI fell 3.26% to $76.36.',
          },
        ],
      },
      {
        heading: { id: 'Tutup Tahun dan Level Kunci', en: 'Year-End and Key Levels' },
        paragraphs: [
          {
            id: 'Emas menutup 2026 sebagai tahun terburuk sejak 2013, turun lebih dari 17% dan lebih dari 36% di bawah rekor Januari $5.594,82. Sejak update kami pada 7 Desember, saat emas di $3.770,78, harga sudah turun sekitar 6,6%.',
            en: 'Gold is closing 2026 as its worst year since 2013, down more than 17% and more than 36% below January’s $5,594.82 record. Since our update on December 7, when gold was at $3,770.78, the price has fallen about 6.6%.',
          },
          {
            id: 'Support pertama ada di $3.513, low hari Rabu, lalu $3.503 dan $3.422. Hambatan ada di $3.567, $3.573 dan $3.595. Data berikutnya adalah klaim pengangguran mingguan AS pada Kamis, yang diperkirakan sekitar 188.000 dari 181.000. Klaim yang tetap rendah akan memperkuat argumen Fed untuk terus menaikkan suku bunga.',
            en: 'First support is $3,513, Wednesday’s low, then $3,503 and $3,422. Resistance sits at $3,567, $3,573 and $3,595. The next data point is Thursday’s US weekly jobless claims, expected around 188,000 from 181,000. Claims that stay low would strengthen the Fed’s case for further hikes.',
          },
        ],
      },
      {
        heading: { id: 'Antam Hanya Turun Rp2.000', en: 'Antam Down Only Rp2,000' },
        paragraphs: [
          {
            id: 'Logam Mulia menurunkan Antam 1 gram Rp2.000 ke Rp2.412.000, sementara buyback turun Rp7.000 ke Rp2.113.000 per gram. Spread melebar dari Rp294.000 ke Rp299.000, atau sekitar 12,4% dari harga beli. Artinya, buyback perlu naik sekitar 14,2% agar sama dengan harga beli hari ini.',
            en: 'Logam Mulia cut Antam’s 1-gram bar by Rp2,000 to Rp2,412,000, while buyback fell Rp7,000 to Rp2,113,000 per gram. The spread widened from Rp294,000 to Rp299,000, or about 12.4% of the purchase price. That means buyback would need to rise about 14.2% to match today’s purchase price.',
          },
          {
            id: 'Merek lain turun lebih banyak. Galeri24 turun Rp11.000 ke Rp2.307.000 dengan buyback Rp2.173.000 (spread sekitar 5,8%), dan UBS turun Rp12.000 ke Rp2.329.000 dengan buyback Rp2.149.000 (sekitar 7,7%). Galeri24 kini Rp105.000 lebih murah dari Antam dan UBS Rp83.000 lebih murah, sementara buyback Antam Rp60.000 di bawah Galeri24 dan Rp36.000 di bawah UBS.',
            en: 'Other brands fell more. Galeri24 fell Rp11,000 to Rp2,307,000 with a Rp2,173,000 buyback (a spread of about 5.8%), and UBS fell Rp12,000 to Rp2,329,000 with a Rp2,149,000 buyback (about 7.7%). Galeri24 is now Rp105,000 cheaper than Antam and UBS Rp83,000 cheaper, while Antam’s buyback is Rp60,000 below Galeri24’s and Rp36,000 below UBS’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Menyambut 2027', en: 'A Playbook for 2027' },
        paragraphs: [
          {
            id: 'Selama Fed memberi sinyal kenaikan lanjutan dan dolar bertahan di dekat 107, tekanan terhadap emas kemungkinan berlanjut. Jika $3.513 jebol, area $3.422 menjadi ujian berikutnya. Sebaliknya, data tenaga kerja yang melunak atau dolar yang mundur bisa membuka ruang pemantulan ke $3.567–$3.595. Likuiditas tipis di sekitar tahun baru bisa membuat gerakan lebih tajam.',
            en: 'As long as the Fed signals further hikes and the dollar holds near 107, pressure on gold is likely to persist. If $3,513 breaks, the $3,422 area is the next test. Conversely, softer labour data or a retreating dollar could open room for a bounce to $3,567–$3,595. Thin liquidity around New Year can make moves sharper.',
          },
          {
            id: 'Bagi yang menabung emas, harga yang lebih rendah adalah kesempatan mencicil (DCA) dengan jumlah tetap, bukan alasan membeli sekaligus. Dengan spread Antam di sekitar 12,4%, emas fisik paling cocok untuk jangka panjang, dan selisih harga antarmerek layak dibandingkan. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those saving in gold, lower prices are a chance to buy in fixed instalments (DCA), not a reason for a lump-sum purchase. With Antam’s spread around 12.4%, physical gold suits the long term best, and price gaps between brands are worth comparing. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Fed belum selesai menaikkan suku bunga, dan emas menutup tahun dengan beban itu.',
      en: 'The Fed is not done hiking, and gold is closing the year under that weight.',
    },
    callout: 'rates',
    image: withBase('/article-gold-hawkish-fed-minutes.png'),
    publishedAt: Date.parse('2026-12-31T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: FOMC minutes show Fed sees more hikes needed in 2027, two voters favored 50-bps hike in December', url: 'https://www.kitco.com/news/article/2026-12-30/fomc-minutes-show-fed-sees-more-hikes-needed-2027-two-voters-favored-50-bps' },
      { title: 'Kitco: Gold and silver extend losses as hawkish Fed minutes sink Wall Street, crude oil tumbles', url: 'https://www.kitco.com/news/article/2026-12-30/gold-and-silver-extend-losses-hawkish-fed-minutes-sink-wall-street-crude' },
      { title: 'Liputan6: Harga Emas Antam 31 Desember 2026 Melemah, Buyback Turun Rp 7.000', url: 'https://www.liputan6.com/bisnis/read/8362614/harga-emas-antam-31-desember-2026-melemah-buyback-turun-rp-7000' },
      { title: 'CNBC Indonesia: Harga Emas Antam Logam Mulia Hari Ini Turun Lagi, Buyback Jatuh Rp7000', url: 'https://www.cnbcindonesia.com/research/20261231084818-128-798639/harga-emas-antam-logam-mulia-hari-ini-turun-lagi-buyback-jatuh-rp7000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-slips-below-3550-yields-fed-minutes-antam-2414000',
    category: 'market',
    title: {
      id: 'Emas Tergelincir di Bawah $3.550 Jelang Risalah Fed, Antam Turun ke Rp2.414.000',
      en: 'Gold Slips Below $3,550 Ahead of the Fed Minutes as Antam Falls to Rp2,414,000',
    },
    excerpt: {
      id: 'Emas turun sekitar 1,5% ke $3.540-an saat yield 10 tahun AS bertahan di atas 5% dan dolar menuju tahun terkuat sejak 2015. Antam 1 gram turun Rp10.000 ke Rp2.414.000, tetapi buyback anjlok Rp28.000, sehingga spread melebar ke sekitar 12,2%.',
      en: 'Gold fell about 1.5% to the $3,540s as the US 10-year yield held above 5% and the dollar headed for its strongest year since 2015. Antam’s 1-gram bar fell Rp10,000 to Rp2,414,000, but buyback dropped Rp28,000, widening the spread to about 12.2%.',
    },
    sections: [
      {
        heading: { id: 'Turun 1,5% dalam Sehari', en: 'Down 1.5% in a Day' },
        paragraphs: [
          {
            id: 'Emas kembali tertekan menjelang tutup tahun. Spot turun 1,5% ke $3.540,74 pada Selasa sore waktu New York, dan emas berjangka AS untuk Februari turun 1,1% ke $3.564,20. Menurut Industry.co.id, harga dibuka di sekitar $3.603 dan ditutup di sekitar $3.542, lalu bergerak di $3.549 pada 09:12 WIB Rabu.',
            en: 'Gold came under pressure again heading into year-end. Spot fell 1.5% to $3,540.74 by Tuesday afternoon in New York, and US February gold futures fell 1.1% to $3,564.20. According to Industry.co.id, the price opened near $3,603 and closed around $3,542, then traded at $3,549 at 09:12 WIB on Wednesday.',
          },
          {
            id: 'Logam lain ikut melemah. Perak turun 2,1% ke $40,99 dan paladium turun 0,9% ke $916,22, sementara platinum naik tipis 0,2% ke $1.378,34. Trading Economics mencatat emas di $3.550,74 pada Rabu pagi, sedikit memantul 0,20%, tetapi masih di dekat level terendah 15 bulan.',
            en: 'Other metals also weakened. Silver fell 2.1% to $40.99 and palladium fell 0.9% to $916.22, while platinum edged up 0.2% to $1,378.34. Trading Economics showed gold at $3,550.74 on Wednesday morning, a small 0.20% bounce, but still near a 15-month low.',
          },
        ],
      },
      {
        heading: { id: 'Yield di Atas 5% dan Dolar yang Kuat', en: 'Yields Above 5% and a Strong Dollar' },
        paragraphs: [
          {
            id: 'Pemicunya bukan data baru, melainkan biaya memegang emas. Yield Treasury 10 tahun sempat naik ke 5,105%, tertinggi hampir empat pekan, dan ditutup naik 2,8 bps di 5,063%. Indeks dolar berada di sekitar 106,77 dan di jalur kenaikan tahunan terkuat sejak 2015. Emas tidak memberi imbal hasil, jadi yield setinggi ini membuatnya kurang menarik.',
            en: 'The trigger was not new data but the cost of holding gold. The 10-year Treasury yield rose to 5.105%, a near four-week high, and closed 2.8 bps higher at 5.063%. The dollar index is around 106.77 and on track for its strongest yearly gain since 2015. Gold pays no yield, so yields this high make it less attractive.',
          },
          {
            id: 'Pasar juga masih memperhitungkan pengetatan. Fed sudah menaikkan suku bunga dua kali tahun ini ke 4,25%, dan CME FedWatch memperhitungkan peluang 83,8% kenaikan 25 bps lagi pada Januari serta 62,1% pada Maret. Dengan inflasi AS di 3,7%, pelaku pasar menunggu risalah rapat Desember untuk melihat seberapa keras sikap Fed.',
            en: 'Markets are also still pricing in tightening. The Fed has raised rates twice this year to 4.25%, and CME FedWatch prices an 83.8% chance of another 25 bp hike in January and 62.1% in March. With US inflation at 3.7%, traders are waiting for the December meeting minutes to see how hawkish the Fed is.',
          },
        ],
      },
      {
        heading: { id: 'Tahun Terburuk Sejak 2013 dan Level Kunci', en: 'The Worst Year Since 2013 and Key Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun 1,58% dalam sebulan dan 17,80% dalam setahun, penurunan tahunan terdalam sejak 2013. Sejak update terakhir kami pada 7 Desember, saat emas di $3.770,78, harga sudah turun sekitar 5,8%. Pemantulan ke $3.800-an awal bulan ternyata tidak bertahan.',
            en: 'Trading Economics shows gold down 1.58% on the month and 17.80% on the year, its steepest annual drop since 2013. Since our last update on December 7, when gold was at $3,770.78, the price has fallen about 5.8%. The early-month bounce to the $3,800s did not hold.',
          },
          {
            id: 'Support terdekat ada di $3.530–$3.540, di batas bawah Bollinger. Hambatan pertama $3.550–$3.568, lalu SMA 20 hari di sekitar $3.680 dan batas atas Bollinger di $3.830. SMA 100 hari di $4.065 masih jauh di atas. RSI 37,25 menunjukkan tekanan jual belum sampai level jenuh jual.',
            en: 'Nearest support is at $3,530–$3,540, at the lower Bollinger band. The first hurdle is $3,550–$3,568, then the 20-day SMA near $3,680 and the upper Bollinger band at $3,830. The 100-day SMA at $4,065 is still far above. An RSI of 37.25 shows selling pressure has not yet reached oversold levels.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Tipis, Buyback Anjlok', en: 'Antam Dips While Its Buyback Drops Hard' },
        paragraphs: [
          {
            id: 'Logam Mulia menurunkan Antam 1 gram Rp10.000 ke Rp2.414.000, tetapi buyback turun hampir tiga kali lipat, Rp28.000, ke Rp2.120.000 per gram. Spread melebar dari Rp276.000 ke Rp294.000, atau sekitar 12,2%. Artinya, harga buyback perlu naik sekitar 13,9% agar sama dengan harga beli hari ini. Rupiah di sekitar Rp18.479 per dolar ikut meredam penurunan harga lokal.',
            en: 'Logam Mulia cut Antam’s 1-gram bar by Rp10,000 to Rp2,414,000, but buyback fell almost three times as much, by Rp28,000, to Rp2,120,000 per gram. The spread widened from Rp276,000 to Rp294,000, or about 12.2%. That means the buyback price would need to rise about 13.9% to match today’s purchase price. A rupiah near Rp18,479 per dollar is cushioning the local price drop.',
          },
          {
            id: 'Galeri24 dijual Rp2.318.000 dengan buyback Rp2.184.000 (spread sekitar 5,8%), dan UBS Rp2.341.000 dengan buyback Rp2.160.000 (sekitar 7,7%). Galeri24 Rp96.000 lebih murah dari Antam dan UBS Rp73.000 lebih murah. Buyback Antam kini Rp64.000 di bawah Galeri24 dan Rp40.000 di bawah UBS. Sejak 7 Desember, Antam 1 gram sudah turun Rp136.000 dari Rp2.550.000.',
            en: 'Galeri24 sells at Rp2,318,000 with a Rp2,184,000 buyback (a spread of about 5.8%), and UBS at Rp2,341,000 with a Rp2,160,000 buyback (about 7.7%). Galeri24 is Rp96,000 cheaper than Antam and UBS Rp73,000 cheaper. Antam’s buyback is now Rp64,000 below Galeri24’s and Rp40,000 below UBS’s. Since December 7, Antam’s 1-gram bar has fallen Rp136,000 from Rp2,550,000.',
          },
        ],
      },
      {
        heading: { id: 'Playbook untuk Investor Rupiah', en: 'A Playbook for Rupiah Investors' },
        paragraphs: [
          {
            id: 'Ada dua skenario untuk risalah Fed. Jika risalah terdengar lebih hati-hati soal kenaikan lanjutan, emas bisa mencoba merebut kembali $3.568 dan menuju $3.680. Jika risalah menegaskan pengetatan dan yield bertahan di atas 5%, area $3.530 menjadi ujian pertama. Likuiditas akhir tahun yang tipis bisa membuat gerakan lebih tajam dari biasanya.',
            en: 'There are two scenarios for the Fed minutes. If the minutes sound more cautious about further hikes, gold could try to reclaim $3,568 and head toward $3,680. If they confirm tightening and yields stay above 5%, the $3,530 area is the first test. Thin year-end liquidity can make moves sharper than usual.',
          },
          {
            id: 'Bagi yang menabung emas, harga yang lebih rendah adalah kesempatan mencicil (DCA) dengan jumlah tetap, bukan alasan membeli sekaligus. Dengan spread Antam di atas 12%, emas fisik paling cocok untuk jangka panjang, dan selisih harga antarmerek layak dibandingkan. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those saving in gold, lower prices are a chance to buy in fixed instalments (DCA), not a reason for a lump-sum purchase. With Antam’s spread above 12%, physical gold suits the long term best, and price gaps between brands are worth comparing. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Selama yield 10 tahun AS bertahan di atas 5%, emas harus berjuang keras untuk naik.',
      en: 'As long as the US 10-year yield stays above 5%, gold has to fight hard to rise.',
    },
    callout: 'rates',
    image: withBase('/article-gold-below-3550-fed-minutes.png'),
    publishedAt: Date.parse('2026-12-30T03:10:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'GazeWire: Gold Falls as Dollar Rises Ahead of Fed Minutes', url: 'https://gazewire.com/economy/precious-metals/gold-drops-over-1-on-strengthening-dollar-and-yields' },
      { title: 'TMGM: Gold drops below $3,550 ahead of Fed Minutes, on course for worst year since 2013', url: 'https://www.tmgm.com/en-eu/analysis/market-news/article/gold-slumps-below-3-550-set-for-weakest-year-since-2013-ahead-of-fed-minutes-202612292258' },
      { title: 'Trading Economics: Gold', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Industry.co.id: Harga Emas Hari Ini 30 Desember 2026: Antam Rp2.414.000, Buyback Turun Rp28.000 ke Rp2.120.000', url: 'https://www.industry.co.id/read/161405/harga-emas-hari-ini-30-desember-2026-antam-rp2-414-000-buyback-turun-rp28-000-ke-rp2-120-000' },
      { title: 'Liputan6: Harga Emas Antam 30 Desember 2026 Lebih Murah Rp 10 Ribu, Simak Rincian di Sini', url: 'https://www.liputan6.com/bisnis/read/8362061/harga-emas-antam-30-desember-2026-lebih-murah-rp-10-ribu-simak-rincian-di-sini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-whipsaw-3819-fed-week-antam-2550000',
    category: 'market',
    title: {
      id: 'Emas Bolak-balik dari $3.819 Jelang Fed, Antam Naik ke Rp2.550.000',
      en: 'Gold Whipsaws From $3,819 Ahead of the Fed as Antam Rises to Rp2,550,000',
    },
    excerpt: {
      id: 'Emas sempat naik ke sekitar $3.819, tertinggi dua pekan, lalu berbalik ke $3.760-an saat pasar bersiap untuk kenaikan suku bunga Fed Rabu. Antam 1 gram naik Rp10.000 ke Rp2.550.000 dan buyback naik Rp16.000, sehingga spread menyempit ke sekitar 10,8%.',
      en: 'Gold briefly rose to around $3,819, a two-week high, then turned back to the $3,760s as markets braced for a Fed rate hike on Wednesday. Antam’s 1-gram bar rose Rp10,000 to Rp2,550,000 and buyback rose Rp16,000, narrowing the spread to about 10.8%.',
    },
    sections: [
      {
        heading: { id: 'Naik di Awal, Berbalik di Pagi Asia', en: 'Up Early, Reversed in the Asian Morning' },
        paragraphs: [
          {
            id: 'Emas membuka pekan dengan melanjutkan reli. Menurut Reuters via Investing.com, spot sempat naik hingga 0,6% ke sekitar $3.819 pada 00:34 GMT, kenaikan hari keempat beruntun, dan emas berjangka AS naik 1,6% ke $3.843,70. Dorongannya datang dari data tenaga kerja AS yang melemah, termasuk lowongan kerja yang turun di luar perkiraan.',
            en: 'Gold opened the week by extending its rally. According to Reuters via Investing.com, spot rose as much as 0.6% to around $3,819 at 00:34 GMT, a fourth straight daily gain, and US gold futures rose 1.6% to $3,843.70. The push came from weaker US labour data, including an unexpected fall in job openings.',
          },
          {
            id: 'Kenaikan itu tidak bertahan. Pada 02:20 UTC, spot turun 0,8% ke $3.759,57 setelah menyentuh level tertinggi dua pekan, dan Trading Economics mencatat emas di $3.770,78, turun 0,69% dari penutupan Jumat sekitar $3.797. Perak ikut turun 0,4% ke $46,04.',
            en: 'The gain did not last. By 02:20 UTC, spot had fallen 0.8% to $3,759.57 after touching a two-week high, and Trading Economics showed gold at $3,770.78, down 0.69% from Friday’s close near $3,797. Silver also fell 0.4% to $46.04.',
          },
        ],
      },
      {
        heading: { id: 'Fed Masih Diperkirakan Naik', en: 'The Fed Is Still Expected to Hike' },
        paragraphs: [
          {
            id: 'Alasan utama pembalikan adalah reposisi jelang keputusan Fed pada Rabu (9/12). Data CME FedWatch memperhitungkan peluang 95% kenaikan 25 bps, dan swap suku bunga masih mengarah ke pengetatan lanjutan tahun depan. Suku bunga yang lebih tinggi menaikkan biaya memegang emas, yang tidak memberi imbal hasil.',
            en: 'The main reason for the reversal is repositioning before the Fed decision on Wednesday (Dec 9). CME FedWatch data price a 95% chance of a 25 bp hike, and rate swaps still point to more tightening next year. Higher rates raise the cost of holding gold, which pays no yield.',
          },
          {
            id: 'Ada sedikit pelonggaran: sebelum data tenaga kerja terbaru, pasar memperhitungkan hampir satu poin persentase kenaikan lanjutan, dan ekspektasi itu kini mereda. Namun harga energi yang tinggi akibat perang di Timur Tengah terus menjaga inflasi, sehingga Fed sulit cepat berbalik arah.',
            en: 'There is some relief: before the latest jobs data, markets priced almost a full percentage point of further hikes, and that expectation has now eased. But high energy prices tied to the Middle East war keep inflation sticky, which makes a quick Fed pivot unlikely.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Reli empat hari belum mengubah tren. Trading Economics mencatat emas turun 8,93% dalam sebulan dan 10,01% dalam setahun, dan Reuters menyebut emas berada di jalur kinerja tahunan terlemah sejak 2013. Di $3.770, harga masih sekitar 33% di bawah rekor $5.608 pada Januari.',
            en: 'The four-day rally has not changed the trend. Trading Economics shows gold down 8.93% on the month and 10.01% on the year, and Reuters says gold is on track for its weakest annual performance since 2013. At $3,770, the price is still about 33% below the $5,608 January record.',
          },
          {
            id: 'Area $3.800–$3.819 kini menjadi hambatan terdekat karena emas gagal bertahan di atasnya. Di bawah, Marc Chandler dari Bannockburn menyebut support sekitar $3.740, dan Terri-Leigh Bennett dari CMS Prime menilai penurunan kemungkinan dibeli selama $3.700 bertahan. Setelah Fed, CPI AS November rilis Kamis (10/12).',
            en: 'The $3,800–$3,819 area is now the nearest hurdle because gold failed to hold above it. Below, Bannockburn’s Marc Chandler cites support around $3,740, and CMS Prime’s Terri-Leigh Bennett says dips are likely to be bought as long as $3,700 holds. After the Fed, US November CPI is due on Thursday (Dec 10).',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik, Buyback Kembali Unggul', en: 'Antam Rises and Its Buyback Leads Again' },
        paragraphs: [
          {
            id: 'Logam Mulia menaikkan Antam 1 gram Rp10.000 ke Rp2.550.000 pada Senin, dan buyback naik lebih besar, Rp16.000, ke Rp2.275.000 per gram. Spread menyempit dari Rp281.000 ke Rp275.000, atau sekitar 10,8%. Artinya, harga beli kembali perlu naik sekitar 12,1% agar sama dengan harga beli hari ini.',
            en: 'Logam Mulia raised Antam’s 1-gram bar by Rp10,000 to Rp2,550,000 on Monday, and buyback rose more, by Rp16,000, to Rp2,275,000 per gram. The spread narrowed from Rp281,000 to Rp275,000, or about 10.8%. That means the buyback price would need to rise about 12.1% to match today’s purchase price.',
          },
          {
            id: 'Galeri24 tetap Rp2.407.000 dengan buyback Rp2.267.000 (spread sekitar 5,8%), dan UBS tetap Rp2.430.000 dengan buyback Rp2.243.000 (sekitar 7,7%). Galeri24 kini Rp143.000 lebih murah dari Antam dan UBS Rp120.000 lebih murah. Buyback Antam kembali Rp8.000 di atas Galeri24 dan Rp32.000 di atas UBS.',
            en: 'Galeri24 held at Rp2,407,000 with a Rp2,267,000 buyback (a spread of about 5.8%), and UBS held at Rp2,430,000 with a Rp2,243,000 buyback (about 7.7%). Galeri24 is now Rp143,000 cheaper than Antam and UBS Rp120,000 cheaper. Antam’s buyback is back Rp8,000 above Galeri24’s and Rp32,000 above UBS’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook untuk Investor Rupiah', en: 'A Playbook for Rupiah Investors' },
        paragraphs: [
          {
            id: 'Ada dua skenario untuk pekan ini. Jika Fed naik 25 bps tetapi terdengar lebih hati-hati, atau CPI melunak, emas bisa kembali menguji $3.819. Jika Fed atau CPI lebih keras dari perkiraan, $3.740 dan $3.700 menjadi ujian pertama. Di sisi struktural, pembelian bank sentral dan pulihnya arus ETF emas fisik masih menopang harga.',
            en: 'There are two scenarios for this week. If the Fed hikes 25 bps but sounds more cautious, or CPI cools, gold could retest $3,819. If the Fed or CPI is tougher than expected, $3,740 and $3,700 are the first tests. On the structural side, central-bank buying and a recovery in physically backed gold ETF flows continue to support prices.',
          },
          {
            id: 'Dengan dua peristiwa besar dalam dua hari, cicilan rutin (DCA) lebih masuk akal daripada pembelian sekaligus, dan spread antarmerek layak dibandingkan sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'With two big events in two days, regular instalments (DCA) make more sense than a lump-sum purchase, and spreads across brands are worth comparing before buying. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas sempat menyentuh $3.819, tetapi pasar memilih menunggu Fed sebelum membayar lebih mahal.',
      en: 'Gold touched $3,819, but the market chose to wait for the Fed before paying up.',
    },
    callout: 'rates',
    image: withBase('/article-gold-whipsaw-fed-week.png'),
    publishedAt: Date.parse('2026-12-07T03:20:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Investing.com: Gold rises for fourth day as traders reassess Fed rate outlook ahead of meeting', url: 'https://www.investing.com/news/commodities-news/gold-rises-for-fourth-day-as-traders-reassess-fed-rate-outlook-ahead-of-meeting-5069815' },
      { title: 'IUX: Gold retreats from over two-week high as investors await US Federal Reserve meeting', url: 'https://www.iux24.com/news/gold-retreats-from-over-two-week-high-as-investors-await-us-federal-reserve-meeting-20261207/' },
      { title: 'Trading Economics: Gold', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kitco: Wall Street abandons bearish bias after gold flirts with $3,800, Main Street reclaims bullish belief ahead of the Fed', url: 'https://www.kitco.com/news/article/2026-12-04/wall-street-abandons-bearish-bias-after-gold-flirts-3800-main-street' },
      { title: 'CNN Indonesia: Harga Emas Antam Berkilau ke Level Rp2,550 Juta Hari Ini', url: 'https://www.cnnindonesia.com/ekonomi/20261207090000-92-1435710/harga-emas-antam-berkilau-ke-level-rp2550-juta-hari-ini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-weekly-gain-3800-fed-week-antam-flat',
    category: 'market',
    title: {
      id: 'Emas Naik 6% Sepekan ke $3.797, Analis Kembali Bullish Jelang Pekan Fed',
      en: 'Gold Gains 6% on the Week to $3,797 as Analysts Turn Bullish Ahead of Fed Week',
    },
    excerpt: {
      id: 'Emas menutup pekan di sekitar $3.797 setelah naik 6,41% dalam sepekan, dan survei Kitco menunjukkan sikap bearish Wall Street hampir hilang. Namun Fed masih diperkirakan menaikkan suku bunga Rabu, disusul CPI Kamis. Antam 1 gram stagnan di Rp2.540.000, sementara Galeri24 dan UBS naik Rp22.000.',
      en: 'Gold ended the week around $3,797 after a 6.41% weekly gain, and Kitco’s survey shows Wall Street’s bearish bias has almost vanished. But the Fed is still expected to hike on Wednesday, followed by CPI on Thursday. Antam’s 1-gram bar was flat at Rp2,540,000, while Galeri24 and UBS rose Rp22,000.',
    },
    sections: [
      {
        heading: { id: 'Pekan Terbaik dalam Beberapa Bulan', en: 'A Strong Week After a Long Slide' },
        paragraphs: [
          {
            id: 'Emas ditutup naik 1,69% ke $3.797 pada Jumat, menurut Trading Economics, setelah payrolls AS November turun 6.000. Kitco mencatat spot di $3.794,89 saat survei mingguannya ditulis, naik 6,41% dalam sepekan. Pada Sabtu dan Minggu pasar global tutup, jadi level ini menjadi titik awal pekan depan.',
            en: 'Gold closed up 1.69% at $3,797 on Friday, according to Trading Economics, after US November payrolls fell by 6,000. Kitco showed spot at $3,794.89 when its weekly survey was written, up 6.41% on the week. Global markets are shut on Saturday and Sunday, so this level is the starting point for next week.',
          },
          {
            id: 'Kenaikan sepekan itu belum mengubah gambaran besar. Emas masih turun sekitar 7,1% dalam sebulan dan sekitar 9,6% dalam setahun. Dari rekor $5.608 pada Januari, harga sekarang masih sekitar 32% lebih rendah.',
            en: 'That weekly gain has not changed the big picture. Gold is still down about 7.1% on the month and about 9.6% on the year. From the $5,608 January record, the price is still about 32% lower.',
          },
        ],
      },
      {
        heading: { id: 'Sentimen Berbalik, tapi Belum Bulat', en: 'Sentiment Turns, but Not Unanimously' },
        paragraphs: [
          {
            id: 'Survei mingguan Kitco menunjukkan perubahan suasana. Dari 11 analis Wall Street, 5 (45%) memperkirakan emas naik pekan depan, hanya 2 (18%) memperkirakan turun, dan 4 (36%) memilih menunggu Fed. Di Main Street, 67 dari 130 responden (52%) memperkirakan naik dan 40 (31%) turun, kembali bullish setelah tiga pekan bearish.',
            en: 'Kitco’s weekly survey shows a change in mood. Of 11 Wall Street analysts, 5 (45%) expect gold to rise next week, only 2 (18%) expect a fall, and 4 (36%) are waiting for the Fed. On Main Street, 67 of 130 respondents (52%) expect gains and 40 (31%) losses, back to bullish after three bearish weeks.',
          },
          {
            id: 'Alasan para bull beragam. James Stanley dari Forex.com melihat tanda-tanda dasar mulai terbentuk, dan Rich Checkan dari Asset Strategies International menilai emas memantul dari kondisi jenuh jual. Sebaliknya, Alex Kuptsikevich dari FxPro memperingatkan pantulan ini bisa berbalik kapan saja.',
            en: 'The bulls’ reasons vary. Forex.com’s James Stanley sees the makings of a bottom, and Asset Strategies International’s Rich Checkan says gold is rebounding from oversold levels. On the other side, FxPro’s Alex Kuptsikevich warns that the rebound could reverse at any moment.',
          },
        ],
      },
      {
        heading: { id: 'Rabu Fed, Kamis CPI: Level yang Diawasi', en: 'Fed on Wednesday, CPI on Thursday: Levels to Watch' },
        paragraphs: [
          {
            id: 'Suku bunga berjangka masih memperhitungkan penuh kenaikan Fed 25 bps pada Rabu (9/12), dan pasar memperkirakan setidaknya dua kenaikan. Kevin Grady dari Phoenix Futures and Options menilai Fed bisa saja menahan suku bunga, dan emas akan menguat bila itu terjadi. Sehari kemudian, CPI AS November akan menguji apakah inflasi masih membenarkan kenaikan lanjutan.',
            en: 'Rate futures still fully price a 25 bp Fed hike on Wednesday (Dec 9), and markets expect at least two increases. Phoenix Futures and Options’ Kevin Grady thinks the Fed could hold rates instead, and expects gold to rally if it does. A day later, US November CPI will test whether inflation still justifies further hikes.',
          },
          {
            id: 'Marc Chandler dari Bannockburn melihat emas tertahan di dekat $3.786 dengan support sekitar $3.740; jika gagal menembus ke atas, emas bisa kembali di bawah $3.600. Terri-Leigh Bennett dari CMS Prime menilai selama $3.700 bertahan, penurunan kemungkinan dibeli.',
            en: 'Bannockburn’s Marc Chandler sees gold stalling near $3,786 with support around $3,740; if it fails to break higher, gold could fall back below $3,600. CMS Prime’s Terri-Leigh Bennett says that as long as $3,700 holds, dips are likely to be bought.',
          },
        ],
      },
      {
        heading: { id: 'Antam Diam, Galeri24 dan UBS Naik', en: 'Antam Holds While Galeri24 and UBS Rise' },
        paragraphs: [
          {
            id: 'Logam Mulia tidak mengubah harga Antam pada Minggu: 1 gram tetap Rp2.540.000 dan buyback Rp2.259.000 per gram, dengan spread Rp281.000 atau sekitar 11,1%. Dalam sepekan sejak 30 November, harga jual naik Rp21.000, sedangkan buyback naik jauh lebih besar, Rp71.000.',
            en: 'Logam Mulia left Antam’s prices unchanged on Sunday: the 1-gram bar stayed at Rp2,540,000 and buyback at Rp2,259,000 per gram, a spread of Rp281,000 or about 11.1%. Over the week since November 30, the selling price rose Rp21,000, while buyback rose far more, by Rp71,000.',
          },
          {
            id: 'Galeri24 naik Rp22.000 ke Rp2.407.000 dengan buyback Rp2.267.000 (spread sekitar 5,8%), dan UBS naik Rp22.000 ke Rp2.430.000 dengan buyback Rp2.243.000 (sekitar 7,7%). Galeri24 kini Rp133.000 lebih murah dari Antam per gram dan UBS Rp110.000 lebih murah. Buyback Galeri24 bahkan Rp8.000 di atas buyback Antam.',
            en: 'Galeri24 rose Rp22,000 to Rp2,407,000 with a Rp2,267,000 buyback (a spread of about 5.8%), and UBS rose Rp22,000 to Rp2,430,000 with a Rp2,243,000 buyback (about 7.7%). Galeri24 is now Rp133,000 cheaper than Antam per gram and UBS Rp110,000 cheaper. Galeri24’s buyback is even Rp8,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook untuk Investor Rupiah', en: 'A Playbook for Rupiah Investors' },
        paragraphs: [
          {
            id: 'Ada dua skenario. Jika Fed menaikkan 25 bps tetapi memberi sinyal lebih hati-hati, atau CPI melunak, emas bisa mencoba menembus $3.800. Jika Fed atau CPI terdengar lebih keras, area $3.740 dan $3.700 menjadi ujian pertama, dan $3.600 kembali relevan bila keduanya jebol.',
            en: 'There are two scenarios. If the Fed hikes 25 bps but signals more caution, or CPI cools, gold could try to break above $3,800. If the Fed or CPI sounds tougher, the $3,740 and $3,700 areas are the first test, and $3,600 comes back into play if both give way.',
          },
          {
            id: 'Karena harga Antam baru bergerak mengikuti pasar global pada hari kerja, pekan dengan dua data besar seperti ini cocok untuk cicilan rutin (DCA) ketimbang pembelian sekaligus. Bandingkan juga spread antarmerek sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'Because Antam’s prices follow global markets on working days, a week with two big events like this suits regular instalments (DCA) better than a lump-sum purchase. Compare spreads across brands before buying, too. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Bearish Wall Street hampir hilang, tetapi keputusan Fed dan CPI pekan depan yang akan menentukan apakah $3.800 bisa ditembus.',
      en: 'Wall Street’s bears have nearly vanished, but next week’s Fed decision and CPI will decide whether $3,800 can be broken.',
    },
    callout: 'rates',
    image: withBase('/article-gold-fed-week-3800.png'),
    publishedAt: Date.parse('2026-12-06T03:15:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Wall Street abandons bearish bias after gold flirts with $3,800, Main Street reclaims bullish belief ahead of the Fed', url: 'https://www.kitco.com/news/article/2026-12-04/wall-street-abandons-bearish-bias-after-gold-flirts-3800-main-street' },
      { title: 'Kitco: Gold price bounce from near session lows after U.S. economy lost 6k jobs in November', url: 'https://www.kitco.com/news/article/2026-12-04/gold-price-bounce-near-session-lows-after-us-economy-lost-6k-jobs-november' },
      { title: 'Trading Economics: Gold', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kumparan: Harga Emas dalam Sepekan: Antam Naik Rp 21 Ribu, Galeri24 Melesat Rp 35 Ribu', url: 'https://kumparan.com/kumparanbisnis/harga-emas-dalam-sepekan-antam-naik-rp-21-ribu-galeri24-melesat-rp-35-ribu-28i4Uq1u0Bn' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-near-3800-payrolls-contract-antam-2540000',
    category: 'macro',
    title: {
      id: 'Payrolls Minus 6.000, Emas Mendekati $3.800 dan Antam Naik ke Rp2.540.000',
      en: 'Payrolls Shrink by 6,000 as Gold Nears $3,800 and Antam Rises to Rp2,540,000',
    },
    excerpt: {
      id: 'Lapangan kerja AS turun 6.000 pada November, jauh dari perkiraan naik sekitar 90.000. Emas sempat jatuh ke $3.630 lalu ditutup naik 1,69% ke $3.797, meski Fed masih hampir pasti menaikkan suku bunga pekan depan. Antam 1 gram naik Rp15.000 ke Rp2.540.000, buyback naik Rp35.000, dan spread menyempit ke 11,1%.',
      en: 'US employment fell by 6,000 in November, far from the roughly 90,000 gain expected. Gold briefly fell to $3,630, then closed up 1.69% at $3,797, even though the Fed is still almost certain to hike next week. Antam’s 1-gram bar rose Rp15,000 to Rp2,540,000, buyback rose Rp35,000, and the spread narrowed to 11.1%.',
    },
    sections: [
      {
        heading: { id: 'Payrolls Berkontraksi, Emas Berbalik Naik', en: 'Payrolls Contract and Gold Turns Higher' },
        paragraphs: [
          {
            id: 'Nonfarm payrolls AS turun 6.000 pada November, kontraksi pertama sejak Agustus. Pasar memperkirakan kenaikan sekitar 90.000. Angka Oktober juga dipangkas 21.000 ke 144.000, dan upah per jam hanya naik 0,2% ke $38,10, di bawah perkiraan 0,3%. Tingkat pengangguran justru turun ke 4,0% dari 4,1%.',
            en: 'US nonfarm payrolls fell by 6,000 in November, the first contraction since August. Markets had expected a gain of about 90,000. October was also cut by 21,000 to 144,000, and hourly wages rose just 0.2% to $38.10, below the 0.3% forecast. The unemployment rate actually fell to 4.0% from 4.1%.',
          },
          {
            id: 'Reaksi emas tidak lurus. Harga sempat jatuh ke $3.630, dan Kitco mencatat spot di $3.693,20 pada siang hari waktu AS. Namun emas berbalik naik: Trading Economics mencatat penutupan naik 1,69% ke $3.797, dan emas berjangka mencatat kenaikan mingguan sekitar 3%.',
            en: 'Gold’s reaction was not a straight line. The price briefly fell to $3,630, and Kitco showed spot at $3,693.20 around midday US time. But gold turned higher: Trading Economics shows a close up 1.69% at $3,797, and gold futures posted a weekly gain of about 3%.',
          },
        ],
      },
      {
        heading: { id: 'Fed Tetap Naik, tapi Ruangnya Menyempit', en: 'The Fed Still Hikes, but Its Room Narrows' },
        paragraphs: [
          {
            id: 'Data lemah tidak mengubah taruhan utama. CME FedWatch masih memperhitungkan sekitar 95% peluang kenaikan 25 bps pada rapat Fed pekan depan, dan sekitar 5% untuk 50 bps. Yang berubah adalah arah setelahnya: pertumbuhan kerja yang melambat dan upah yang melunak memberi Fed alasan untuk tidak terlalu agresif.',
            en: 'The weak data did not change the main bet. CME FedWatch still prices about a 95% chance of a 25 bp hike at next week’s Fed meeting, and about 5% for 50 bps. What changed is the path after that: slower job growth and softer wages give the Fed a reason not to be too aggressive.',
          },
          {
            id: 'Pasar obligasi dan dolar ikut bergerak. Yield Treasury 10 tahun turun 9 bps ke 5%, dan indeks dolar melemah 0,23% ke 104,81. Bagi emas yang tidak memberi bunga, yield dan dolar yang lebih rendah berarti biaya peluang memegangnya sedikit berkurang.',
            en: 'Bonds and the dollar moved too. The 10-year Treasury yield fell 9 bps to 5%, and the dollar index slipped 0.23% to 104.81. For gold, which pays no interest, lower yields and a weaker dollar slightly reduce the opportunity cost of holding it.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Penting', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Kenaikan pekan ini belum menghapus tren turun. Emas masih turun sekitar 7,1% dalam sebulan dan sekitar 32% di bawah rekor $5.608 pada Januari. Resistance pertama ada di $3.800, lalu $3.870 (low 30 Oktober), $3.955 (rata-rata 50 hari) dan $4.000.',
            en: 'This week’s gain has not erased the downtrend. Gold is still down about 7.1% on the month and about 32% below its $5,608 January record. First resistance is at $3,800, then $3,870 (the October 30 low), $3,955 (the 50-day average) and $4,000.',
          },
          {
            id: 'Di bawah, support ada di $3.630 (low Jumat), $3.570 (low 2 Desember) dan $3.421 (low 25 November). Terri-Leigh Bennett dari CMS Prime menilai selama $3.700 bertahan, penurunan kemungkinan dibeli. Pekan depan, keputusan Fed dan data inflasi konsumen AS akan menguji apakah pantulan ini berlanjut.',
            en: 'Below, support sits at $3,630 (Friday’s low), $3,570 (the December 2 low) and $3,421 (the November 25 low). CMS Prime’s Terri-Leigh Bennett says that as long as $3,700 holds, dips are likely to be bought. Next week, the Fed decision and US consumer inflation data will test whether this bounce continues.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Dua Hari, Spread Makin Sempit', en: 'Antam Rises for a Second Day as the Spread Narrows' },
        paragraphs: [
          {
            id: 'Logam Mulia menaikkan Antam 1 gram Rp15.000 ke Rp2.540.000 pada Sabtu pukul 07.18 WIB. Buyback naik lebih besar, Rp35.000, ke Rp2.259.000 per gram. Spread menyempit ke Rp281.000, sekitar 11,1%, dari Rp301.000 atau 11,9% sehari sebelumnya.',
            en: 'Logam Mulia raised Antam’s 1-gram bar by Rp15,000 to Rp2,540,000 at 07:18 WIB on Saturday. Buyback rose more, by Rp35,000, to Rp2,259,000 per gram. The spread narrowed to Rp281,000, about 11.1%, from Rp301,000 or 11.9% a day earlier.',
          },
          {
            id: 'Merek lain juga naik. Galeri24 naik Rp22.000 ke Rp2.385.000 dengan buyback Rp2.247.000 (spread sekitar 5,8%), dan UBS naik Rp21.000 ke Rp2.408.000 dengan buyback Rp2.223.000 (sekitar 7,7%). Galeri24 masih Rp155.000 lebih murah dari Antam per gram, dan UBS Rp132.000 lebih murah.',
            en: 'Other brands rose too. Galeri24 rose Rp22,000 to Rp2,385,000 with a Rp2,247,000 buyback (a spread of about 5.8%), and UBS rose Rp21,000 to Rp2,408,000 with a Rp2,223,000 buyback (about 7.7%). Galeri24 is still Rp155,000 cheaper than Antam per gram, and UBS Rp132,000 cheaper.',
          },
        ],
      },
      {
        heading: { id: 'Playbook untuk Investor Rupiah', en: 'A Playbook for Rupiah Investors' },
        paragraphs: [
          {
            id: 'Ada dua skenario untuk pekan depan. Jika Fed menaikkan 25 bps tetapi memberi sinyal lebih hati-hati, emas bisa menguji $3.800 hingga $3.870. Jika Fed atau data inflasi terdengar lebih keras, area $3.630 dan $3.570 kembali relevan.',
            en: 'There are two scenarios for next week. If the Fed hikes 25 bps but signals more caution, gold could test $3,800 to $3,870. If the Fed or the inflation data sounds tougher, the $3,630 and $3,570 areas come back into play.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) mengurangi risiko membeli tepat sebelum keputusan Fed, dan spread Antam yang menyempit ke 11,1% sedikit memperbaiki titik impas. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) reduce the risk of buying just before the Fed decision, and Antam’s spread narrowing to 11.1% slightly improves the break-even point. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Payrolls yang lemah tidak menghentikan kenaikan Fed pekan depan, tetapi membuat pasar ragu Fed bisa terus menaikkan suku bunga.',
      en: 'Weak payrolls won’t stop next week’s Fed hike, but they make markets doubt the Fed can keep raising rates.',
    },
    callout: 'rates',
    image: withBase('/article-gold-payrolls-contract-3800.png'),
    publishedAt: Date.parse('2026-12-05T03:25:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold price bounce from near session lows after U.S. economy lost 6k jobs in November', url: 'https://www.kitco.com/news/article/2026-12-04/gold-price-bounce-near-session-lows-after-us-economy-lost-6k-jobs-november' },
      { title: 'Trading Economics: Gold', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'TMGM (FXStreet): Gold rallies as US payrolls shrink, Fed hawkish bets unchanged', url: 'https://www.tmgm.com/en-eu/analysis/market-news/article/gold-rallies-as-us-payrolls-shrink-fed-hawkish-bets-unchanged-202612041727' },
      { title: 'GoldPrice.org: Gold rebounds as weak jobs report complicates Fed outlook', url: 'https://goldprice.org/news/gold-rebounds-weak-jobs-report-complicates-fed-outlook' },
      { title: 'Surabaya Inside: Harga Emas Hari Ini, 5 Desember 2026: Antam Naik Rp15 Ribu per Gram', url: 'https://www.surabayainside.com/47305/harga-emas-hari-ini-5-desember-2026-antam-naik-rp15-ribu-per-gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-tops-3700-ism-crypto-selloff-antam-buyback-jumps',
    category: 'market',
    title: {
      id: 'Emas Tembus $3.700 Usai ISM dan Aksi Jual Kripto, Buyback Antam Melonjak Rp53.000',
      en: 'Gold Tops $3,700 After ISM and a Crypto Sell-Off as Antam’s Buyback Jumps Rp53,000',
    },
    excerpt: {
      id: 'Emas naik hampir 3% ke sekitar $3.765, tertinggi sejak 18 November, didorong ISM jasa yang kuat dan pelarian dana dari kripto. Namun Fed tetap diperkirakan menaikkan suku bunga pekan depan dan payrolls jadi penentu. Antam 1 gram naik Rp20.000 ke Rp2.525.000, buyback melonjak Rp53.000, dan spread menyempit ke 11,9%.',
      en: 'Gold rose almost 3% to about $3,765, its highest since November 18, helped by strong ISM services data and money fleeing crypto. But the Fed is still expected to hike next week and payrolls will decide. Antam’s 1-gram bar rose Rp20,000 to Rp2,525,000, buyback jumped Rp53,000, and the spread narrowed to 11.9%.',
    },
    sections: [
      {
        heading: { id: 'ISM Kuat dan Kripto Jatuh, Emas Melonjak', en: 'Strong ISM and a Crypto Slide Lift Gold' },
        paragraphs: [
          {
            id: 'ISM jasa AS naik ke 55,8 pada November dari 54,5, di atas perkiraan yang stagnan. Aktivitas bisnis naik ke 59,4 dan pesanan baru ke 61,9, tetapi indeks ketenagakerjaan turun ke 48,9, kembali ke zona kontraksi. Kitco mencatat spot emas naik 2,90% ke $3.764,79 pada Kamis.',
            en: 'The US ISM services index rose to 55.8 in November from 54.5, above a flat forecast. Business activity rose to 59.4 and new orders to 61.9, but the employment index fell to 48.9, back in contraction. Kitco shows spot gold up 2.90% at $3,764.79 on Thursday.',
          },
          {
            id: 'Menurut Reuters, bitcoin jatuh ke level terendah dua tahun dan nilai pasar kripto global turun di bawah $2 triliun. Phillip Streible dari Blue Line Futures menyebut ada rotasi dana dari kripto ke aset keras. Emas mencapai level tertinggi sejak 18 November.',
            en: 'According to Reuters, bitcoin fell to a two-year low and the global crypto market value dropped below $2 trillion. Blue Line Futures’ Phillip Streible described a rotation of funds out of crypto into hard assets. Gold reached its highest level since November 18.',
          },
        ],
      },
      {
        heading: { id: 'Fed Tetap Hawkish', en: 'The Fed Is Still Hawkish' },
        paragraphs: [
          {
            id: 'Lonjakan emas belum mengubah arah Fed. Trading Economics mencatat pasar sudah memperhitungkan kenaikan suku bunga 25 bps pada rapat pekan depan. Klaim pengangguran turun ke 181.000, terendah sejak 1969, tanda pasar kerja yang masih ketat.',
            en: 'Gold’s jump has not changed the Fed’s direction. Trading Economics shows markets have priced in a 25 bp hike at next week’s meeting. Jobless claims fell to 181,000, the lowest since 1969, a sign that the labour market is still tight.',
          },
          {
            id: 'Yield 10 tahun AS bertahan di sekitar 5,08% dan indeks dolar di 105,09. Bart Melek dari TD Securities menilai minyak yang turun dan data kerja yang lebih lemah memberi Fed ruang untuk tidak lebih agresif dari yang sudah diperkirakan. Itu yang menopang emas, bukan ekspektasi pemangkasan.',
            en: 'The US 10-year yield is holding around 5.08% and the dollar index is at 105.09. TD Securities’ Bart Melek says lower oil and weaker hiring give the Fed room not to be more aggressive than already priced. That is what supports gold, not expectations of a cut.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Pada Jumat pagi, Trading Economics mencatat emas terkoreksi 0,70% ke $3.707,76. Emas masih turun sekitar 9,3% dalam sebulan dan sekitar 33,9% di bawah rekor $5.608 pada Januari. Kenaikan Kamis sempat menembus $3.720, level yang sebelumnya disebut Fawad Razaqzada dari FOREX.com perlu dipertahankan.',
            en: 'On Friday morning, Trading Economics shows gold down 0.70% at $3,707.76. Gold is still down about 9.3% on the month and about 33.9% below its $5,608 January record. Thursday’s rally briefly broke $3,720, the level FOREX.com’s Fawad Razaqzada had said gold needs to hold.',
          },
          {
            id: 'David Morrison dari Trade Nation menyebut $3.800 sebagai target naik berikutnya, dan emas perlu menembus serta bertahan di atas $4.000 untuk menarik pembeli. Di bawah, $3.600 dan $3.500 tetap menjadi support. Payrolls November rilis Jumat malam WIB, lalu rapat Fed 8–9 Desember.',
            en: 'Trade Nation’s David Morrison names $3,800 as the next upside target, and says gold needs to break and hold above $4,000 to draw in buyers. Below, $3,600 and $3,500 remain support. November payrolls come out on Friday evening WIB, then the Fed meets on December 8–9.',
          },
        ],
      },
      {
        heading: { id: 'Buyback Antam Naik Lebih Kencang', en: 'Antam’s Buyback Rises Faster' },
        paragraphs: [
          {
            id: 'Menurut Logam Mulia yang dikutip Liputan6 dan Bloomberg Technoz, Antam 1 gram naik Rp20.000 ke Rp2.525.000 pada Jumat. Buyback melonjak Rp53.000 ke Rp2.224.000 per gram. Spread menyempit dari Rp334.000 menjadi Rp301.000, atau sekitar 11,9% dari harga jual.',
            en: 'According to Logam Mulia as quoted by Liputan6 and Bloomberg Technoz, Antam’s 1-gram bar rose Rp20,000 to Rp2,525,000 on Friday. Buyback jumped Rp53,000 to Rp2,224,000 per gram. The spread narrowed from Rp334,000 to Rp301,000, or about 11.9% of the selling price.',
          },
          {
            id: 'Galeri24 dijual Rp2.363.000 dengan buyback Rp2.227.000, spread Rp136.000 atau sekitar 5,8%. UBS dijual Rp2.387.000 dengan buyback Rp2.203.000, spread sekitar 7,7%. Galeri24 Rp162.000 lebih murah dari Antam, dan selisih buyback keduanya tinggal Rp3.000.',
            en: 'Galeri24 sells at Rp2,363,000 with a Rp2,227,000 buyback, a spread of Rp136,000, or about 5.8%. UBS sells at Rp2,387,000 with a Rp2,203,000 buyback, a spread of about 7.7%. Galeri24 is Rp162,000 cheaper than Antam, and the gap between their buybacks is now just Rp3,000.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Menunggu Payrolls', en: 'Playbook: Waiting for Payrolls' },
        paragraphs: [
          {
            id: 'Skenario pertama: payrolls lemah memperkuat pandangan bahwa Fed tidak perlu lebih agresif, dan emas menguji $3.800. Skenario kedua: payrolls kuat, sejalan dengan klaim pengangguran yang rendah, menekan emas kembali ke $3.600. Di latar belakang, bank sentral tetap membeli: bank sentral Polandia mencatat 700 ton emas pada akhir November.',
            en: 'Scenario one: weak payrolls reinforce the view that the Fed need not be more aggressive, and gold tests $3,800. Scenario two: strong payrolls, in line with low jobless claims, push gold back to $3,600. In the background, central banks are still buyers: Poland’s central bank reported 700 tonnes of gold at the end of November.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) mengurangi risiko membeli tepat sebelum data besar, dan spread Antam yang menyempit ke 11,9% sedikit memperbaiki titik impas. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) reduce the risk of buying just before a big data release, and Antam’s spread narrowing to 11.9% slightly improves the break-even point. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas naik karena dana keluar dari kripto dan Fed tidak perlu lebih agresif, bukan karena pasar mengharapkan pemangkasan.',
      en: 'Gold rose because money left crypto and the Fed need not get more aggressive, not because markets expect a cut.',
    },
    callout: 'rates',
    image: withBase('/article-gold-ism-crypto-3700.png'),
    publishedAt: Date.parse('2026-12-04T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold rises to $3,765/oz after ISM Services PMI improves to 55.8 in November', url: 'https://www.kitco.com/news/article/2026-12-03/gold-rises-3765oz-after-ism-services-pmi-improves-558-november' },
      { title: 'Korea Times (Reuters): Gold rallies to over 2-week high on softer Fed rate outlook, crypto sell-off', url: 'https://www.koreatimes.co.kr/world/20261204/gold-rallies-to-over-2-week-high-on-softer-fed-rate-outlook-crypto-sell-off' },
      { title: 'Stock Analysis: Gold rises 2.7% to a two-week high as investors move from bitcoin into bullion', url: 'https://stockanalysis.com/news/gold-two-week-high-bitcoin-selloff/' },
      { title: 'Trading Economics: Gold', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Trading Economics: United States 10-Year Bond Yield', url: 'https://tradingeconomics.com/united-states/government-bond-yield' },
      { title: 'Kitco: Gold risks falling into the low $3,000s as hawkish Fed fuels U.S. dollar rally - Analysts', url: 'https://www.kitco.com/news/article/2026-12-02/gold-risks-falling-low-3000s-hawkish-fed-fuels-us-dollar-rally-analysts' },
      { title: 'Liputan6: Harga Emas Antam 4 Desember 2026 Terbang Rp 20 Ribu', url: 'https://www.liputan6.com/bisnis/read/8348120/harga-emas-antam-4-desember-2026-terbang-rp-20-ribu-cek-rincian-di-sini' },
      { title: 'Bloomberg Technoz: Harga Emas Antam Hari Ini Melonjak, Buyback Lebih Nanjak', url: 'https://www.bloombergtechnoz.com/detail-news/129698/harga-emas-antam-hari-ini-melonjak-buyback-lebih-nanjak' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-bounces-3650-adp-miss-antam-buyback-up',
    category: 'market',
    title: {
      id: 'Emas Memantul ke $3.650 Usai ADP Meleset, Buyback Antam Naik Rp25.000',
      en: 'Gold Bounces to $3,650 After an ADP Miss as Antam’s Buyback Rises Rp25,000',
    },
    excerpt: {
      id: 'Data ADP yang sedikit di bawah perkiraan mengangkat emas lebih dari 1% ke sekitar $3.650. Namun yield 10 tahun AS di 5,08% dan dolar di level tertinggi 21 bulan masih menahan. Antam 1 gram naik Rp10.000 ke Rp2.505.000, buyback naik Rp25.000, dan spread menyempit ke 13,3%.',
      en: 'ADP data that came in slightly below forecast lifted gold more than 1% to about $3,650. But the US 10-year yield at 5.08% and the dollar at a 21-month high are still holding it back. Antam’s 1-gram bar rose Rp10,000 to Rp2,505,000, buyback rose Rp25,000, and the spread narrowed to 13.3%.',
    },
    sections: [
      {
        heading: { id: 'ADP Sedikit Meleset, Emas Memantul', en: 'ADP Misses Slightly and Gold Bounces' },
        paragraphs: [
          {
            id: 'ADP melaporkan sektor swasta AS menambah 76.000 pekerjaan pada November, sedikit di bawah perkiraan 80.000. Angka Oktober juga direvisi turun ke 67.000 dari 86.000. Kitco mencatat spot emas naik lebih dari 1% ke $3.645,50 setelah data tersebut.',
            en: 'ADP reported that the US private sector added 76,000 jobs in November, slightly below the 80,000 forecast. October’s figure was also revised down to 67,000 from 86,000. Kitco shows spot gold up more than 1% at $3,645.50 after the release.',
          },
          {
            id: 'Pada Kamis pagi, Trading Economics mencatat emas di $3.664,69, naik 0,11% dari penutupan sebelumnya $3.660,69. Pantulan ini datang dari area $3.600, yang menurut Kitco masih menjadi support penting.',
            en: 'On Thursday morning, Trading Economics shows gold at $3,664.69, up 0.11% from the previous close of $3,660.69. The bounce came from the $3,600 area, which Kitco says remains important support.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Pantulan Belum Cukup', en: 'Why the Bounce Is Not Enough' },
        paragraphs: [
          {
            id: 'Data kerja yang sedikit lebih lemah belum mengubah arah Fed. Trading Economics mencatat pasar memberi peluang 91% untuk kenaikan suku bunga 25 bps bulan ini dan 9% untuk kenaikan 50 bps. Menurut FedWatch yang dikutip Trading Economics, peluang kenaikan lagi pada Januari di atas 70%.',
            en: 'Slightly weaker jobs data has not changed the Fed’s direction. Trading Economics shows markets putting a 91% probability on a 25 bp hike this month and 9% on a 50 bp hike. According to FedWatch as quoted by Trading Economics, the odds of another hike in January are above 70%.',
          },
          {
            id: 'Yield 10 tahun AS naik ke 5,08%, dekat level tertinggi dua pekan, dan indeks dolar sekitar 104,97, tertinggi dalam 21 bulan. Yield tinggi menambah biaya peluang memegang emas, dan dolar kuat membuat emas lebih mahal bagi pembeli di luar AS.',
            en: 'The US 10-year yield rose to 5.08%, near a two-week high, and the dollar index is around 104.97, a 21-month high. High yields add to the opportunity cost of holding gold, and a strong dollar makes gold more expensive for buyers outside the US.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Emas masih turun sekitar 9,7% dalam sebulan dan sekitar 34,7% di bawah rekor $5.608 pada Januari. Alex Kuptsikevich dari FxPro menyebut penurunan November sebagai yang terburuk sejak 2016. Fawad Razaqzada dari FOREX.com menilai emas perlu bertahan di atas $3.720 untuk memperbaiki gambaran teknis.',
            en: 'Gold is still down about 9.7% on the month and about 34.7% below its $5,608 January record. FxPro’s Alex Kuptsikevich calls November’s drop the worst since 2016. FOREX.com’s Fawad Razaqzada says gold needs to hold above $3,720 to improve its technical picture.',
          },
          {
            id: 'Di bawah, Razaqzada menyebut $3.500 sebagai garis batas; bila jebol, emas bisa menuju kisaran $3.000-an bawah. Agenda berikutnya: ISM jasa dan klaim pengangguran pada Kamis, nonfarm payrolls November pada Jumat dengan perkiraan 90.000, lalu rapat Fed 8–9 Desember.',
            en: 'Below, Razaqzada calls $3,500 the line in the sand; a break could expose the low $3,000s. Next on the calendar: ISM services and jobless claims on Thursday, November nonfarm payrolls on Friday with 90,000 expected, then the Fed meeting on December 8–9.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik, Spread Menyempit', en: 'Antam Rises and the Spread Narrows' },
        paragraphs: [
          {
            id: 'Menurut Logam Mulia yang dikutip detik, Antam 1 gram naik Rp10.000 ke Rp2.505.000 pada Kamis. Buyback naik lebih kencang, Rp25.000 ke Rp2.171.000 per gram. Spread menyempit ke Rp334.000, atau sekitar 13,3% dari harga jual.',
            en: 'According to Logam Mulia as quoted by detik, Antam’s 1-gram bar rose Rp10,000 to Rp2,505,000 on Thursday. Buyback rose faster, by Rp25,000 to Rp2,171,000 per gram. The spread narrowed to Rp334,000, or about 13.3% of the selling price.',
          },
          {
            id: 'Galeri24 dijual Rp2.351.000 dengan buyback Rp2.215.000, spread Rp136.000 atau sekitar 5,8%. UBS dijual Rp2.373.000 dengan buyback Rp2.191.000, spread sekitar 7,7%. Galeri24 Rp154.000 lebih murah dari Antam dan buyback-nya Rp44.000 lebih tinggi, tetapi buyback itu berlaku di Pegadaian/Galeri24, bukan di butik Antam.',
            en: 'Galeri24 sells at Rp2,351,000 with a Rp2,215,000 buyback, a spread of Rp136,000, or about 5.8%. UBS sells at Rp2,373,000 with a Rp2,191,000 buyback, a spread of about 7.7%. Galeri24 is Rp154,000 cheaper than Antam and its buyback is Rp44,000 higher, but that buyback applies at Pegadaian/Galeri24, not at Antam boutiques.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Payrolls Jadi Penentu', en: 'Playbook: Payrolls Will Decide' },
        paragraphs: [
          {
            id: 'Skenario pertama: payrolls di bawah perkiraan meredam taruhan kenaikan Januari, dan emas mencoba menembus $3.720. Skenario kedua: payrolls di sekitar 90.000 atau lebih, seperti diingatkan Razaqzada, bisa memperkuat ekspektasi kenaikan Januari dan menekan emas kembali ke $3.600 atau $3.500.',
            en: 'Scenario one: payrolls below forecast dampen bets on a January hike, and gold tries to break $3,720. Scenario two: payrolls around 90,000 or higher, as Razaqzada warns, could firm up expectations of a January hike and push gold back to $3,600 or $3,500.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) mengurangi risiko membeli tepat sebelum data besar, dan buyback yang naik lebih cepat dari harga jual sedikit memperbaiki titik impas Antam. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) reduce the risk of buying just before a big data release, and a buyback rising faster than the selling price slightly improves Antam’s break-even point. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'ADP memberi emas napas, tetapi yield 5% dan dolar terkuat dalam 21 bulan belum memberi jalan.',
      en: 'ADP gave gold some breathing room, but 5% yields and the strongest dollar in 21 months have not cleared the way.',
    },
    callout: 'rates',
    image: withBase('/article-gold-adp-bounce-3650.png'),
    publishedAt: Date.parse('2026-12-03T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold prices trading near session highs as ADP says 76k jobs created in November', url: 'https://www.kitco.com/news/article/2026-12-02/gold-prices-trading-near-session-highs-adp-says-76k-jobs-created-november' },
      { title: 'Kitco: Gold risks falling into the low $3,000s as hawkish Fed fuels U.S. dollar rally - Analysts', url: 'https://www.kitco.com/news/article/2026-12-02/gold-risks-falling-low-3000s-hawkish-fed-fuels-us-dollar-rally-analysts' },
      { title: 'Trading Economics: Gold Eases as Traders Await US Jobs Report', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Trading Economics: US 10-Year Yield Holds Above 5%', url: 'https://tradingeconomics.com/united-states/government-bond-yield' },
      { title: 'detik: Harga Emas Antam Hari Ini Naik, Buyback Lompat Rp 25.000', url: 'https://finance.detik.com/berita-ekonomi-bisnis/d-8780979/harga-emas-antam-hari-ini-naik-buyback-lompat-rp-25-000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-extends-rebound-3660-antam-buyback-jumps',
    category: 'market',
    title: {
      id: 'Emas Lanjut Naik ke $3.660, Buyback Antam Melonjak Rp17.000',
      en: 'Gold Extends Its Rebound to $3,660 as Antam’s Buyback Jumps Rp17,000',
    },
    excerpt: {
      id: 'Emas membuka pekan payrolls dengan naik 0,51% ke $3.662, didorong reli saham teknologi. Namun Fed hampir pasti menaikkan suku bunga pada Desember dan yield 10 tahun bertahan di 4,94%. Antam 1 gram naik Rp5.000 ke Rp2.519.000, sementara buyback naik lebih kencang sehingga spread menyempit ke 13,1%.',
      en: 'Gold opened payrolls week up 0.51% at $3,662, helped by a rally in tech stocks. But a December Fed hike is near-certain and the 10-year yield is holding at 4.94%. Antam’s 1-gram bar rose Rp5,000 to Rp2,519,000, while buyback rose faster, narrowing the spread to 13.1%.',
    },
    sections: [
      {
        heading: { id: 'Pantulan Berlanjut di Awal Pekan', en: 'The Rebound Carries into the New Week' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas naik 0,51% ke $3.662,54 pada Senin, 30 November, dari penutupan Jumat di $3.644,05. Kenaikan ini melanjutkan pantulan Jumat, ketika Kitco mencatat spot emas naik 2,45% ke sekitar $3.653 dengan rentang harian $3.569,60 sampai $3.686.',
            en: 'Trading Economics shows gold up 0.51% at $3,662.54 on Monday, November 30, from Friday’s close of $3,644.05. The gain extends Friday’s rebound, when Kitco recorded spot gold up 2.45% at about $3,653 with a daily range of $3,569.60 to $3,686.',
          },
          {
            id: 'Menurut Trading Economics, reli saham teknologi dan AI meredakan tekanan likuiditas yang sempat memaksa investor menjual logam mulia. Dari low pekan lalu di $3.426,35, level terendah sejak Agustus 2025, emas kini sudah naik sekitar 6,9%.',
            en: 'According to Trading Economics, a rally in tech and AI stocks eased the liquidity pressure that had pushed investors to sell precious metals. From last week’s low of $3,426.35, the lowest since August 2025, gold is now up about 6.9%.',
          },
        ],
      },
      {
        heading: { id: 'Fed dan Yield Masih Menahan', en: 'The Fed and Yields Still Hold It Back' },
        paragraphs: [
          {
            id: 'Pantulan ini belum mengubah latar suku bunga. Trading Economics menyebut pasar sudah sepenuhnya memperhitungkan kenaikan suku bunga Fed 25 bps pada rapat Desember, dan memberi peluang sekitar 68% untuk kenaikan 50 bps pada Januari. Kitco mencatat rapat Fed dijadwalkan pada 8–9 Desember.',
            en: 'The bounce has not changed the rate backdrop. Trading Economics says markets have fully priced in a 25 bp Fed hike at the December meeting and put about a 68% probability on a 50 bp hike in January. Kitco notes the Fed meeting is scheduled for December 8–9.',
          },
          {
            id: 'Yield 10 tahun AS bertahan di 4,94% pada Senin, dengan yield 2 tahun di 4,72% dan 30 tahun di 5,32%. Data terakhir juga belum mendukung jeda: PCE Oktober naik 3,8% secara tahunan, inti 3,3%, dan PDB kuartal III direvisi ke 4,3%. Suku bunga tinggi menambah biaya peluang memegang emas yang tidak memberi bunga.',
            en: 'The US 10-year yield held at 4.94% on Monday, with the 2-year at 4.72% and the 30-year at 5.32%. Recent data also does not support a pause: October PCE rose 3.8% year on year, core 3.3%, and Q3 GDP was revised to 4.3%. High rates add to the opportunity cost of holding gold, which pays no interest.',
          },
        ],
      },
      {
        heading: { id: 'Level dan Agenda Pekan Payrolls', en: 'Levels and the Payrolls Week Calendar' },
        paragraphs: [
          {
            id: 'Kitco memetakan resistance di $3.697, lalu target $3.780–$3.800 bila tembus. Di bawah, support ada di $3.595 lalu $3.520. Marc Chandler dari Bannockburn melihat resistance terdekat di $3.700–$3.705. Emas masih sekitar 34,7% di bawah rekor $5.608 pada Januari dan turun sekitar 7,2% dalam sebulan.',
            en: 'Kitco maps resistance at $3,697, then a $3,780–$3,800 target on a break. Below, support sits at $3,595, then $3,520. Bannockburn’s Marc Chandler sees nearest resistance at $3,700–$3,705. Gold is still about 34.7% below its $5,608 January record and down about 7.2% on the month.',
          },
          {
            id: 'Agenda data AS padat: Chicago PMI pada Senin, ISM manufaktur dan JOLTS pada Selasa, ADP pada Rabu, klaim pengangguran dan ISM jasa pada Kamis, lalu nonfarm payrolls November pada Jumat, 4 Desember. Data kerja yang kuat bisa memperkuat taruhan kenaikan 50 bps pada Januari.',
            en: 'The US data calendar is busy: Chicago PMI on Monday, ISM manufacturing and JOLTS on Tuesday, ADP on Wednesday, jobless claims and ISM services on Thursday, then November nonfarm payrolls on Friday, December 4. Strong jobs data could reinforce bets on a 50 bp hike in January.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik, Buyback Naik Lebih Kencang', en: 'Antam Rises, Buyback Rises Faster' },
        paragraphs: [
          {
            id: 'Menurut Logam Mulia yang dikutip Investor.id, Antam 1 gram naik Rp5.000 ke Rp2.519.000 pada Senin. Buyback naik lebih kencang, Rp17.000 ke Rp2.188.000 per gram. Akibatnya spread menyempit dari Rp343.000 ke Rp331.000, atau sekitar 13,1% dari harga jual.',
            en: 'According to Logam Mulia as quoted by Investor.id, Antam’s 1-gram bar rose Rp5,000 to Rp2,519,000 on Monday. Buyback rose faster, by Rp17,000 to Rp2,188,000 per gram. As a result, the spread narrowed from Rp343,000 to Rp331,000, or about 13.1% of the selling price.',
          },
          {
            id: 'Galeri24 tetap di Rp2.372.000 dengan buyback Rp2.233.000, spread Rp139.000 atau sekitar 5,9%. UBS tetap di Rp2.395.000 dengan buyback Rp2.208.000, spread sekitar 7,8%. Galeri24 kini Rp147.000 lebih murah dari Antam dan buyback-nya Rp45.000 lebih tinggi, tetapi buyback itu berlaku di Pegadaian/Galeri24, bukan di butik Antam.',
            en: 'Galeri24 held at Rp2,372,000 with a Rp2,233,000 buyback, a spread of Rp139,000, or about 5.9%. UBS held at Rp2,395,000 with a Rp2,208,000 buyback, a spread of about 7.8%. Galeri24 is now Rp147,000 cheaper than Antam and its buyback is Rp45,000 higher, but that buyback applies at Pegadaian/Galeri24, not at Antam boutiques.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Pantulan Belum Jadi Tren', en: 'Playbook: A Bounce Is Not Yet a Trend' },
        paragraphs: [
          {
            id: 'Skenario pertama: data kerja yang melemah meredam taruhan kenaikan 50 bps, dan emas menembus $3.700 menuju zona $3.780–$3.800. Skenario kedua: payrolls yang kuat dan yield yang naik menarik emas kembali ke support $3.595 atau $3.520. Selama Fed masih menaikkan suku bunga, pantulan seperti ini mudah terhenti.',
            en: 'Scenario one: weaker jobs data dampens bets on a 50 bp hike, and gold breaks $3,700 toward the $3,780–$3,800 zone. Scenario two: strong payrolls and rising yields pull gold back to support at $3,595 or $3,520. As long as the Fed is still hiking, bounces like this can stall easily.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) mengurangi risiko membeli tepat sebelum data besar, dan spread yang menyempit sedikit memperbaiki titik impas Antam. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) reduce the risk of buying just before a big data release, and the narrower spread slightly improves Antam’s break-even point. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas naik 6,9% dari low pekan lalu, tetapi Fed belum memberi alasan untuk menyebutnya tren.',
      en: 'Gold is up 6.9% from last week’s low, but the Fed has not yet given a reason to call it a trend.',
    },
    callout: 'rates',
    image: withBase('/article-gold-extends-rebound-3660.png'),
    publishedAt: Date.parse('2026-11-30T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold Extends Gains Amid Equity Rally', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kitco: Gold climbs above $3,650, silver surges as Wall Street rebounds sharply - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-11-27/gold-climbs-above-3650-silver-surges-wall-street-rebounds-sharply-kitco-pm' },
      { title: 'Kitco: Wall Street’s bullish bets tick higher after gold bounces back above $3,600, Main Street maintains bearish bias with payrolls on deck', url: 'https://www.kitco.com/news/article/2026-11-27/wall-streets-bullish-bets-tick-higher-after-gold-bounces-back-above-3600' },
      { title: 'Trading Economics: US 10-Year Treasury yield', url: 'https://tradingeconomics.com/united-states/government-bond-yield' },
      { title: 'Investor.id: Harga Emas Antam (ANTM) Kembali Menanjak, Buyback Lebih Kencang', url: 'https://investor.id/market/463816/harga-emas-antam-antm-kembali-menanjak-buyback-lebih-kencang' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-week-ahead-nfp-survey-split-3650',
    category: 'market',
    title: {
      id: 'Emas Tutup Pekan di $3.650, Analis Terbelah Jelang Data Payrolls',
      en: 'Gold Ends the Week at $3,650 as Analysts Split Ahead of Payrolls',
    },
    excerpt: {
      id: 'Emas bergerak dari $3.426 ke sekitar $3.689 dalam sepekan dan menutup pekan di dekat $3.650. Survei Kitco terbelah, Fed hampir pasti menaikkan suku bunga pada Desember, dan data payrolls Jumat depan menjadi ujian berikutnya. Antam stagnan di Rp2.514.000, sementara Galeri24 dan UBS naik.',
      en: 'Gold moved between $3,426 and about $3,689 this week and ended near $3,650. Kitco’s survey is split, a December Fed hike is near-certain, and next Friday’s payrolls report is the next test. Antam held at Rp2,514,000, while Galeri24 and UBS rose.',
    },
    sections: [
      {
        heading: { id: 'Pekan dengan Rentang Lebar', en: 'A Week with a Wide Range' },
        paragraphs: [
          {
            id: 'Menurut Kitco, emas dibuka pekan ini di $3.532,80, sempat menyentuh $3.689,08 pada Senin, lalu jatuh ke $3.426,35 pada Rabu, level terendah sejak Agustus 2025. Pada Jumat, emas naik kembali dan menutup pekan di sedikit di atas $3.650. Jarak dari low ke high pekan ini sekitar $263, atau sekitar 7,7%.',
            en: 'According to Kitco, gold opened the week at $3,532.80, touched $3,689.08 on Monday, then fell to $3,426.35 on Wednesday, the lowest since August 2025. On Friday, gold climbed back and ended the week just above $3,650. The gap from this week’s low to its high is about $263, or about 7.7%.',
          },
          {
            id: 'Trading Economics mencatat emas naik 2,16% ke $3.644 pada Jumat, dan Journalarta mencatat penutupan $3.652 dengan rentang harian $3.558 sampai $3.685. Meski hijau di akhir pekan, emas masih turun 10,42% dalam sebulan menurut Trading Economics. Pasar tutup akhir pekan dan dibuka lagi Senin, 30 November, pukul 06.00 WIB.',
            en: 'Trading Economics shows gold up 2.16% at $3,644 on Friday, and Journalarta records a $3,652 close with a daily range of $3,558 to $3,685. Despite the green finish, gold is still down 10.42% on the month, according to Trading Economics. The market is closed for the weekend and reopens Monday, November 30, at 6:00 a.m. WIB.',
          },
        ],
      },
      {
        heading: { id: 'Analis Terbelah, Fed Tetap Hawkish', en: 'Analysts Split, the Fed Stays Hawkish' },
        paragraphs: [
          {
            id: 'Survei mingguan Kitco menunjukkan 6 dari 15 analis Wall Street (40%) memperkirakan emas naik pekan depan, 5 (33%) memperkirakan turun, dan 4 (27%) memperkirakan datar. Di Main Street, 43% dari 159 responden memperkirakan turun dan 36% naik. Artinya, pantulan Jumat belum mengubah suasana pasar secara meyakinkan.',
            en: 'Kitco’s weekly survey shows 6 of 15 Wall Street analysts (40%) expect gold to rise next week, 5 (33%) expect a decline and 4 (27%) expect it to trade sideways. On Main Street, 43% of 159 respondents expect a decline and 36% a rise. In other words, Friday’s bounce has not convincingly changed the market mood.',
          },
          {
            id: 'Latar belakangnya tetap ketat. Jefferies, dikutip Kitco, menyebut peluang kenaikan suku bunga Fed 25 bps pada Desember sekitar 97%. Trading Economics mencatat yield 10 tahun AS di dekat 4,94% dan dolar dekat level tertinggi 22 bulan, dengan pasar memperkirakan kenaikan lagi pada awal 2027. Suku bunga yang naik menambah biaya peluang memegang emas.',
            en: 'The backdrop stays tight. Jefferies, quoted by Kitco, puts the odds of a 25 bp Fed hike in December at about 97%. Trading Economics shows the US 10-year yield near 4.94% and the dollar close to a 22-month high, with markets expecting another hike in early 2027. Rising rates add to the opportunity cost of holding gold.',
          },
        ],
      },
      {
        heading: { id: 'Level dan Agenda Pekan Depan', en: 'Levels and Next Week’s Calendar' },
        paragraphs: [
          {
            id: 'Marc Chandler dari Bannockburn melihat resistance terdekat di $3.700–$3.705. Jesse Colombo menilai zona $3.900–$4.100 yang dulu menjadi support kini berubah menjadi resistance, dengan zona support di $3.200–$3.500. Di sisi bearish, Alex Kuptsikevich dari FxPro memperkirakan tren turun bisa berlanjut ke arah $3.300.',
            en: 'Bannockburn’s Marc Chandler sees nearest resistance at $3,700–$3,705. Jesse Colombo says the $3,900–$4,100 zone that used to be support has turned into resistance, with a support zone at $3,200–$3,500. On the bearish side, FxPro’s Alex Kuptsikevich expects the downtrend could extend toward $3,300.',
          },
          {
            id: 'Agenda data AS pekan depan padat: ISM manufaktur dan JOLTS pada Selasa, ADP pada Rabu, klaim pengangguran dan ISM jasa pada Kamis, lalu nonfarm payrolls November dan sentimen awal UMich Desember pada Jumat. Data kerja yang kuat bisa memperkuat ekspektasi kenaikan suku bunga lanjutan pada Januari.',
            en: 'Next week’s US data calendar is busy: ISM manufacturing and JOLTS on Tuesday, ADP on Wednesday, jobless claims and ISM services on Thursday, then November nonfarm payrolls and the preliminary December UMich sentiment on Friday. Strong jobs data could reinforce expectations of a further hike in January.',
          },
        ],
      },
      {
        heading: { id: 'Antam Stagnan, Galeri24 dan UBS Naik', en: 'Antam Holds, Galeri24 and UBS Rise' },
        paragraphs: [
          {
            id: 'Menurut Logam Mulia yang dikutip Liputan6, Antam 1 gram stagnan di Rp2.514.000 pada Minggu, dan buyback tetap Rp2.171.000 per gram. Spread tetap Rp343.000, atau sekitar 13,6% dari harga jual. Artinya, harga Antam belum ikut bergerak setelah pantulan emas dunia pada Jumat.',
            en: 'According to Logam Mulia as quoted by Liputan6, Antam’s 1-gram bar held at Rp2,514,000 on Sunday, and buyback stayed at Rp2,171,000 per gram. The spread remains Rp343,000, or about 13.6% of the selling price. In other words, Antam’s price has not moved after Friday’s rebound in world gold.',
          },
          {
            id: 'Galeri24 naik ke Rp2.372.000 dari Rp2.356.000, dengan buyback Rp2.233.000, sehingga spread-nya Rp139.000 atau sekitar 5,9%. UBS naik ke Rp2.395.000 dari Rp2.378.000, dengan buyback Rp2.208.000, spread sekitar 7,8%. Galeri24 kini Rp142.000 lebih murah dari Antam dan buyback-nya Rp62.000 lebih tinggi, tetapi buyback itu berlaku di Pegadaian/Galeri24, bukan di butik Antam.',
            en: 'Galeri24 rose to Rp2,372,000 from Rp2,356,000, with a Rp2,233,000 buyback, a spread of Rp139,000, or about 5.9%. UBS rose to Rp2,395,000 from Rp2,378,000, with a Rp2,208,000 buyback, a spread of about 7.8%. Galeri24 is now Rp142,000 cheaper than Antam and its buyback is Rp62,000 higher, but that buyback applies at Pegadaian/Galeri24, not at Antam boutiques.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Tunggu Payrolls, Jangan Kejar Pantulan', en: 'Playbook: Wait for Payrolls, Don’t Chase the Bounce' },
        paragraphs: [
          {
            id: 'Skenario pertama: data AS yang lebih lemah dan Fed yang memberi sinyal jeda membuat emas menembus $3.705 dan menguji zona $3.900. Skenario kedua: payrolls yang kuat menghidupkan lagi ekspektasi kenaikan Januari dan menarik emas kembali ke $3.426. Pasar belum memilih arah, dan survei yang terbelah mencerminkan itu.',
            en: 'Scenario one: softer US data and a Fed that signals a pause push gold through $3,705 and toward the $3,900 zone. Scenario two: strong payrolls revive expectations of a January hike and pull gold back toward $3,426. The market has not chosen a direction yet, and the split survey reflects that.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) mengurangi risiko membeli tepat sebelum data besar, dan perbedaan spread antar merek layak dibandingkan sesuai horizon Anda. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) reduce the risk of buying just before a big data release, and the spread differences between brands are worth comparing for your horizon. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Rentang $263 dalam sepekan, dan pasar masih menunggu payrolls untuk memilih arah.',
      en: 'A $263 range in one week, and the market is still waiting for payrolls to choose a direction.',
    },
    callout: 'rates',
    image: withBase('/article-gold-week-ahead-nfp.png'),
    publishedAt: Date.parse('2026-11-29T03:15:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Wall Street’s bullish bets tick higher after gold bounces back above $3,600, Main Street maintains bearish bias with payrolls on deck', url: 'https://www.kitco.com/news/article/2026-11-27/wall-streets-bullish-bets-tick-higher-after-gold-bounces-back-above-3600' },
      { title: 'Kitco: Gold and silver bounce from 15-month lows, but Fed risks loom large', url: 'https://www.kitco.com/news/article/2026-11-27/gold-and-silver-bounce-15-month-lows-fed-risks-loom-large' },
      { title: 'Trading Economics: Gold Trims Gains as Dollar Strength Weighs', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Journalarta: Harga Emas Dunia Hari Ini Sabtu 28 November 2026: US$3.652 per Ons', url: 'https://journalarta.com/news/2026/11/28/harga-emas-dunia-hari-ini-sabtu-28-november-2026-us3652/' },
      { title: 'Liputan6: Cek Harga Terbaru Emas Antam Hari Ini 29 November 2026', url: 'https://www.liputan6.com/bisnis/read/8344603/cek-harga-terbaru-emas-antam-hari-ini-29-november-2026' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebounds-3650-from-15-month-low-antam-spread-narrows',
    category: 'market',
    title: {
      id: 'Emas Memantul ke $3.650 dari Level Terendah 15 Bulan, Spread Antam Menyempit ke 13,6%',
      en: 'Gold Rebounds to $3,650 from a 15-Month Low as Antam’s Spread Narrows to 13.6%',
    },
    excerpt: {
      id: 'Emas naik lebih dari 2% pada Jumat setelah menyentuh level terendah 15 bulan di dekat $3.427. Antam 1 gram naik Rp13.000 ke Rp2.514.000 dan buyback naik ke Rp2.171.000, tetapi Fed yang hampir pasti menaikkan suku bunga pada Desember membuat pantulan ini belum aman.',
      en: 'Gold rose more than 2% on Friday after touching a 15-month low near $3,427. Antam’s 1-gram bar rose Rp13,000 to Rp2,514,000 and buyback rose to Rp2,171,000, but a near-certain Fed hike in December means the bounce is not safe yet.',
    },
    sections: [
      {
        heading: { id: 'Pantulan Tajam Usai Thanksgiving', en: 'A Sharp Post-Thanksgiving Bounce' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas naik 2,16% ke $3.644 pada Jumat, 27 November, dari penutupan sebelumnya $3.567. Journalarta mencatat penutupan di $3.652 dengan rentang harian $3.558 sampai $3.686. Di tengah sesi, emas sempat naik hingga sekitar 3% sebelum memangkas sebagian kenaikan.',
            en: 'Trading Economics shows gold up 2.16% at $3,644 on Friday, November 27, from a previous close of $3,567. Journalarta records a close at $3,652 with a daily range of $3,558 to $3,686. Mid-session, gold rose as much as about 3% before trimming part of the gain.',
          },
          {
            id: 'Pantulan ini datang setelah emas menyentuh level terendah 15 bulan di dekat $3.427 awal pekan. Dari low itu ke penutupan Jumat, emas naik sekitar 6,6%. Ilya Spivak dari Tastylive menyebut short covering menjelang libur besar AS, sementara Trading Economics mencatat permintaan fisik di India dan China ikut membaik.',
            en: 'The bounce came after gold touched a 15-month low near $3,427 earlier in the week. From that low to Friday’s close, gold rose about 6.6%. Tastylive’s Ilya Spivak pointed to short covering ahead of the big US holiday, while Trading Economics notes physical demand in India and China improved.',
          },
        ],
      },
      {
        heading: { id: 'Kenapa Pantulan Ini Belum Cukup', en: 'Why the Bounce Is Not Enough Yet' },
        paragraphs: [
          {
            id: 'Data AS pekan ini tetap panas. Core PCE Oktober naik 3,3% secara tahunan, dan PDB kuartal III direvisi ke 4,3% dari perkiraan awal 3,5%. Trading Economics menyebut pasar memperkirakan kenaikan suku bunga Fed 25 bps pada Desember hampir pasti, dengan kemungkinan kenaikan lagi pada Januari.',
            en: 'US data this week stayed hot. October core PCE rose 3.3% year on year, and Q3 GDP was revised to 4.3% from a first estimate of 3.5%. Trading Economics says markets see a 25 bp Fed hike in December as near-certain, with a possible further hike in January.',
          },
          {
            id: 'Yield obligasi 10 tahun AS di dekat 4,94% dan dolar dekat level tertinggi 22 bulan. Suku bunga yang naik menambah biaya peluang memegang emas yang tidak memberi bunga, dan dolar yang kuat membuat emas lebih mahal bagi pembeli di luar AS. Itulah sebabnya emas memangkas sebagian kenaikannya pada Jumat.',
            en: 'The US 10-year yield is near 4.94% and the dollar is close to a 22-month high. Rising rates add to the opportunity cost of holding gold, which pays no interest, and a strong dollar makes gold dearer for buyers outside the US. That is why gold trimmed part of its gain on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level yang Diamati', en: 'The Big Picture and Levels to Watch' },
        paragraphs: [
          {
            id: 'Meski memantul, emas masih turun sekitar 10,4% dalam sebulan dan sekitar 35% di bawah rekor $5.608 pada Januari. Level terdekat yang diamati adalah high Jumat di dekat $3.686 sebagai resistance, dan low pekan ini di dekat $3.427 sebagai support. Bertahan di atas $3.600 akan menjadi tanda awal bahwa tekanan jual mereda.',
            en: 'Despite the bounce, gold is still down about 10.4% on the month and about 35% below its $5,608 January record. The nearest levels in focus are Friday’s high near $3,686 as resistance and this week’s low near $3,427 as support. Holding above $3,600 would be an early sign that selling pressure is easing.',
          },
          {
            id: 'Pasar emas tutup akhir pekan dan dibuka lagi Senin, 30 November, pukul 06.00 WIB. Trader akan mencermati arah dolar, sinyal Fed menjelang rapat Desember, dan permintaan China. Usulan tarif baru AS 20% atas impor China juga menjadi faktor yang bisa menggerakkan pasar.',
            en: 'The gold market is closed for the weekend and reopens Monday, November 30, at 6:00 a.m. WIB. Traders will watch the dollar, Fed signals ahead of the December meeting, and China demand. A proposed new 20% US tariff on Chinese imports is another factor that could move markets.',
          },
        ],
      },
      {
        heading: { id: 'Antam: Buyback Pulih, Spread Menyempit', en: 'Antam: Buyback Recovers, the Spread Narrows' },
        paragraphs: [
          {
            id: 'Menurut Logam Mulia yang dikutip Investor.id dan Koran Jakarta, Antam 1 gram naik Rp13.000 ke Rp2.514.000 pada Sabtu, dan buyback naik Rp4.000 ke Rp2.171.000 per gram. Spread kini Rp343.000, atau sekitar 13,6% dari harga jual, lebih sempit dari Rp408.000 (16,3%) pada Rabu. Dibanding Rabu, buyback sudah naik Rp80.000.',
            en: 'According to Logam Mulia as quoted by Investor.id and Koran Jakarta, Antam’s 1-gram bar rose Rp13,000 to Rp2,514,000 on Saturday, and buyback rose Rp4,000 to Rp2,171,000 per gram. The spread is now Rp343,000, or about 13.6% of the selling price, narrower than Rp408,000 (16.3%) on Wednesday. Compared with Wednesday, buyback is up Rp80,000.',
          },
          {
            id: 'Galeri24 dijual Rp2.356.000 dengan buyback Rp2.216.000, sehingga spread-nya Rp140.000 atau sekitar 5,9%. UBS dijual Rp2.378.000 dengan buyback Rp2.192.000, spread sekitar 7,8%. Galeri24 Rp158.000 lebih murah dari Antam, dan buyback-nya Rp45.000 lebih tinggi, tetapi buyback itu berlaku di Pegadaian/Galeri24, bukan di butik Antam.',
            en: 'Galeri24 sells at Rp2,356,000 with a Rp2,216,000 buyback, a spread of Rp140,000, or about 5.9%. UBS sells at Rp2,378,000 with a Rp2,192,000 buyback, a spread of about 7.8%. Galeri24 is Rp158,000 cheaper than Antam and its buyback is Rp45,000 higher, but that buyback applies at Pegadaian/Galeri24, not at Antam boutiques.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Pantulan Bukan Sinyal Pembalikan', en: 'Playbook: A Bounce Is Not a Reversal Signal' },
        paragraphs: [
          {
            id: 'Satu hari hijau setelah sepekan tekanan belum mengubah gambaran besar selama Fed masih menaikkan suku bunga. Skenario pertama: emas bertahan di atas $3.600 dan menguji $3.686. Skenario kedua: data AS atau Fed yang lebih hawkish menarik emas kembali ke arah $3.427. Keduanya masih terbuka.',
            en: 'One green day after a week of pressure does not change the big picture while the Fed is still hiking. Scenario one: gold holds above $3,600 and tests $3,686. Scenario two: hotter US data or a more hawkish Fed pulls gold back toward $3,427. Both remain open.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) mengurangi risiko membeli di puncak pantulan, dan spread Antam yang menyempit membuat biaya keluar sedikit lebih ringan dari pekan lalu. Bandingkan spread antar merek sesuai horizon Anda. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) reduce the risk of buying at the top of a bounce, and Antam’s narrower spread makes the exit cost a little lighter than last week. Compare spreads across brands for your horizon. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas naik sekitar 6,6% dari low pekan ini, tetapi Fed belum selesai menaikkan suku bunga.',
      en: 'Gold is up about 6.6% from this week’s low, but the Fed is not done hiking.',
    },
    callout: 'rates',
    image: withBase('/article-gold-rebounds-3650.png'),
    publishedAt: Date.parse('2026-11-28T03:15:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold Trims Gains as Dollar Strength Weighs', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Journalarta: Harga Emas Dunia Hari Ini Sabtu 28 November 2026: US$3.652 per Ons', url: 'https://journalarta.com/news/2026/11/28/harga-emas-dunia-hari-ini-sabtu-28-november-2026-us3652/' },
      { title: 'Investor.id: Harga Emas Antam (ANTM) Kembali Bergerak Naik, Ini Update-nya', url: 'https://investor.id/market/463637/harga-emas-antam-antm-kembali-bergerak-naik-ini-updatenya' },
      { title: 'Koran Jakarta: Sabtu, Harga Emas Antam Rp2,514 juta/Gram, Harga Buyback Rp2,171 Juta/Gram', url: 'https://koran-jakarta.com/2026-11-28/sabtu-harga-emas-antam-rp2514-jutagram-harga-buyback-rp2171-jutagram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-drops-3550-antam-buyback-plunges-spread-widens',
    category: 'market',
    title: {
      id: 'Emas Ambles ke $3.550, Buyback Antam Anjlok Rp59.000 dan Spread Melebar ke 16,3%',
      en: 'Gold Slides to $3,550 as Antam’s Buyback Plunges Rp59,000 and the Spread Widens to 16.3%',
    },
    excerpt: {
      id: 'Emas kehilangan 2,25% pada Selasa karena aksi jual saham teknologi dan taruhan kenaikan suku bunga Fed. Antam 1 gram hanya turun Rp8.000 ke Rp2.499.000, tetapi buyback-nya anjlok Rp59.000 ke Rp2.091.000, sehingga spread melebar ke Rp408.000 menjelang data PCE malam ini.',
      en: 'Gold lost 2.25% on Tuesday on a tech-stock selloff and bets on a Fed rate hike. Antam’s 1-gram bar fell only Rp8,000 to Rp2,499,000, but its buyback plunged Rp59,000 to Rp2,091,000, widening the spread to Rp408,000 ahead of tonight’s PCE data.',
    },
    sections: [
      {
        heading: { id: 'Pantulan Senin Terhapus dalam Sehari', en: 'Monday’s Bounce Erased in a Day' },
        paragraphs: [
          {
            id: 'Kitco mencatat emas spot turun $81,70 atau 2,25% ke sekitar $3.552,50 pada Selasa sore waktu New York, dengan low harian $3.546. Emas kembali di bawah $3.600 dan mendekati level terendah 14 bulan yang tercipta pekan lalu. Perak terpukul lebih keras: turun 5,22% ke $40,79.',
            en: 'Kitco shows spot gold down $81.70, or 2.25%, at about $3,552.50 on Tuesday afternoon New York time, with a $3,546 daily low. Gold slipped back below $3,600 and closer to last week’s 14-month low. Silver was hit harder, down 5.22% at $40.79.',
          },
          {
            id: 'Pemicunya datang dari pasar saham. Nasdaq turun 1,48% saat saham terkait AI dijual, dan analis FOREX.com Fawad Razaqzada menyebut kejatuhan saham memaksa sebagian investor menjual emas dan perak untuk menutup margin call. Rabu pagi, Trading Economics mencatat emas masih bertahan di dekat $3.550.',
            en: 'The trigger came from equities. The Nasdaq fell 1.48% as AI-linked shares were sold, and FOREX.com analyst Fawad Razaqzada said falling stocks forced some investors to sell gold and silver to meet margin calls. On Wednesday morning, Trading Economics shows gold still holding near $3,550.',
          },
        ],
      },
      {
        heading: { id: 'Fed, Yield, dan Minyak Sama-sama Menekan', en: 'The Fed, Yields and Oil All Press Down' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat pasar memperkirakan sekitar 96% peluang kenaikan suku bunga Fed 25 bps pada Desember, dan sebagian juga memperkirakan kenaikan lagi pada Januari. Data AS ikut mendukung pandangan itu: keyakinan konsumen Conference Board melonjak 11,4 poin ke 103,3, tertinggi sejak Januari 2025.',
            en: 'Trading Economics says markets price about a 96% chance of a 25 bp Fed hike in December, and some also expect another hike in January. US data backed that view: Conference Board consumer confidence jumped 11.4 points to 103.3, the highest since January 2025.',
          },
          {
            id: 'Yield obligasi 10 tahun AS berada di dekat 4,90%, sementara minyak WTI naik 2,3% ke $82,05 di tengah gangguan pelayaran di Selat Hormuz. Minyak yang mahal menjaga risiko inflasi, sehingga Fed punya alasan untuk tetap ketat. Bagi emas yang tidak memberi bunga, kombinasi ini menaikkan biaya peluang memegangnya.',
            en: 'The US 10-year yield is near 4.90%, while WTI crude rose 2.3% to $82.05 amid shipping disruption in the Strait of Hormuz. Expensive oil keeps inflation risk alive, giving the Fed a reason to stay tight. For gold, which pays no interest, this mix raises the opportunity cost of holding it.',
          },
        ],
      },
      {
        heading: { id: 'PCE Malam Ini dan Level yang Dijaga', en: 'Tonight’s PCE and the Levels to Watch' },
        paragraphs: [
          {
            id: 'Ujian besarnya datang Rabu pukul 08.30 ET atau 20.30 WIB: PCE Oktober, pendapatan dan belanja pribadi, pesanan barang tahan lama, dan revisi PDB kuartal III AS. Kitco menyebut PCE headline diperkirakan sekitar 3,8% secara tahunan. Angka yang lebih panas bisa memperkuat taruhan kenaikan Fed; angka yang lebih lunak bisa memberi ruang pantulan. Kamis pasar AS libur Thanksgiving, sehingga likuiditas bisa menipis.',
            en: 'The big test comes Wednesday at 8:30 a.m. ET, or 8:30 p.m. WIB: October PCE, personal income and spending, durable goods orders and revised US Q3 GDP. Kitco says headline PCE is expected near 3.8% year on year. A hotter print could reinforce Fed hike bets; a softer one could leave room for a bounce. US markets close Thursday for Thanksgiving, so liquidity may thin out.',
          },
          {
            id: 'Kitco memetakan support di $3.520 lalu $3.500, dengan zona $3.380–$3.400 di bawahnya, dan resistance di $3.630 lalu $3.650. Dalam gambaran besar, emas turun sekitar 11,5% dalam sebulan dan sekitar 37% di bawah rekor $5.608 pada Januari, menurut Trading Economics.',
            en: 'Kitco maps support at $3,520 then $3,500, with a $3,380–$3,400 zone below, and resistance at $3,630 then $3,650. In the bigger picture, gold is down about 11.5% on the month and about 37% below its $5,608 January record, according to Trading Economics.',
          },
        ],
      },
      {
        heading: { id: 'Antam: Harga Jual Turun Tipis, Buyback Turun Tajam', en: 'Antam: Selling Price Dips, Buyback Drops Hard' },
        paragraphs: [
          {
            id: 'Menurut Logam Mulia yang dikutip Investor.id, Antam 1 gram turun Rp8.000 ke Rp2.499.000 dan mengakhiri kenaikan dua hari. Buyback justru anjlok Rp59.000 ke Rp2.091.000 per gram. Akibatnya spread melebar dari Rp357.000 kemarin ke Rp408.000, atau sekitar 16,3% dari harga jual, terlebar dalam catatan EmasKuy sejak akhir September.',
            en: 'According to Logam Mulia as quoted by Investor.id, Antam’s 1-gram bar fell Rp8,000 to Rp2,499,000, ending a two-day rise. Buyback, however, plunged Rp59,000 to Rp2,091,000 per gram. As a result, the spread widened from Rp357,000 yesterday to Rp408,000, or about 16.3% of the selling price, the widest in EmasKuy’s records since late September.',
          },
          {
            id: 'Galeri24 dijual Rp2.361.000 dengan buyback Rp2.220.000, sehingga spread-nya Rp141.000 atau sekitar 6,0%. Harga jual Galeri24 Rp138.000 lebih murah, sementara buyback-nya Rp129.000 di atas buyback Antam. Perlu dicatat, buyback Galeri24 berlaku di Pegadaian/Galeri24, bukan di butik Antam, dan harga Galeri24 diperbarui pada jadwalnya sendiri.',
            en: 'Galeri24 sells at Rp2,361,000 with a Rp2,220,000 buyback, a spread of Rp141,000, or about 6.0%. Galeri24’s bar is Rp138,000 cheaper, while its buyback is Rp129,000 above Antam’s. Note that the Galeri24 buyback applies at Pegadaian/Galeri24, not at Antam boutiques, and Galeri24 updates its prices on its own schedule.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Jangan Jual Saat Spread Lebar', en: 'Playbook: Don’t Sell into a Wide Spread' },
        paragraphs: [
          {
            id: 'Buyback yang turun lebih cepat dari harga jual berarti menjual Antam hari ini paling tidak menguntungkan. Bagi pemegang lama, spread selebar ini adalah alasan untuk tidak panik menjual. Di sisi lain, JPMorgan dan Commerzbank tetap memperkirakan emas pulih hingga akhir 2027, masing-masing ke $4.500 dan $4.100, walau proyeksi bukan jaminan.',
            en: 'A buyback falling faster than the selling price makes selling Antam today least rewarding. For existing holders, a spread this wide is a reason not to panic-sell. On the other side, JPMorgan and Commerzbank still expect gold to recover by the end of 2027, to $4,500 and $4,100 respectively, though forecasts are not guarantees.',
          },
          {
            id: 'Bagi yang ingin menambah, cicilan rutin (DCA) lebih aman daripada membeli besar tepat sebelum PCE malam ini, karena satu angka data bisa menggerakkan emas puluhan dolar. Bandingkan juga spread antar merek sesuai horizon Anda. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those looking to add, regular instalments (DCA) are safer than buying big right before tonight’s PCE, since a single data print can move gold by tens of dollars. Compare spreads across brands for your horizon, too. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Harga jual Antam hanya turun Rp8.000, tetapi buyback-nya anjlok Rp59.000.',
      en: 'Antam’s selling price fell only Rp8,000, but its buyback plunged Rp59,000.',
    },
    callout: 'rates',
    image: withBase('/article-gold-drops-3550-buyback.png'),
    publishedAt: Date.parse('2026-11-25T02:58:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold, silver extend losses as tech stocks slide, Fed inflation test looms', url: 'https://www.kitco.com/news/article/2026-11-24/gold-silver-extend-losses-tech-stocks-slide-fed-inflation-test-looms-kitco' },
      { title: 'Trading Economics: Gold Holds Losses Ahead of US PCE Inflation Data', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'The Nation: Gold falls 2% on 24 Nov as traders price in Fed rate rise', url: 'https://www.nationthailand.com/business/trading-investment/40073885' },
      { title: 'Investor.id: Harga Emas Antam (ANTM) Jebol Rp 2,5 Juta, Buyback Ambles Parah', url: 'https://investor.id/commodities/463265/harga-emas-antam-antmjebol-rp-25-juta-buyback-ambles-parah' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-holds-3650-pce-galeri24-buyback-beats-antam',
    category: 'compare',
    title: {
      id: 'Emas Bertahan di $3.650 Jelang PCE, Buyback Galeri24 Rp60.000 di Atas Antam',
      en: 'Gold Holds $3,650 Ahead of PCE, Galeri24’s Buyback Rp60,000 Above Antam’s',
    },
    excerpt: {
      id: 'Emas menahan pantulannya di dekat $3.650 sambil menunggu data inflasi PCE Rabu malam. Antam 1 gram naik tipis Rp2.000 ke Rp2.507.000, tetapi buyback Antam (Rp2.150.000) kini Rp60.000 di bawah buyback Galeri24 yang harga jualnya Rp156.000 lebih murah.',
      en: 'Gold held its bounce near $3,650 while waiting for Wednesday night’s PCE inflation data. Antam’s 1-gram bar edged up Rp2,000 to Rp2,507,000, but Antam’s buyback (Rp2,150,000) is now Rp60,000 below Galeri24’s, whose bar costs Rp156,000 less.',
    },
    sections: [
      {
        heading: { id: 'Pantulan Bertahan, Belum Melaju', en: 'The Bounce Holds, but Stalls' },
        paragraphs: [
          {
            id: 'Setelah lonjakan Senin, emas bergerak tenang pada Selasa pagi. Trading Economics mencatat spot sekitar $3.639 (+0,12%) dan menyebut emas bertahan di dekat $3.650 setelah memantul dari level terendah setahun.',
            en: 'After Monday’s jump, gold traded quietly on Tuesday morning. Trading Economics shows spot around $3,639 (+0.12%) and says gold held near $3,650 after bouncing from a one-year low.',
          },
          {
            id: 'Senin, Kitco mencatat spot naik 2,25% ke $3.617,50 dengan rentang harian $3.539,80–$3.637,90. Sentimen membaik ketika saham teknologi pulih setelah Nvidia mengangkat kembali Jensen Huang sebagai CEO, sehingga tekanan jual di pasar luas mereda.',
            en: 'On Monday, Kitco showed spot up 2.25% at $3,617.50, in a $3,539.80–$3,637.90 daily range. Sentiment improved as tech stocks recovered after Nvidia reinstated Jensen Huang as CEO, easing selling pressure across markets.',
          },
        ],
      },
      {
        heading: { id: 'Fed Masih Jadi Rem', en: 'The Fed Is Still the Brake' },
        paragraphs: [
          {
            id: 'Pantulan ini belum mengubah gambaran suku bunga. Pasar masih memperkirakan sekitar 95% peluang kenaikan 25 bps pada rapat Fed 8–9 Desember, dan sisanya justru untuk kenaikan 50 bps. Gubernur Fed Christopher Waller pun membuka opsi kenaikan setengah poin atau laju kenaikan yang lebih cepat pada 2027.',
            en: 'The bounce has not changed the rates picture. Markets still price about a 95% chance of a 25 bp hike at the Fed’s Dec. 8–9 meeting, and the rest is on a 50 bp hike. Fed Governor Christopher Waller has floated a half-point hike or a faster pace of hikes in 2027.',
          },
          {
            id: 'Dolar juga masih di dekat level tertinggi 20 bulan. Bagi emas yang tidak memberi bunga, suku bunga yang naik dan dolar yang kuat menaikkan biaya peluang memegangnya. Itu sebabnya emas masih turun sekitar 9,4% dalam sebulan meski sudah memantul.',
            en: 'The dollar also remains near 20-month highs. For gold, which pays no interest, rising rates and a strong dollar raise the opportunity cost of holding it. That is why gold is still down about 9.4% on the month despite the bounce.',
          },
        ],
      },
      {
        heading: { id: 'PCE Rabu Malam dan Level Kunci', en: 'Wednesday Night’s PCE and Key Levels' },
        paragraphs: [
          {
            id: 'Ujian berikutnya datang Rabu 25 November pukul 08.30 ET atau 20.30 WIB: data inflasi PCE Oktober bersama estimasi kedua PDB kuartal III AS. PCE September tercatat 3,6% headline dan 3,1% inti secara tahunan. Angka inti yang lebih lunak bisa menurunkan peluang kenaikan Fed; angka yang panas bisa menekan emas lagi.',
            en: 'The next test comes Wednesday, Nov. 25 at 8:30 a.m. ET, or 8:30 p.m. WIB: the October PCE inflation report alongside the second estimate of US Q3 GDP. September PCE was 3.6% headline and 3.1% core year on year. A softer core reading could lower the odds of a Fed hike; a hot one could press gold again.',
          },
          {
            id: 'FXEmpire memetakan support di $3.595 lalu $3.503, yaitu low 14 bulan pada 20 November, dengan resistance di $3.651 lalu $3.695. Dalam gambaran besar, emas masih sekitar 33% di bawah rekor penutupan $5.405 pada 29 Januari.',
            en: 'FXEmpire maps support at $3,595 then $3,503, the 14-month low of Nov. 20, with resistance at $3,651 then $3,695. In the bigger picture, gold is still about 33% below its Jan. 29 record close of $5,405.',
          },
        ],
      },
      {
        heading: { id: 'Antam vs Galeri24 vs UBS: Lihat Buyback-nya', en: 'Antam vs Galeri24 vs UBS: Look at the Buyback' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp2.000 ke Rp2.507.000 dan buyback naik Rp15.000 ke Rp2.150.000, sehingga spread Rp357.000 atau sekitar 14,2%. Galeri24 dijual Rp2.351.000 dengan buyback Rp2.210.000 (spread Rp141.000, sekitar 6,0%), dan UBS Rp2.373.000 dengan buyback Rp2.186.000 (spread Rp187.000, sekitar 7,9%).',
            en: 'Antam’s 1-gram bar rose Rp2,000 to Rp2,507,000 and buyback rose Rp15,000 to Rp2,150,000, for a spread of Rp357,000, or about 14.2%. Galeri24 sells at Rp2,351,000 with a Rp2,210,000 buyback (a Rp141,000 spread, about 6.0%), and UBS at Rp2,373,000 with a Rp2,186,000 buyback (a Rp187,000 spread, about 7.9%).',
          },
          {
            id: 'Yang menarik: Galeri24 lebih murah Rp156.000 per gram dibanding Antam, tetapi buyback-nya Rp60.000 lebih tinggi; buyback UBS juga Rp36.000 di atas Antam. Artinya, agar buyback menutup harga beli, buyback Antam perlu naik sekitar 16,6%, sedangkan Galeri24 cukup sekitar 6,4% dan UBS sekitar 8,6%. Perlu dicatat, buyback Galeri24 dan UBS ini berlaku di Pegadaian/Galeri24, bukan di butik Antam.',
            en: 'The interesting part: Galeri24 is Rp156,000 per gram cheaper than Antam, yet its buyback is Rp60,000 higher; UBS’s buyback is also Rp36,000 above Antam’s. That means for the buyback to cover the purchase price, Antam’s buyback needs to rise about 16.6%, while Galeri24 needs only about 6.4% and UBS about 8.6%. Note that the Galeri24 and UBS buybacks apply at Pegadaian/Galeri24, not at Antam boutiques.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Pilih Merek Sesuai Horizon', en: 'Playbook: Match the Brand to Your Horizon' },
        paragraphs: [
          {
            id: 'Di balik volatilitas harian, permintaan struktural tetap kuat. Bank sentral membeli bersih 321 ton pada kuartal III 2026, naik 42% dari tahun sebelumnya, dan 675 ton sepanjang Januari–September. ETF emas global juga mencatat arus masuk $2,7 miliar pada Oktober, walau dana Amerika Utara justru mencatat arus keluar.',
            en: 'Behind the daily volatility, structural demand stays strong. Central banks bought a net 321 tonnes in Q3 2026, up 42% from a year earlier, and 675 tonnes over January–September. Global gold ETFs also took in $2.7 billion in October, even though North American funds saw outflows.',
          },
          {
            id: 'Bagi investor rupiah, spread menentukan berapa lama Anda perlu menahan emas sebelum impas. Untuk horizon pendek, merek dengan spread sempit memberi bantalan lebih besar; untuk tabungan jangka panjang dengan DCA, selisih spread makin kecil dampaknya seiring waktu. Hindari menambah posisi besar tepat sebelum PCE; cicilan rutin meratakan risiko satu angka data. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For rupiah investors, the spread decides how long you need to hold gold before breaking even. For short horizons, a brand with a narrow spread gives more cushion; for long-term DCA savings, the spread gap matters less over time. Avoid adding a large position right before PCE; regular instalments smooth out the risk of a single data print. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Galeri24 Rp156.000 lebih murah dari Antam, tetapi buyback-nya Rp60.000 lebih tinggi.',
      en: 'Galeri24 is Rp156,000 cheaper than Antam, yet its buyback is Rp60,000 higher.',
    },
    callout: 'compare',
    image: withBase('/article-gold-holds-3650-pce.png'),
    publishedAt: Date.parse('2026-11-24T03:15:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold Holds Gains Amid Recovery in Equity Markets', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold Price Today $3,618: 2% Rebound as Fed Hike Odds Ease Before PCE', url: 'https://financefeeds.com/gold-price-today-3618-monday-rebound-hike-odds-ease-pce-wednesday-bull-3700-bear-3500/' },
      { title: 'FXEmpire: Gold Rebounds From 14-Month Low as Hike Bets Cool, Can $3,595 Hold?', url: 'https://www.fxempire.com/forecasts/article/gold-xauusd-silver-price-forecast-gold-rebounds-from-14-month-low-as-hike-bets-cool-can-3595-hold-1646447' },
      { title: 'Investing.com: Gold Demand Holds Firm as Central Banks Buy Into the Price Collapse', url: 'https://www.investing.com/analysis/gold-demand-holds-firm-as-central-banks-buy-into-the-price-collapse-200692175' },
      { title: 'Medcom.id: Harga Emas Antam Kembali Tembus Rp2,5 Juta, Buyback Naik Rp15 Ribu', url: 'https://www.medcom.id/ekonomi/keuangan/GKdGm7rk-harga-emas-antam-kembali-tembus-rp2-5-juta-buyback-naik-rp15-ribu' },
      { title: 'Investor.id: Harga Emas Antam (ANTM) Naik Lagi, Buyback Naik Lebih Gahar', url: 'https://investor.id/market/463110/harga-emas-antam-antm-naik-lagi-buyback-naik-lebih-gahar' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-snaps-losing-streak-fed-hike-odds-ease',
    category: 'market',
    title: {
      id: 'Emas Memantul ke $3.600 Usai Lima Hari Merah, Buyback Antam Naik Rp20.000',
      en: 'Gold Bounces to $3,600 After Five Red Days, Antam’s Buyback Up Rp20,000',
    },
    excerpt: {
      id: 'Emas spot sempat naik lebih dari 2% ke atas $3.610 pada Senin pagi seiring peluang kenaikan suku bunga Fed turun ke sekitar 93%. Antam 1 gram naik Rp10.000 ke Rp2.505.000, sementara buyback naik dua kali lipat, Rp20.000, ke Rp2.115.000.',
      en: 'Spot gold rose more than 2% to above $3,610 on Monday morning as the odds of a Fed hike slipped to about 93%. Antam’s 1-gram bar rose Rp10,000 to Rp2,505,000, while buyback rose twice as much, Rp20,000, to Rp2,115,000.',
    },
    sections: [
      {
        heading: { id: 'Lima Hari Merah Berakhir', en: 'Five Red Days End' },
        paragraphs: [
          {
            id: 'Emas membuka pekan dengan pantulan. Di awal sesi Asia Senin, spot naik lebih dari 2% ke atas $3.610, lalu diperdagangkan sekitar $3.585 (+1,42%) menurut Trading Economics. Ini mengakhiri lima hari penurunan beruntun yang membawa emas ke level terendah sejak September 2025.',
            en: 'Gold opened the week with a bounce. Early in Monday’s Asian session, spot rose more than 2% to above $3,610, then traded around $3,585 (+1.42%), according to Trading Economics. That ended a five-day losing streak that took gold to its lowest level since September 2025.',
          },
          {
            id: 'Pekan lalu emas Comex turun sekitar 9,5% dan ditutup dekat $3.515. Perak, yang turun sekitar 16% sepekan, ikut memantul hampir 3% ke sekitar $43,50 pada Senin pagi.',
            en: 'Last week Comex gold fell about 9.5% to close near $3,515. Silver, which lost about 16% on the week, also bounced nearly 3% to around $43.50 on Monday morning.',
          },
        ],
      },
      {
        heading: { id: 'Kenapa Emas Memantul', en: 'Why Gold Bounced' },
        paragraphs: [
          {
            id: 'Pemicu utamanya adalah sedikit meredanya ekspektasi Fed. CME FedWatch kini memberi peluang sekitar 93% kenaikan 25 bps pada Desember, turun dari sekitar 99% pekan lalu, dan sekitar 7% untuk suku bunga tetap. Menkeu AS Scott Bessent memperingatkan bahwa pengetatan agresif bisa membahayakan ekonomi.',
            en: 'The main trigger was a slight easing in Fed expectations. CME FedWatch now puts the odds of a 25 bp December hike at about 93%, down from about 99% last week, with about 7% for a hold. US Treasury Secretary Scott Bessent warned that aggressive tightening could put the economy at risk.',
          },
          {
            id: 'Aksi jual saham terkait AI juga mendorong arus ke aset aman. Indeks dolar turun tipis ke 103,74 dan yield 10 tahun berada di sekitar 4,94%, di bawah 5%. Yield yang lebih rendah mengurangi biaya memegang emas yang tidak memberi bunga.',
            en: 'An AI-linked equity sell-off also drove flows into safe havens. The dollar index eased to 103.74 and the 10-year yield sits around 4.94%, below 5%. Lower yields cut the cost of holding gold, which pays no interest.',
          },
        ],
      },
      {
        heading: { id: 'Pantulan, Belum Pembalikan', en: 'A Bounce, Not Yet a Reversal' },
        paragraphs: [
          {
            id: 'Konteksnya tetap berat. Emas masih turun sekitar 10,7% sebulan dan sekitar 36% di bawah rekor $5.608 pada Januari 2026. Fed Governor Christopher Waller bahkan menyebut kenaikan 50 bps pada Desember layak dipertimbangkan, jadi tekanan suku bunga belum hilang.',
            en: 'The backdrop is still heavy. Gold is down about 10.7% on the month and about 36% below its January 2026 record of $5,608. Fed Governor Christopher Waller even said a 50 bp December hike should be considered, so rate pressure has not gone away.',
          },
          {
            id: 'Goodreturns mencatat resistance di $3.600–$3.630 lalu $3.700–$3.730, dengan support di $3.500–$3.470 lalu $3.380–$3.350. RSI harian sekitar 21–28 menandakan jenuh jual, kondisi yang sering memicu pantulan teknis. Pasar menunggu data PCE AS, dan bursa AS libur Kamis 26 November untuk Thanksgiving.',
            en: 'Goodreturns lists resistance at $3,600–$3,630 then $3,700–$3,730, with support at $3,500–$3,470 then $3,380–$3,350. A daily RSI around 21–28 signals oversold conditions, which often trigger technical bounces. Markets await US PCE data, and US markets are closed Thursday, Nov. 26, for Thanksgiving.',
          },
        ],
      },
      {
        heading: { id: 'Antam: Buyback Naik Lebih Cepat', en: 'Antam: Buyback Rises Faster' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp10.000 (0,4%) ke Rp2.505.000, sementara buyback naik Rp20.000 (sekitar 1%) ke Rp2.115.000. Spread menyempit ke Rp390.000, sekitar 15,6% dari harga jual, dari Rp400.000 kemarin. Pekan lalu buyback anjlok Rp203.000, jadi kenaikan hari ini baru memulihkan sekitar sepersepuluhnya.',
            en: 'Antam’s 1-gram bar rose Rp10,000 (0.4%) to Rp2,505,000, while buyback rose Rp20,000 (about 1%) to Rp2,115,000. The spread narrowed to Rp390,000, about 15.6% of the selling price, from Rp400,000 yesterday. Buyback plunged Rp203,000 last week, so today’s rise recovers only about a tenth of that.',
          },
          {
            id: 'Galeri24 stagnan di Rp2.334.000 (buyback Rp2.195.000, spread sekitar 6,0%) dan UBS stagnan di Rp2.357.000 (buyback Rp2.171.000, spread sekitar 7,9%). Antam kini Rp171.000 per gram lebih mahal dari Galeri24 dan Rp148.000 lebih mahal dari UBS, tetapi buyback Galeri24 justru Rp80.000 lebih tinggi dari Antam.',
            en: 'Galeri24 held at Rp2,334,000 (buyback Rp2,195,000, spread about 6.0%) and UBS held at Rp2,357,000 (buyback Rp2,171,000, spread about 7.9%). Antam is now Rp171,000 per gram dearer than Galeri24 and Rp148,000 dearer than UBS, yet Galeri24’s buyback is Rp80,000 higher than Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Pekan Ini', en: 'This Week’s Playbook' },
        paragraphs: [
          {
            id: 'Satu hari hijau belum mengubah tren. Jika emas bertahan di atas $3.630, ruang ke $3.700 terbuka; jika gagal dan kembali di bawah $3.500, uji $3.380–$3.350 masih mungkin. Data PCE dan nada pejabat Fed akan menentukan arah. Bagi penabung rutin, strategi DCA dengan nominal tetap tetap lebih tenang daripada menebak dasar.',
            en: 'One green day does not change the trend. If gold holds above $3,630, room toward $3,700 opens; if it fails and drops back below $3,500, a test of $3,380–$3,350 remains possible. PCE data and the tone of Fed officials will set the direction. For regular savers, a fixed-amount DCA plan stays calmer than trying to call the bottom.',
          },
          {
            id: 'Perhatikan spread saat memilih merek: dengan spread Antam sekitar 15,6% dan Galeri24 sekitar 6,0%, jangka waktu simpan yang dibutuhkan untuk balik modal berbeda jauh. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'Watch the spread when choosing a brand: with Antam’s spread at about 15.6% and Galeri24’s at about 6.0%, the holding period needed to break even differs widely. This article is educational analysis, not personal financial advice; match your decisions to your goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Buyback Antam naik Rp20.000, dua kali kenaikan harga jual, sehingga spread menyempit ke 15,6%.',
      en: 'Antam’s buyback rose Rp20,000, twice the selling-price rise, narrowing the spread to 15.6%.',
    },
    callout: 'rates',
    image: withBase('/article-gold-bounce-3600.png'),
    publishedAt: Date.parse('2026-11-23T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold, price and news', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Goodreturns: Gold Rates & Silver Rates Today (23/11/2026) LIVE: Spot Gold Jumps 2% To Above $3,600', url: 'https://www.goodreturns.in/news/gold-rates-silver-rates-today-23-11-2026-live-updates-mcx-gold-silver-price-24k-22k-18k-gold-prices-1548905.html' },
      { title: 'FXStreet (via Mitrade): Gold recovers above $3,550 as AI trade concern spurs safe-haven flows', url: 'https://www.mitrade.com/insights/commodity-analysis/gold/fxstreet-XAUUSDXAGUSDUSDOLLARF-202611230916' },
      { title: 'CNBC: Gold slides toward worst week in eight months on hawkish Fed outlook', url: 'https://www.cnbc.com/amp/2026/11/20/gold-federal-reserve-price-dollar-metals.html' },
      { title: 'Investor.id: Harga Emas Antam (ANTM) Hari Ini Loncat Tinggi', url: 'https://investor.id/market/462963/harga-emas-antam-antm-hari-ini-loncat-tinggi' },
      { title: 'ANTARA Kalsel: Harga emas Antam Senin naik Rp10.000 jadi Rp2,505 juta/gram', url: 'https://kalsel.antaranews.com/berita/546383/harga-emas-antam-senin-naik-rp10000-jadi-rp2505-juta-gram' },
      { title: 'Suara Kalbar: Harga Emas Antam Turun Rp 27 Ribu Sepekan, Buyback Anjlok Rp 203 Ribu', url: 'https://www.suarakalbar.co.id/2026/11/harga-emas-antam-turun-rp-27-ribu-sepekan-buyback-anjlok-rp-203-ribu/' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-worst-week-recap-antam-buyback-tracks-spot',
    category: 'market',
    title: {
      id: 'Rekap Pekan: Emas Rugi 9%, Buyback Antam Ikut Anjlok 8,8%',
      en: 'Week in Review: Gold Loses 9%, Antam’s Buyback Drops 8.8% With It',
    },
    excerpt: {
      id: 'Emas mencatat pekan terburuk dalam delapan bulan dan ditutup di $3.537,90. Harga jual Antam 1 gram hanya turun Rp27.000 sepekan ke Rp2.495.000, tetapi buyback anjlok Rp203.000 ke Rp2.095.000, hampir sama dengan penurunan emas dunia.',
      en: 'Gold logged its worst week in eight months and closed at $3,537.90. Antam’s 1-gram selling price fell only Rp27,000 on the week to Rp2,495,000, but buyback plunged Rp203,000 to Rp2,095,000, almost matching world gold’s decline.',
    },
    sections: [
      {
        heading: { id: 'Pekan Terburuk dalam Delapan Bulan', en: 'The Worst Week in Eight Months' },
        paragraphs: [
          {
            id: 'Emas spot ditutup Jumat di $3.537,90, turun $86,30 (2,38%) dalam sehari, setelah sempat ke $3.502,93, terendah sejak September 2025. Dari sekitar $3.883 pada 13 November, itu penurunan sekitar 8,9% dalam sepekan. Trading Economics dan CNBC sama-sama menyebutnya pekan terburuk emas dalam delapan bulan.',
            en: 'Spot gold closed Friday at $3,537.90, down $86.30 (2.38%) on the day, after touching $3,502.93, the lowest since September 2025. From about $3,883 on Nov. 13, that is a decline of about 8.9% in a week. Trading Economics and CNBC both call it gold’s worst week in eight months.',
          },
          {
            id: 'Pasar libur akhir pekan, jadi $3.537,90 menjadi titik awal Senin. Perak lebih parah: turun 3,83% ke $41,12 pada Jumat, dan CNBC mencatat perak sekitar 66% di bawah rekor Januari $121,64. Semua logam mulia mencatat penurunan mingguan kedua berturut-turut.',
            en: 'Markets are closed for the weekend, so $3,537.90 is Monday’s starting point. Silver fared worse: down 3.83% to $41.12 on Friday, and CNBC notes silver sits about 66% below its January record of $121.64. All precious metals posted a second straight weekly loss.',
          },
        ],
      },
      {
        heading: { id: 'Bunga Naik dan Likuidasi Paksa', en: 'Rate Hikes and Forced Liquidation' },
        paragraphs: [
          {
            id: 'Penyebab utamanya ekspektasi bunga. CME FedWatch mencatat peluang sekitar 99% kenaikan 25 bps pada rapat Fed 8–9 Desember, dan Presiden Philadelphia Fed Anna Paulson menyebut inflasi masih terlalu tinggi. Bunga yang lebih tinggi membuat emas, yang tidak memberi imbal hasil, kalah menarik dibanding kas dan obligasi.',
            en: 'The main cause was rate expectations. CME FedWatch shows about a 99% chance of a 25 bp hike at the Fed’s Dec. 8–9 meeting, and Philadelphia Fed President Anna Paulson said inflation is still too high. Higher rates make gold, which pays no yield, less attractive than cash and bonds.',
          },
          {
            id: 'Faktor kedua adalah pasar saham. S&P 500 turun 3,70% Jumat dan lebih dari 10% di bawah rekornya, sementara Nasdaq anjlok 5,28%. David Meger dari High Ridge Futures menyebut aksi jual saham terkait AI memaksa sebagian investor melikuidasi emas untuk menutup kerugian. Itu sebabnya emas tetap turun meski yield 10 tahun justru turun ke sekitar 4,94%.',
            en: 'The second factor was equities. The S&P 500 fell 3.70% on Friday and sits more than 10% below its record, while the Nasdaq plunged 5.28%. David Meger of High Ridge Futures said the AI-related equity sell-off forced some investors to liquidate gold to cover losses. That is why gold kept falling even as the 10-year yield actually dropped to about 4.94%.',
          },
        ],
      },
      {
        heading: { id: 'Ada Sinyal yang Lebih Tenang', en: 'Some Calmer Signals' },
        paragraphs: [
          {
            id: 'Tidak semuanya negatif. Ekspektasi inflasi setahun dalam survei Michigan turun ke 3,7% dari 4,7%, dan Reuters melaporkan pembelian fisik di India dan China meningkat. Finimize mencatat permintaan fisik biasanya menopang harga belakangan, bukan menghentikan penurunan cepat yang digerakkan pasar berjangka. Jim Wyckoff dari American Gold Exchange memperkirakan dasar harga kemungkinan datang lebih cepat.',
            en: 'Not everything is negative. One-year inflation expectations in the Michigan survey fell to 3.7% from 4.7%, and Reuters reported that physical buying in India and China picked up. Finimize notes physical demand usually supports prices later rather than stopping a fast futures-driven decline. Jim Wyckoff of American Gold Exchange expects a bottom is likely to come sooner rather than later.',
          },
          {
            id: 'Kitco mencatat resistance di $3.597 lalu $3.699, dengan support di $3.475 dan zona $3.400–$3.420 jika $3.500 tertembus. FinanceFeeds memakai skenario dasar $3.500–$3.600 untuk pekan depan, dengan skenario naik $3.700 dan turun $3.420. Agenda: PMI awal November dan indeks Chicago Fed pada Senin 23 November; bursa AS libur Kamis untuk Thanksgiving dan tutup lebih awal Jumat.',
            en: 'Kitco lists resistance at $3,597 then $3,699, with support at $3,475 and the $3,400–$3,420 zone if $3,500 breaks. FinanceFeeds uses a $3,500–$3,600 base case for next week, with a bull case of $3,700 and a bear case of $3,420. Agenda: preliminary November PMIs and the Chicago Fed index on Monday, Nov. 23; US markets are closed Thursday for Thanksgiving and close early on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Antam: Harga Jual Bertahan, Buyback Ikut Pasar', en: 'Antam: Selling Price Holds, Buyback Follows the Market' },
        paragraphs: [
          {
            id: 'Antam 1 gram stagnan di Rp2.495.000 pada Minggu, dengan buyback tetap Rp2.095.000. Sepekan, harga jual hanya turun Rp27.000 (1,07%) dari Rp2.522.000, sedangkan buyback anjlok Rp203.000 (8,83%) dari Rp2.298.000. Penurunan buyback itu hampir sama dengan penurunan emas dunia sekitar 8,9%, sementara harga jual nyaris tidak bergerak.',
            en: 'Antam’s 1-gram bar held at Rp2,495,000 on Sunday, with buyback unchanged at Rp2,095,000. Over the week the selling price fell only Rp27,000 (1.07%) from Rp2,522,000, while buyback plunged Rp203,000 (8.83%) from Rp2,298,000. That buyback drop almost matches world gold’s decline of about 8.9%, while the selling price barely moved.',
          },
          {
            id: 'Akibatnya spread Antam tetap Rp400.000, sekitar 16%; pembeli hari ini butuh buyback naik sekitar 19% untuk impas. Galeri24 turun Rp22.000 ke Rp2.334.000 (buyback Rp2.195.000, spread sekitar 6,0%) dan UBS turun Rp21.000 ke Rp2.357.000 (buyback Rp2.171.000, spread sekitar 7,9%). Galeri24 kini Rp161.000 lebih murah dari Antam, dan buyback-nya Rp100.000 lebih tinggi.',
            en: 'As a result Antam’s spread stays at Rp400,000, about 16%; a buyer today needs buyback to rise about 19% to break even. Galeri24 fell Rp22,000 to Rp2,334,000 (buyback Rp2,195,000, spread about 6.0%) and UBS fell Rp21,000 to Rp2,357,000 (buyback Rp2,171,000, spread about 7.9%). Galeri24 is now Rp161,000 cheaper than Antam, and its buyback is Rp100,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Nilai Emas Anda dari Buyback', en: 'Playbook: Value Your Gold by Buyback' },
        paragraphs: [
          {
            id: 'Pelajaran pekan ini: harga jual Antam bukan ukuran nilai emas yang Anda pegang. Yang mencerminkan pasar adalah buyback, dan buyback sudah turun hampir 9%. Bagi penabung rutin (DCA), lanjutkan jadwal dengan nominal tetap dan bandingkan merek; selisih spread 6% versus 16% berarti titik impas yang jauh berbeda.',
            en: 'This week’s lesson: Antam’s selling price is not the measure of the gold you hold. Buyback is what tracks the market, and buyback has already fallen almost 9%. For regular savers (DCA), keep to the schedule with a fixed amount and compare brands; a 6% versus 16% spread means very different break-even points.',
          },
          {
            id: 'Selama Fed tetap hawkish, skenario uji $3.400–$3.420 masih terbuka, sementara pemulihan di atas $3.597 akan menjadi sinyal awal stabil. Kalau harga jual Antam menyusul turun, spread bisa kembali menyempit. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'While the Fed stays hawkish, a test of $3,400–$3,420 remains possible, while a recovery above $3,597 would be an early sign of stabilisation. If Antam’s selling price catches up on the way down, the spread could narrow again. This article is educational analysis, not personal financial advice; match your decisions to your goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Sepekan, harga jual Antam turun 1,07%, tetapi buyback anjlok 8,83%, hampir sama dengan emas dunia.',
      en: 'Over the week Antam’s selling price fell 1.07%, but buyback plunged 8.83%, almost matching world gold.',
    },
    callout: 'compare',
    image: withBase('/article-gold-worst-week-recap.png'),
    publishedAt: Date.parse('2026-11-22T03:05:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold falls toward $3,500, silver slides as stock markets enter correction - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-11-20/gold-falls-toward-3500-silver-slides-stock-markets-enter-correction' },
      { title: 'CNBC: Gold slides toward worst week in eight months on hawkish Fed outlook', url: 'https://www.cnbc.com/amp/2026/11/20/gold-federal-reserve-price-dollar-metals.html' },
      { title: 'FinanceFeeds: Gold Price Today $3,538: $3,500 Test After 9% Weekly Drop', url: 'https://financefeeds.com/gold-price-today-3538-saturday-week-ahead-after-9-percent-weekly-drop-bull-3700-bear-3420/' },
      { title: 'Finimize: Gold Has Its Worst Week In Eight Months', url: 'https://finimize.com/content/gold-has-its-worst-week-in-eight-months' },
      { title: 'Trading Economics: Gold, price and news', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'SurabayaInside: Harga Emas Hari Ini, 22 November 2026: Antam Stabil di Rp2.495.000 per Gram', url: 'https://www.surabayainside.com/44872/harga-emas-hari-ini-22-november-2026-antam-stabil-di-rp2495000-per-gram' },
      { title: 'Suara Kalbar: Harga Emas Antam Turun Rp 27 Ribu Sepekan, Buyback Anjlok Rp 203 Ribu', url: 'https://www.suarakalbar.co.id/2026/11/harga-emas-antam-turun-rp-27-ribu-sepekan-buyback-anjlok-rp-203-ribu/' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-slides-toward-3500-worst-week-antam-spread-16',
    category: 'market',
    title: {
      id: 'Emas Terjun ke Dekat $3.500, Spread Antam Melebar ke 16%',
      en: 'Gold Plunges Toward $3,500 as Antam’s Spread Widens to 16%',
    },
    excerpt: {
      id: 'Risalah Fed yang hawkish dan aksi jual di Wall Street menyeret emas ke $3.537,90, terendah sejak September 2025. Antam 1 gram hanya turun Rp5.000 ke Rp2.495.000, tetapi buyback anjlok Rp50.000 ke Rp2.095.000 dan spread melebar ke Rp400.000.',
      en: 'Hawkish Fed minutes and a Wall Street sell-off dragged gold to $3,537.90, the lowest since September 2025. Antam’s 1-gram bar fell only Rp5,000 to Rp2,495,000, but buyback plunged Rp50,000 to Rp2,095,000 and the spread widened to Rp400,000.',
    },
    sections: [
      {
        heading: { id: 'Dua Hari, Turun Hampir $190', en: 'Two Days, Down Almost $190' },
        paragraphs: [
          {
            id: 'Kamis, emas spot turun $98,60 (2,65%) ke $3.625,50, terendah 14 bulan saat itu. Pemicunya risalah rapat Fed Oktober yang menunjukkan hampir semua pejabat memperkirakan kenaikan bunga lagi, ditambah klaim pengangguran awal 203.000, di atas perkiraan 197.000. Indeks manufaktur Philadelphia Fed justru melemah ke 6,3 dari 20,9, tetapi pasar tetap fokus pada bunga.',
            en: 'On Thursday spot gold fell $98.60 (2.65%) to $3,625.50, then a 14-month low. The trigger was the minutes of the Fed’s October meeting, which showed nearly all officials expect further hikes, plus initial jobless claims of 203,000, above the 197,000 forecast. The Philadelphia Fed manufacturing index actually weakened to 6.3 from 20.9, but markets stayed focused on rates.',
          },
          {
            id: 'Jumat tekanan berlanjut. Kitco mencatat emas spot ditutup di $3.537,90, turun $86,30 (2,38%), setelah sempat ke $3.502,93, terendah sejak September 2025. Perak lebih parah, turun 3,83% ke $41,12. Dalam dua hari, emas kehilangan sekitar $186 atau 5%, dan Trading Economics menyebut ini penurunan mingguan terdalam dalam delapan bulan.',
            en: 'The pressure continued on Friday. Kitco reports spot gold closed at $3,537.90, down $86.30 (2.38%), after touching $3,502.93, the lowest since September 2025. Silver fared worse, falling 3.83% to $41.12. Over two days gold lost about $186, or 5%, and Trading Economics calls it the steepest weekly decline in eight months.',
          },
        ],
      },
      {
        heading: { id: 'Yield Turun, Dolar Melunak, Emas Tetap Dijual', en: 'Yields Fell, the Dollar Softened, Gold Was Still Sold' },
        paragraphs: [
          {
            id: 'Biasanya yield yang turun dan dolar yang melemah membantu emas. Jumat, yield Treasury 10 tahun turun sekitar 10 bps ke 4,94% dan dolar melunak dari puncaknya, tetapi emas tetap jatuh. Alasannya ada di pasar saham: S&P 500 turun 3,70% dan lebih dari 10% di bawah rekornya, sementara Nasdaq anjlok 5,28%. Saat investor memangkas risiko, emas ikut dijual untuk menutup kerugian atau margin.',
            en: 'Falling yields and a weaker dollar usually help gold. On Friday the 10-year Treasury yield fell about 10 bp to 4.94% and the dollar softened from its highs, yet gold still dropped. The reason was in equities: the S&P 500 fell 3.70% and sits more than 10% below its record, while the Nasdaq plunged 5.28%. When investors cut risk, gold gets sold too, to cover losses or margin.',
          },
          {
            id: 'Ekspektasi bunga juga belum berubah. Trading Economics mencatat peluang 99% kenaikan 25 bps pada rapat Fed 8–9 Desember, dan Gubernur Christopher Waller menyebut kenaikan 50 bps bisa dipertimbangkan. Data sentimen Michigan sedikit melegakan: ekspektasi inflasi setahun turun ke 3,7% dari 4,7%, tetapi belum cukup untuk membalik arah.',
            en: 'Rate expectations have not shifted either. Trading Economics shows a 99% chance of a 25 bp hike at the Fed’s Dec. 8–9 meeting, and Governor Christopher Waller said a 50 bp hike could be considered. The Michigan sentiment data offered some relief: one-year inflation expectations fell to 3.7% from 4.7%, but that was not enough to turn the tide.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Emas kini turun 14,64% dalam sebulan dan sekitar 37% di bawah rekor $5.608,35 pada Januari 2026. Tren jangka pendek jelas turun selama pasar memperkirakan Fed terus menaikkan bunga.',
            en: 'Gold is now down 14.64% over the month and about 37% below its $5,608.35 record from January 2026. The short-term trend is clearly down while markets expect the Fed to keep hiking.',
          },
          {
            id: 'Kitco mencatat resistance di $3.597 lalu $3.699, dengan support di $3.475 dan $3.447. Jika $3.500 tertembus secara meyakinkan, target berikutnya $3.421 lalu zona $3.400–$3.420. Agenda terdekat: PMI awal November dan indeks Chicago Fed pada Senin 23 November, lalu rapat Fed 8–9 Desember.',
            en: 'Kitco lists resistance at $3,597 then $3,699, with support at $3,475 and $3,447. A decisive break below $3,500 targets $3,421 and then the $3,400–$3,420 zone. Next on the agenda: preliminary November PMIs and the Chicago Fed index on Monday, Nov. 23, then the Fed meeting on Dec. 8–9.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Pelan, Buyback Jatuh Cepat', en: 'Antam Falls Slowly, Buyback Falls Fast' },
        paragraphs: [
          {
            id: 'Antam 1 gram turun Rp5.000 ke Rp2.495.000 pada Sabtu, penurunan lima hari beruntun. Sejak Rabu harga jual hanya turun Rp19.000 (0,8%), padahal emas dunia turun dari $3.795,89 ke $3.537,90 (6,8%). Penyesuaiannya masuk lewat buyback: turun dari Rp2.272.000 ke Rp2.095.000, atau Rp177.000 (7,8%) dalam tiga hari, termasuk Rp50.000 hari ini.',
            en: 'Antam’s 1-gram bar fell Rp5,000 to Rp2,495,000 on Saturday, a fifth straight decline. Since Wednesday the selling price has dropped only Rp19,000 (0.8%), even though world gold fell from $3,795.89 to $3,537.90 (6.8%). The adjustment came through buyback: down from Rp2,272,000 to Rp2,095,000, or Rp177,000 (7.8%) in three days, including Rp50,000 today.',
          },
          {
            id: 'Akibatnya spread Antam melebar ke Rp400.000, sekitar 16% dari harga jual. Pembeli hari ini butuh kenaikan buyback sekitar 19% hanya untuk impas. Galeri24 di Rp2.356.000 (buyback Rp2.216.000, spread sekitar 5,9%) dan UBS di Rp2.378.000 (buyback Rp2.192.000, spread sekitar 7,8%). Galeri24 kini Rp139.000 lebih murah dari Antam, dan buyback-nya justru Rp121.000 lebih tinggi.',
            en: 'As a result Antam’s spread widened to Rp400,000, about 16% of the selling price. A buyer today needs buyback to rise about 19% just to break even. Galeri24 stands at Rp2,356,000 (buyback Rp2,216,000, spread about 5.9%) and UBS at Rp2,378,000 (buyback Rp2,192,000, spread about 7.8%). Galeri24 is now Rp139,000 cheaper than Antam, and its buyback is actually Rp121,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Sabar dan Bandingkan Merek', en: 'Playbook: Be Patient and Compare Brands' },
        paragraphs: [
          {
            id: 'Saat harga jatuh cepat dan spread melebar, beli besar sekaligus berarti menanggung biaya spread di titik terburuk. Bagi yang menabung rutin (DCA), lanjutkan jadwal dengan nominal tetap dan pertimbangkan merek dengan spread lebih sempit. Spread Antam yang tidak biasa lebar ini juga bisa menyempit lagi jika harga jual menyusul turun.',
            en: 'When prices fall fast and spreads widen, buying a large amount at once means paying the spread at the worst point. For regular savers (DCA), keep to the schedule with a fixed amount and consider brands with tighter spreads. Antam’s unusually wide spread could also narrow again if its selling price catches up on the way down.',
          },
          {
            id: 'Bagi yang sudah memegang emas, menjual sekarang berarti merealisasikan buyback yang sudah turun tajam. Skenario turun ke $3.400–$3.420 tetap terbuka selama Fed hawkish, sementara pemulihan di atas $3.597 akan jadi sinyal awal stabil. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For those already holding gold, selling now means locking in a buyback that has already fallen sharply. A drop to $3,400–$3,420 remains possible while the Fed stays hawkish, while a recovery above $3,597 would be an early sign of stabilisation. This article is educational analysis, not personal financial advice; match your decisions to your goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas dunia turun 6,8% sejak Rabu, harga jual Antam hanya 0,8%, tetapi buyback anjlok 7,8%.',
      en: 'World gold fell 6.8% since Wednesday and Antam’s selling price only 0.8%, but buyback plunged 7.8%.',
    },
    callout: 'compare',
    image: withBase('/article-gold-toward-3500.png'),
    publishedAt: Date.parse('2026-11-21T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold falls toward $3,500, silver slides as stock markets enter correction - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-11-20/gold-falls-toward-3500-silver-slides-stock-markets-enter-correction' },
      { title: 'Kitco: Gold falls below $3,650, silver tumbles as Fed rate concerns pressure metals - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-11-19/gold-falls-below-3650-silver-tumbles-fed-rate-concerns-pressure-metals' },
      { title: 'Trading Economics: Gold, price and news', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Liputan6: Harga Emas Antam 21 November 2026 merosot Rp5.000, cek rincian di sini', url: 'https://www.liputan6.com/bisnis/read/8339517/harga-emas-antam-21-november-2026-merosot-rp-5000-cek-rincian-di-sini' },
      { title: 'Investor.id: Harga emas Antam (ANTM) tumbang 5 hari beruntun', url: 'https://investor.id/market/462825/harga-emas-antam-antm-tumbang-5-hari-beruntun' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-breaks-3800-fed-hawks-musalem',
    category: 'market',
    title: {
      id: 'Emas Tembus ke Bawah $3.800, Pejabat Fed Kompak Hawkish',
      en: 'Gold Breaks Below $3,800 as Fed Officials Turn Hawkish',
    },
    excerpt: {
      id: 'Ritel inti AS yang kuat dan sinyal Musalem soal beberapa kenaikan bunga lagi mendorong emas ke $3.795,89, terendah lebih dari setahun. Antam hanya turun Rp1.000 ke Rp2.514.000, tetapi buyback turun Rp6.000 dan spread melebar ke 9,6%.',
      en: 'Strong US core retail sales and Musalem’s signal of several more rate hikes pushed gold to $3,795.89, the lowest in over a year. Antam fell only Rp1,000 to Rp2,514,000, but buyback fell Rp6,000 and the spread widened to 9.6%.',
    },
    sections: [
      {
        heading: { id: 'Ritel Inti Lebih Kuat dari Perkiraan', en: 'Core Retail Beats Forecasts' },
        paragraphs: [
          {
            id: 'Penjualan ritel AS Oktober naik 0,2%, sesuai konsensus, setelah naik 0,8% pada September. Namun penjualan di luar kendaraan naik 0,6%, di atas perkiraan 0,4%, dan angka inti September direvisi naik ke 1,1%. Kitco mencatat emas spot turun ke $3.848,64 usai rilis, dekat titik terendah sesi.',
            en: 'US October retail sales rose 0.2%, in line with consensus, after a 0.8% gain in September. But sales excluding autos rose 0.6%, above the 0.4% forecast, and September’s core figure was revised up to 1.1%. Kitco reports spot gold fell to $3,848.64 after the release, near the session low.',
          },
          {
            id: 'Selasa ditutup relatif tenang: emas spot di sekitar $3.853,10, hanya turun 0,06%, dengan rentang harian $3.836 sampai $3.891,60. Tekanan baru datang Rabu pagi waktu Asia. Investing.com mencatat emas spot turun 0,7% ke $3.822,03 dan emas berjangka turun 1,1% ke $3.823,67, lalu Trading Economics menunjukkan $3.795,89, turun 1,39% dan terendah lebih dari setahun.',
            en: 'Tuesday ended fairly calm: spot gold near $3,853.10, down just 0.06%, with a daily range of $3,836 to $3,891.60. Fresh pressure came on Wednesday morning in Asia. Investing.com shows spot gold down 0.7% at $3,822.03 and futures down 1.1% at $3,823.67, and Trading Economics then shows $3,795.89, down 1.39% and the lowest in over a year.',
          },
        ],
      },
      {
        heading: { id: 'Musalem dan Williams Menambah Tekanan', en: 'Musalem and Williams Add Pressure' },
        paragraphs: [
          {
            id: 'Setelah Ketua Fed Kevin Warsh menghindari topik bunga, pejabat lain lebih terang. Presiden Fed St. Louis Alberto Musalem menyebut ekonomi kemungkinan butuh “beberapa kenaikan bunga lagi sebelum musim semi”. Presiden Fed New York John Williams bilang masih ada pekerjaan untuk mengembalikan inflasi ke target 2%, meski menurut Trading Economics ia mengingatkan agar laju kenaikan tidak terlalu agresif.',
            en: 'After Fed Chair Kevin Warsh avoided the topic of rates, other officials were clearer. St. Louis Fed President Alberto Musalem said the economy will probably need “several more rate increases before spring”. New York Fed President John Williams said there is more work to do to return inflation to the 2% target, though according to Trading Economics he cautioned against a more aggressive pace.',
          },
          {
            id: 'Trading Economics mencatat peluang hampir 96% untuk kenaikan 25 bps pada Desember dan sekitar 4% untuk 50 bps. Pasar juga memperhitungkan kenaikan pada Januari dan satu lagi sebelum April. Indeks dolar naik ke 103,65, dan yield 10 tahun bertahan di sekitar 5,10%. Bunga yang lebih tinggi menaikkan biaya peluang memegang emas, yang tidak memberi imbal hasil.',
            en: 'Trading Economics shows a nearly 96% chance of a 25 bp hike in December and about 4% for 50 bp. Markets also price a hike in January and another before April. The dollar index rose to 103.65, and the 10-year yield is holding near 5.10%. Higher rates raise the opportunity cost of holding gold, which pays no yield.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun 8,3% dalam sebulan dan 6,9% dalam setahun. Di sekitar $3.796, harga berada kira-kira 32% di bawah rekor $5.608,35 pada Januari 2026. Investing.com menyebut emas sudah kehilangan lebih dari seperempat nilainya sejak perang AS-Iran pecah akhir Februari, karena lonjakan energi dan inflasi mendorong bank sentral memperketat kebijakan.',
            en: 'Trading Economics shows gold down 8.3% over the month and 6.9% over the year. Near $3,796, it is about 32% below its $5,608.35 record from January 2026. Investing.com notes gold has lost more than a quarter of its value since the US-Iran war began in late February, as higher energy costs and inflation pushed central banks to tighten.',
          },
          {
            id: 'Dalam laporan Selasa, Kitco mencatat support di $3.832 lalu $3.805, dengan resistance di $3.888 dan $3.898,61. Penurunan ke bawah $3.800 berarti support itu sudah diuji. ANZ melihat pembelian strategis dan ritel bisa membentuk support di sekitar $3.600. Agenda berikutnya: risalah rapat Fed Oktober Kamis pukul 02.00 WIB dan klaim pengangguran Kamis pukul 20.30 WIB. Risalah yang menegaskan kenaikan berturut-turut bisa memperpanjang tekanan; nada yang lebih hati-hati bisa memicu pantulan ke $3.832–3.888.',
            en: 'In its Tuesday report, Kitco listed support at $3,832 then $3,805, with resistance at $3,888 and $3,898.61. The drop below $3,800 means that support has already been tested. ANZ sees strategic and retail buying forming support around $3,600. Next up: the minutes of the Fed’s October meeting on Wednesday at 2 p.m. ET and jobless claims on Thursday at 8:30 a.m. ET. Minutes that confirm back-to-back hikes could extend the pressure; a more cautious tone could spark a bounce toward $3,832–3,888.',
          },
        ],
      },
      {
        heading: { id: 'Antam Hampir Diam, Buyback Turun Lebih Dalam', en: 'Antam Barely Moves, Buyback Falls Further' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun tipis Rp1.000 ke Rp2.514.000 per pukul 09.24 WIB, menurut ANTARA. Buyback turun lebih dalam, Rp6.000 ke Rp2.272.000 per gram. Spread melebar dari Rp237.000 kemarin menjadi Rp242.000, atau sekitar 9,6% dari harga jual. Harga ini belum mencerminkan penuh penurunan emas dunia Rabu pagi.',
            en: 'Antam’s 1-gram price edged down Rp1,000 to Rp2,514,000 as of 09:24 WIB, according to ANTARA. Buyback fell further, down Rp6,000 to Rp2,272,000 per gram. The spread widened from Rp237,000 yesterday to Rp242,000, about 9.6% of the selling price. These prices do not yet fully reflect Wednesday morning’s drop in world gold.',
          },
          {
            id: 'Galeri24 turun Rp5.000 ke Rp2.451.000 dengan buyback Rp2.307.000 (spread sekitar 5,9%), dan UBS turun Rp5.000 ke Rp2.475.000 dengan buyback Rp2.281.000 (spread sekitar 7,8%). Galeri24 kini Rp63.000 lebih murah dari Antam per gram, dan buyback-nya Rp35.000 lebih tinggi.',
            en: 'Galeri24 fell Rp5,000 to Rp2,451,000 with buyback at Rp2,307,000 (spread about 5.9%), and UBS fell Rp5,000 to Rp2,475,000 with buyback at Rp2,281,000 (spread about 7.8%). Galeri24 is now Rp63,000 cheaper per gram than Antam, and its buyback is Rp35,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Cara Membaca Situasi Ini', en: 'How to Read This' },
        paragraphs: [
          {
            id: 'Selama pejabat Fed terus memberi sinyal kenaikan berturut-turut, emas cenderung tertekan oleh dolar dan yield tinggi. ANZ menilai pelemahan ini sementara dan tetap positif untuk jangka menengah, dengan proyeksi hingga $4.800 pada 2027, tetapi juga tidak menutup kemungkinan kenaikan 50 bps bulan depan. Itu berarti volatilitas jangka pendek masih tinggi ke dua arah.',
            en: 'As long as Fed officials keep signalling back-to-back hikes, gold tends to be pressured by the dollar and high yields. ANZ sees the weakness as temporary and stays positive for the medium term, with a projection of up to $4,800 in 2027, but it also cannot rule out a 50 bp hike next month. That means short-term volatility remains high in both directions.',
          },
          {
            id: 'Bagi penabung jangka panjang, DCA dengan nominal tetap membantu meratakan harga beli saat pasar bergejolak, dan spread Antam di 9,6% menjadi alasan untuk membandingkan merek sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'For long-term savers, a fixed-amount DCA approach helps average out the purchase price in volatile markets, and Antam’s 9.6% spread is a reason to compare brands before buying. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Warsh boleh diam, tetapi Musalem bicara terang: beberapa kenaikan bunga lagi sebelum musim semi, dan emas langsung tembus ke bawah $3.800.',
      en: 'Warsh may stay quiet, but Musalem spoke plainly: several more hikes before spring, and gold promptly broke below $3,800.',
    },
    callout: 'rates',
    image: withBase('/article-gold-breaks-3800.png'),
    publishedAt: Date.parse('2026-11-18T03:05:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Investing.com: Gold falls toward $3,800 as Fed hawks reinforce rate-hike outlook', url: 'https://in.investing.com/news/commodities-news/gold-falls-toward-3800-as-fed-hawks-reinforce-ratehike-outlook-5711178' },
      { title: 'Kitco: Gold struggles near one-year lows, silver rebounds as stocks slide, Fed hike bets persist', url: 'https://www.kitco.com/news/article/2026-11-17/gold-struggles-near-one-year-lows-silver-rebounds-stocks-slide-fed-hike' },
      { title: 'Kitco: Gold price drops to $3,848/oz after October retail sales rise 0.2%, core rises 0.6%', url: 'https://www.kitco.com/news/article/2026-11-17/gold-price-drops-3848oz-after-october-retail-sales-rise-02-core-rises-06' },
      { title: 'Trading Economics: Gold, price and news', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'ANTARA: Harga emas Antam turun tipis Rp1.000 menjadi Rp2,514 juta/gr pada Rabu', url: 'https://antaranews.com/berita/5861383/harga-emas-antam-turun-tipis-rp1000-menjadi-rp2514-juta-gr-pada-rabu' },
      { title: 'Medcom: Turun tipis, intip daftar harga emas Antam dan buyback hari ini', url: 'https://www.medcom.id/ekonomi/keuangan/8N0X1wAN-turun-tipis-intip-daftar-harga-emas-antam-dan-buyback-hari-ini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-14-month-low-warsh-silent-on-rates',
    category: 'market',
    title: {
      id: 'Emas di Titik Terendah 14 Bulan, Warsh Diam soal Bunga',
      en: 'Gold at a 14-Month Low as Warsh Stays Silent on Rates',
    },
    excerpt: {
      id: 'Emas spot sempat jatuh ke $3.830 dan ditutup di $3.862,9, terendah dalam sekitar 14 bulan. Pidato Kevin Warsh soal AI tidak memberi sinyal bunga, sementara peluang kenaikan Fed Desember di 95%. Antam turun Rp7.000 ke Rp2.515.000 dan spread melebar ke 9,4%.',
      en: 'Spot gold fell as low as $3,830 and closed at $3,862.9, its lowest in about 14 months. Kevin Warsh’s speech on AI gave no rate signal, while the odds of a December Fed hike sit at 95%. Antam fell Rp7,000 to Rp2,515,000 and the spread widened to 9.4%.',
    },
    sections: [
      {
        heading: { id: 'Tembus ke Bawah $3.850', en: 'A Break Below $3,850' },
        paragraphs: [
          {
            id: 'Emas spot sempat turun ke $3.830 per ons pada Senin, level terendah sejak Oktober 2025 menurut Business Recorder. Pada pukul 11.42 waktu New York harganya di $3.858,40, turun 0,6%, dan emas berjangka Desember turun 0,6% ke $3.861,80.',
            en: 'Spot gold fell as low as $3,830 an ounce on Monday, the lowest since October 2025 according to Business Recorder. At 11:42 a.m. New York time it was at $3,858.40, down 0.6%, and December gold futures fell 0.6% to $3,861.80.',
          },
          {
            id: 'Bloomberg Technoz mencatat emas ditutup di $3.862,9, turun 0,49%, penutupan terendah dalam sekitar 14 bulan. Logam lain tertekan lebih dalam: perak anjlok 3,6% ke $46,98, platinum turun 3,2% ke $1.448,90 dan paladium turun 2,6% ke $974,07.',
            en: 'Bloomberg Technoz reports gold closed at $3,862.9, down 0.49%, its lowest close in about 14 months. Other metals fell harder: silver slumped 3.6% to $46.98, platinum fell 3.2% to $1,448.90 and palladium fell 2.6% to $974.07.',
          },
        ],
      },
      {
        heading: { id: 'Warsh Bicara AI, Bukan Bunga', en: 'Warsh Talked AI, Not Rates' },
        paragraphs: [
          {
            id: 'Pasar menunggu pidato Ketua Fed Kevin Warsh, tetapi di konferensi produktivitas di San Francisco ia membahas dampak AI. Menurut CNBC, Warsh menyebut AI bisa mendorong produktivitas, bisa memangkas lapangan kerja, atau bisa saja “mengecewakan”. Economies.com mencatat ia menolak berkomentar soal data inflasi terbaru maupun kenaikan bunga Desember.',
            en: 'Markets awaited Fed Chair Kevin Warsh’s speech, but at a productivity conference in San Francisco he talked about the impact of AI. According to CNBC, Warsh said AI could lift productivity, could cost jobs, or could simply “disappoint”. Economies.com notes he declined to comment on the latest inflation data or a December hike.',
          },
          {
            id: 'Tanpa sinyal baru, ekspektasi lama tetap berlaku. CME FedWatch memberi peluang 95% untuk kenaikan 25 bps pada Desember. Pejabat Fed Jeffrey Schmid menyebut inflasi masih terlalu tinggi dan Mary Daly menyoroti inflasi jasa yang membandel. Dolar berada di dekat level terkuat sejak April 2025, sementara yield 10 tahun hanya turun tipis ke 5,131% dari 5,174% pada Jumat.',
            en: 'With no new signal, existing expectations still apply. CME FedWatch puts the odds of a 25 bp December hike at 95%. Fed official Jeffrey Schmid said inflation remains too high and Mary Daly pointed to sticky services inflation. The dollar is near its strongest since April 2025, while the 10-year yield only eased to 5.131% from 5.174% on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun 6,7% dalam sebulan. Di sekitar $3.860, emas berada kira-kira 31% di bawah rekor $5.608,35 pada Januari 2026. Bloomberg Technoz menyebut penurunan sepanjang 2026 hampir 11%.',
            en: 'Trading Economics shows gold down 6.7% over the month. Near $3,860, gold is about 31% below its $5,608.35 record from January 2026. Bloomberg Technoz puts the decline so far in 2026 at nearly 11%.',
          },
          {
            id: 'FinanceFeeds mencatat support di sekitar $3.834 lalu $3.800, dengan resistance di $3.900 dan $4.010. Agendanya padat: penjualan ritel Oktober Selasa pukul 20.30 WIB (konsensus naik 0,6% menurut CNBC), risalah rapat Fed Kamis dini hari WIB, lalu klaim pengangguran Kamis malam. Data ritel yang kuat bisa menekan emas ke $3.800; risalah yang menunjukkan Fed terbelah bisa membuka jalan ke $4.010.',
            en: 'FinanceFeeds lists support around $3,834 then $3,800, with resistance at $3,900 and $4,010. The calendar is busy: October retail sales on Tuesday at 8:30 a.m. ET (consensus +0.6% per CNBC), the Fed minutes on Wednesday afternoon ET, then jobless claims on Thursday. Strong retail data could push gold toward $3,800; minutes showing a divided Fed could open the way to $4,010.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Buyback Turun Lebih Dalam', en: 'Antam Falls, Buyback Falls Further' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp7.000 ke Rp2.515.000 per pukul 08.48 WIB, menurut Bloomberg Technoz. Buyback turun lebih dalam, Rp20.000 ke Rp2.278.000 per gram. Akibatnya spread melebar dari Rp224.000 kemarin menjadi Rp237.000, atau sekitar 9,4% dari harga jual.',
            en: 'Antam’s 1-gram price fell Rp7,000 to Rp2,515,000 as of 08:48 WIB, according to Bloomberg Technoz. Buyback fell further, down Rp20,000 to Rp2,278,000 per gram. As a result the spread widened from Rp224,000 yesterday to Rp237,000, about 9.4% of the selling price.',
          },
          {
            id: 'Galeri24 tetap di Rp2.456.000 dengan buyback Rp2.312.000 (spread sekitar 5,9%), dan UBS tetap di Rp2.480.000 dengan buyback Rp2.286.000 (spread sekitar 7,8%). Galeri24 kini Rp59.000 lebih murah dari Antam per gram, dan buyback-nya justru Rp34.000 lebih tinggi.',
            en: 'Galeri24 held at Rp2,456,000 with buyback at Rp2,312,000 (spread about 5.9%), and UBS held at Rp2,480,000 with buyback at Rp2,286,000 (spread about 7.8%). Galeri24 is now Rp59,000 cheaper per gram than Antam, and its buyback is Rp34,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Cara Membaca Situasi Ini', en: 'How to Read This' },
        paragraphs: [
          {
            id: 'Selama pasar yakin Fed akan menaikkan bunga Desember, emas cenderung tertekan oleh dolar dan yield yang tinggi. Pekan ini, data ritel dan risalah Fed menjadi penentu apakah support $3.800 diuji atau emas memantul ke $3.900. Bagi investor rupiah, spread Antam yang melebar ke 9,4% berarti harga emas dunia perlu naik cukup jauh sebelum pembelian hari ini balik modal.',
            en: 'As long as markets are confident the Fed will hike in December, gold tends to be pressured by a strong dollar and high yields. This week, retail sales and the Fed minutes will decide whether $3,800 support gets tested or gold bounces toward $3,900. For rupiah investors, Antam’s spread widening to 9.4% means world gold has to rise a fair way before a purchase made today breaks even.',
          },
          {
            id: 'Bagi penabung jangka panjang, pendekatan DCA dengan nominal tetap membantu meratakan harga beli saat pasar bergejolak, dan membandingkan spread antar-merek bisa menghemat biaya. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'For long-term savers, a fixed-amount DCA approach helps average out the purchase price in volatile markets, and comparing spreads across brands can save costs. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Warsh tidak menyebut bunga sama sekali, dan bagi emas, diam itu berarti ekspektasi kenaikan Desember tetap utuh.',
      en: 'Warsh never mentioned rates, and for gold that silence means the December hike expectation stays intact.',
    },
    callout: 'rates',
    image: withBase('/article-gold-14-month-low.png'),
    publishedAt: Date.parse('2026-11-17T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Business Recorder: Gold prices down as US dollar marches higher', url: 'https://www.brecorder.com/news/40449222/gold-prices-down-as-us-dollar-marches-higher' },
      { title: 'CNBC: Treasury prices catch a small bid as stock market weakens and Warsh says AI might ‘disappoint’', url: 'https://www.cnbc.com/2026/11/16/treasury-yields-bonds-inflation.html' },
      { title: 'Economies.com: Warsh warns of economic risks from AI adoption without offering fresh interest rate signals', url: 'https://www.economies.com/stocks/united-states-news/warsh-warns-of-economic-risks-from-ai-adoption-without-offering-fresh-interest-rate-signals-50677' },
      { title: 'Trading Economics: Gold, price and news', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold price today $3,872 Monday, lowest since October 2025 before Warsh speech', url: 'https://financefeeds.com/gold-price-today-3872-monday-lowest-since-october-2025-warsh-speech-bull-4010-bear-3800/' },
      { title: 'Bloomberg Technoz: Selaras dengan emas dunia, harga emas Antam hari ini turun', url: 'https://www.bloombergtechnoz.com/detail-news/127941/selaras-dengan-emas-dunia-harga-emas-antam-hari-ini-turun' },
      { title: 'Ngopibareng.id: Harga emas Selasa 17 November 2026, Antam turun Rp7.000, UBS dan Galeri24 stabil', url: 'https://www.ngopibareng.id/read/harga-emas-selasa-17-november-2026-antam-turun-rp7-000-ubs-dan-galeri24-stabil' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-slips-below-3900-warsh-speech',
    category: 'market',
    title: {
      id: 'Emas Tergelincir ke $3.868 Jelang Pidato Warsh',
      en: 'Gold Slips to $3,868 Ahead of Warsh’s Speech',
    },
    excerpt: {
      id: 'Emas spot turun 0,4% ke $3.868,88 di awal pekan dan kembali di bawah $3.900, sementara peluang kenaikan bunga Fed Desember naik ke 94%. Pasar menunggu pidato Kevin Warsh, penjualan ritel dan risalah Fed. Antam justru naik Rp5.000 ke Rp2.522.000.',
      en: 'Spot gold fell 0.4% to $3,868.88 at the start of the week and is back below $3,900, while the odds of a December Fed hike rose to 94%. Markets await Kevin Warsh’s speech, retail sales and the Fed minutes. Antam, by contrast, rose Rp5,000 to Rp2,522,000.',
    },
    sections: [
      {
        heading: { id: 'Emas Kembali di Bawah $3.900', en: 'Gold Slips Back Below $3,900' },
        paragraphs: [
          {
            id: 'Emas spot turun 0,4% ke $3.868,88 per ons di awal sesi Asia Senin menurut Investing.com, sementara emas berjangka turun 0,3% ke $3.871,92. Pekan lalu emas sudah kehilangan 4,5% dan menyentuh level terendah dalam lebih dari setahun. Perak tertekan lebih dalam, turun 2,1% ke $47,74.',
            en: 'Spot gold fell 0.4% to $3,868.88 an ounce in early Asian trade on Monday according to Investing.com, while gold futures fell 0.3% to $3,871.92. Last week gold had already lost 4.5% and touched its lowest level in more than a year. Silver fell harder, down 2.1% to $47.74.',
          },
          {
            id: 'Pemantulan kecil Jumat setelah data PPI tidak berlanjut. Kitco mencatat PPI Oktober naik 0,3% secara bulanan dan 6,5% secara tahunan, tertinggi sejak November 2022. Bagi pasar, angka itu menguatkan pandangan bahwa Fed masih perlu menaikkan bunga.',
            en: 'Friday’s small bounce after the PPI data did not carry over. Kitco notes that October PPI rose 0.3% on the month and 6.5% on the year, the highest since November 2022. For markets, that strengthens the view that the Fed still needs to raise rates.',
          },
        ],
      },
      {
        heading: { id: 'Fed Makin Hawkish Jelang Pidato Warsh', en: 'The Fed Sounds More Hawkish Before Warsh Speaks' },
        paragraphs: [
          {
            id: 'Selama akhir pekan, pejabat Fed memberi sinyal yang sama. Jeff Schmid dari Fed Kansas City menyebut inflasi “terlalu panas”, Wakil Ketua Philip Jefferson menyatakan inflasi kini menjadi panduan kebijakannya, dan Susan Collins dari Fed Boston menilai bunga mungkin perlu naik lebih jauh dari perkiraannya semula.',
            en: 'Over the weekend, Fed officials sent the same signal. Kansas City Fed’s Jeff Schmid said inflation is “running too hot”, Vice Chair Philip Jefferson said inflation now guides his policy outlook, and Boston Fed’s Susan Collins said rates may need to rise further than she had expected.',
          },
          {
            id: 'CME FedWatch kini memberi peluang 94% untuk kenaikan 25 bps pada Desember dan 6% untuk 50 bps, naik dari sekitar 89% sebelum data PPI. Indeks dolar di 103,44 dan yield Treasury 10 tahun sekitar 5,14%. Karena emas tidak memberi bunga, yield setinggi itu membuat emas kurang menarik dibanding obligasi.',
            en: 'CME FedWatch now puts the odds of a 25 bp December hike at 94% and of 50 bp at 6%, up from about 89% before the PPI data. The dollar index is at 103.44 and the 10-year Treasury yield near 5.14%. Because gold pays no interest, yields that high make it less attractive than bonds.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun 6,45% dalam sebulan dan kini sekitar 31% di bawah rekor $5.608,35 pada Januari 2026. Ketegangan geopolitik, termasuk serangan drone Iran ke pangkalan AS di Bahrain, belum cukup untuk mengimbangi tekanan dari yield dan dolar.',
            en: 'Trading Economics shows gold down 6.45% over the month and now about 31% below its $5,608.35 record from January 2026. Geopolitical tension, including Iranian drone attacks on US bases in Bahrain, has not been enough to offset the pressure from yields and the dollar.',
          },
          {
            id: 'Kitco mencatat support di $3.852, terendah tahun ini dan hanya sekitar 0,4% di bawah harga pagi ini, lalu $3.823. Resistance berada di $3.903–$3.934, lalu $3.970. RoboForex memperkirakan rentang pekan ini $3.790–$3.900. Setelah pidato Warsh, pasar menunggu penjualan ritel Oktober pada Selasa dan risalah rapat Fed pada Rabu 18 November.',
            en: 'Kitco lists support at $3,852, the year’s low and only about 0.4% below this morning’s price, then $3,823. Resistance sits at $3,903–$3,934, then $3,970. RoboForex expects a $3,790–$3,900 range this week. After Warsh’s speech, markets await October retail sales on Tuesday and the Fed minutes on Wednesday, 18 November.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Tipis, Galeri24 dan UBS Tetap', en: 'Antam Edges Up, Galeri24 and UBS Hold' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram naik Rp5.000 ke Rp2.522.000 pada Senin, dan buyback juga naik Rp5.000 ke Rp2.298.000. Spread tetap Rp224.000, sekitar 8,9%. Batangan 0,5 gram dicatat Rp1.311.000, 2 gram Rp4.984.000 dan 3 gram Rp7.451.000. Harga Antam pagi ini belum mencerminkan pelemahan emas global di sesi Asia.',
            en: 'Antam’s 1-gram price rose Rp5,000 to Rp2,522,000 on Monday, and buyback also rose Rp5,000 to Rp2,298,000. The spread stays at Rp224,000, about 8.9%. The 0.5-gram bar is listed at Rp1,311,000, the 2-gram bar at Rp4,984,000 and the 3-gram bar at Rp7,451,000. This morning’s Antam price does not yet reflect gold’s slide in Asian trade.',
          },
          {
            id: 'Galeri24 tetap di Rp2.456.000 dengan buyback Rp2.312.000 (spread Rp144.000, sekitar 5,9%), kini Rp66.000 lebih murah dari Antam dengan buyback Rp14.000 lebih tinggi. UBS tetap di Rp2.480.000 dengan buyback Rp2.286.000 (spread Rp194.000, sekitar 7,8%), Rp42.000 di bawah Antam.',
            en: 'Galeri24 held at Rp2,456,000 with buyback at Rp2,312,000 (a Rp144,000 spread, about 5.9%), now Rp66,000 cheaper than Antam with a buyback Rp14,000 higher. UBS held at Rp2,480,000 with buyback at Rp2,286,000 (a Rp194,000 spread, about 7.8%), Rp42,000 below Antam.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Biarkan Data yang Bicara', en: 'Playbook: Let the Data Speak' },
        paragraphs: [
          {
            id: 'Pekan ini ada tiga peristiwa yang bisa menggerakkan emas: pidato Warsh, penjualan ritel dan risalah Fed. Data yang lemah bisa meredam ekspektasi kenaikan bunga dan memberi ruang pantulan ke arah $3.900–$3.934. Nada yang hawkish bisa menguji $3.852 dan $3.823. Keduanya skenario, bukan ramalan.',
            en: 'This week has three events that could move gold: Warsh’s speech, retail sales and the Fed minutes. Weak data could cool rate-hike expectations and leave room for a bounce toward $3,900–$3,934. A hawkish tone could test $3,852 and $3,823. Both are scenarios, not forecasts.',
          },
          {
            id: 'Dengan spread Antam sekitar 8,9%, harga perlu naik sekitar 9,7% agar buyback menyamai harga beli hari ini, jadi emas fisik lebih cocok untuk jangka panjang. Membeli bertahap dalam jumlah tetap membantu mengurangi risiko salah waktu. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'With Antam’s spread near 8.9%, prices need to rise about 9.7% for the buyback to match today’s purchase price, so physical gold suits the long term better. Buying fixed amounts in stages helps reduce timing risk. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Peluang kenaikan bunga Desember kini 94%. Pidato Warsh menentukan apakah $3.852 diuji lagi.',
      en: 'The odds of a December hike are now 94%. Warsh’s speech decides whether $3,852 gets tested again.',
    },
    callout: 'rates',
    image: withBase('/article-gold-warsh-speech.png'),
    publishedAt: Date.parse('2026-11-16T02:53:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Investing.com: Gold falls below $3,900 as December Fed hike bets build, Warsh in focus', url: 'https://www.investing.com/news/commodities-news/gold-falls-below-3900-as-december-fed-hike-bets-build-warsh-in-focus-5028296' },
      { title: 'Kitco: Gold rebounds from 13-month low as PPI complicates Fed outlook, Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-11-13/gold-rebounds-13-month-low-ppi-complicates-fed-outlook-kitco-am-report' },
      { title: 'Trading Economics: Gold, price and news', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'RoboForex: Gold price forecast for next week, XAUUSD levels for 16–20 November 2026', url: 'https://roboforex.com/beginners/analytics/forex-forecast/gold/xau-usd-gold-weekly-forecast-2026-11-13/' },
      { title: 'Suara.com: Harga emas Antam mulai naik jadi Rp2.522.000/gram', url: 'https://www.suara.com/bisnis/2026/11/16/093753/ditabung-dulu-harga-emas-antam-mulai-naik-jadi-rp2522000gram' },
      { title: 'IDN Times: Harga emas Antam naik goceng, dibanderol Rp2,522 juta per gram', url: 'https://www.idntimes.com/business/economy/harga-emas-antam-naik-goceng-dibanderol-rp2-522-juta-per-gram-00-gshdq-5m5gg5' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-bears-dominate-survey-fed-minutes-week',
    category: 'market',
    title: {
      id: 'Analis Berbalik Bearish Usai Emas Rugi 5% Sepekan',
      en: 'Analysts Turn Bearish After Gold’s 5% Weekly Loss',
    },
    excerpt: {
      id: 'Emas menutup pekan di sekitar $3.884, turun 5% dalam sepekan. Survei Kitco mencatat 62% analis Wall Street kini bearish, sementara peluang kenaikan bunga Fed Desember sekitar 90%. Pekan ini pasar menunggu penjualan ritel dan risalah Fed. Antam stagnan di Rp2.517.000.',
      en: 'Gold ended the week near $3,884, down 5% on the week. Kitco’s survey shows 62% of Wall Street analysts now bearish, while the odds of a December Fed hike sit near 90%. This week markets await retail sales and the Fed minutes. Antam held at Rp2,517,000.',
    },
    sections: [
      {
        heading: { id: 'Pekan yang Berat bagi Emas', en: 'A Rough Week for Gold' },
        paragraphs: [
          {
            id: 'Emas spot menutup pekan di sekitar $3.884, turun 5% dalam sepekan menurut Kitco. Pekan dibuka dengan puncak $4.148,95 pada Senin, lalu emas menembus $4.000 pada Rabu dan menyentuh $3.852,10 pada Kamis pagi, terendah tahun ini. Dari puncak Senin ke penutupan Jumat, emas kehilangan sekitar 6,4%.',
            en: 'Spot gold ended the week near $3,884, down 5% on the week according to Kitco. The week opened with a high of $4,148.95 on Monday, then gold broke below $4,000 on Wednesday and touched $3,852.10 on Thursday morning, the year’s low. From Monday’s high to Friday’s close, gold lost about 6.4%.',
          },
          {
            id: 'Pemicunya adalah inflasi. CPI Oktober melampaui perkiraan pada Selasa, dan PPI Jumat naik 0,3% secara bulanan dan 6,5% secara tahunan. Pemantulan Jumat hanya sekitar 0,19%, terlalu kecil untuk mengubah arah pekan ini.',
            en: 'The trigger was inflation. October CPI beat forecasts on Tuesday, and Friday’s PPI rose 0.3% on the month and 6.5% on the year. Friday’s bounce was only about 0.19%, too small to change the week’s direction.',
          },
        ],
      },
      {
        heading: { id: 'Survei Kitco: Bearish Mendominasi', en: 'Kitco Survey: Bears Dominate' },
        paragraphs: [
          {
            id: 'Dari 13 analis Wall Street yang disurvei Kitco, 10 orang atau 62% memperkirakan emas turun pekan ini, 2 orang (15%) memperkirakan naik dan 3 orang (23%) netral. Di kalangan investor ritel, dari 160 suara, 42% bullish, 38% bearish dan 21% netral, sehingga kubu bullish kini tidak lagi mayoritas.',
            en: 'Of the 13 Wall Street analysts Kitco surveyed, 10 or 62% expect gold to fall this week, 2 (15%) expect a rise and 3 (23%) are neutral. Among retail investors, of 160 votes, 42% are bullish, 38% bearish and 21% neutral, so the bulls are no longer a majority.',
          },
          {
            id: 'Alasannya hampir seragam: dolar yang menguat dan yield 10 tahun di sekitar 5%. Marc Chandler dari Bannockburn menilai dasar yang signifikan belum terbentuk, sementara CPM Group memilih sikap menunggu dengan rentang awal $3.800–$4.160 untuk 13–27 November. Sebagian kecil analis, seperti James Stanley dari Forex.com, masih melihat peluang pantulan ke atas $4.000.',
            en: 'The reasons are nearly uniform: a stronger dollar and a 10-year yield around 5%. Marc Chandler of Bannockburn says a significant low does not appear to be in place, while CPM Group chose to stand aside with an initial range of $3,800–$4,160 for 13–27 November. A minority, such as James Stanley of Forex.com, still sees a chance of a pop back above $4,000.',
          },
        ],
      },
      {
        heading: { id: 'Yield, Dolar dan Agenda Pekan Ini', en: 'Yields, the Dollar and This Week’s Agenda' },
        paragraphs: [
          {
            id: 'Yield Treasury 10 tahun berada di 5,15% dan indeks dolar di 103,41, hanya sedikit di bawah tertinggi 19 bulan 103,42. CME FedWatch memberi peluang sekitar 90% untuk kenaikan 25 bps pada 9 Desember dan sekitar 10% untuk 50 bps. Emas kini sekitar 6,5% di bawah rata-rata 50 hari di $4.154.',
            en: 'The 10-year Treasury yield is at 5.15% and the dollar index at 103.41, just below its 19-month high of 103.42. CME FedWatch puts the odds of a 25 bp hike on 9 December at about 90% and of 50 bp at about 10%. Gold is now about 6.5% below its 50-day average at $4,154.',
          },
          {
            id: 'Agenda pekan ini padat: komentar Ketua Fed Kevin Warsh pada Senin, penjualan ritel Oktober pada Selasa, risalah rapat Fed pada Rabu 18 November, lalu klaim pengangguran dan survei Philly Fed pada Kamis. Penjualan ritel yang lemah bisa menurunkan peluang kenaikan bunga yang lebih besar, sedangkan risalah yang hawkish bisa menambah tekanan.',
            en: 'This week’s agenda is busy: comments from Fed Chair Kevin Warsh on Monday, October retail sales on Tuesday, the Fed minutes on Wednesday, 18 November, then jobless claims and the Philly Fed survey on Thursday. Weak retail sales could lower the odds of a larger hike, while hawkish minutes could add pressure.',
          },
        ],
      },
      {
        heading: { id: 'Level Kunci untuk Dipantau', en: 'Key Levels to Watch' },
        paragraphs: [
          {
            id: 'Support terdekat adalah titik terendah $3.852, sekitar 0,8% di bawah harga penutupan, lalu $3.800 dan $3.790. RoboForex memperkirakan rentang pekan ini $3.790–$3.900 dengan bias bearish, dan menilai penembusan di bawah $3.790 menandakan koreksi yang lebih dalam.',
            en: 'The nearest support is the $3,852 low, about 0.8% below the close, then $3,800 and $3,790. RoboForex expects a $3,790–$3,900 range this week with a bearish bias, and says a break below $3,790 would signal a deeper correction.',
          },
          {
            id: 'Di atas, resistance pertama ada di $3.900, lalu $4.000, sekitar 3% di atas harga sekarang. RoboForex menyebut pemulihan baru terbuka jika emas kembali di atas $4.000 dan bertahan di atas $4.150. Selama yield tetap di atas 5%, skenario itu membutuhkan data AS yang jelas lebih lemah.',
            en: 'Above, the first resistance is $3,900, then $4,000, about 3% above the current price. RoboForex says a recovery opens only if gold climbs back above $4,000 and holds above $4,150. As long as yields stay above 5%, that scenario needs clearly weaker US data.',
          },
        ],
      },
      {
        heading: { id: 'Antam Stagnan, Galeri24 dan UBS Turun Tipis', en: 'Antam Flat, Galeri24 and UBS Edge Lower' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram stagnan di Rp2.517.000 pada Minggu, sama seperti Sabtu, dan buyback tetap Rp2.293.000. Spread Rp224.000, sekitar 8,9%. Batangan 2 gram dicatat Rp4.974.000 dan 3 gram Rp7.436.000. Karena pasar global tutup di akhir pekan, harga Senin akan mencerminkan arah emas di awal pekan.',
            en: 'Antam’s 1-gram price held at Rp2,517,000 on Sunday, unchanged from Saturday, and buyback stayed at Rp2,293,000. The spread is Rp224,000, about 8.9%. The 2-gram bar is listed at Rp4,974,000 and the 3-gram bar at Rp7,436,000. With global markets closed for the weekend, Monday’s price will reflect gold’s direction at the start of the week.',
          },
          {
            id: 'Galeri24 turun Rp6.000 ke Rp2.456.000 dengan buyback Rp2.312.000 (spread Rp144.000, sekitar 5,9%), Rp61.000 lebih murah dari Antam dengan buyback Rp19.000 lebih tinggi. UBS turun Rp5.000 ke Rp2.480.000 dengan buyback Rp2.286.000 (spread Rp194.000, sekitar 7,8%), Rp37.000 di bawah Antam.',
            en: 'Galeri24 fell Rp6,000 to Rp2,456,000 with buyback at Rp2,312,000 (a Rp144,000 spread, about 5.9%), Rp61,000 cheaper than Antam with a buyback Rp19,000 higher. UBS fell Rp5,000 to Rp2,480,000 with buyback at Rp2,286,000 (a Rp194,000 spread, about 7.8%), Rp37,000 below Antam.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Rencana, Bukan Tebakan', en: 'Playbook: A Plan, Not a Guess' },
        paragraphs: [
          {
            id: 'Ketika mayoritas analis bearish, godaan untuk menebak dasar atau menjual panik sama-sama besar. Dengan spread Antam sekitar 8,9%, harga perlu naik sekitar 9,8% agar buyback menyamai harga beli hari ini, jadi emas fisik tetap paling cocok untuk jangka panjang, bukan untuk perdagangan mingguan.',
            en: 'When most analysts are bearish, the temptation to guess the bottom or to panic-sell is equally strong. With Antam’s spread near 8.9%, prices need to rise about 9.8% for the buyback to match today’s purchase price, so physical gold still suits the long term rather than weekly trading.',
          },
          {
            id: 'Membeli bertahap dalam jumlah tetap mengurangi risiko salah waktu, dan selisih spread antarmerek, dari sekitar 5,9% hingga 8,9%, layak dibandingkan sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'Buying fixed amounts in stages reduces timing risk, and the spread gap between brands, from about 5.9% to 8.9%, is worth comparing before buying. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Sepuluh dari 13 analis kini bearish. Pekan ini, penjualan ritel dan risalah Fed menentukan apakah $3.852 bertahan.',
      en: 'Ten of 13 analysts are now bearish. This week, retail sales and the Fed minutes decide whether $3,852 holds.',
    },
    callout: 'rates',
    image: withBase('/article-gold-bears-survey.png'),
    publishedAt: Date.parse('2026-11-15T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Wall Street bears abound after inflation sours Fed outlook, Main Street abandons bullish bias as gold drops below $3,900/oz', url: 'https://www.kitco.com/news/article/2026-11-13/wall-street-bears-abound-after-inflation-sours-fed-outlook-main-street' },
      { title: 'FinanceFeeds: Gold price today $3,879 Saturday, week ahead: FOMC minutes and retail sales', url: 'https://financefeeds.com/gold-price-today-3879-saturday-week-ahead-fomc-minutes-retail-sales-bull-4000-bear-3800/' },
      { title: 'RoboForex: Gold price forecast for next week, XAUUSD levels for 16–20 November 2026', url: 'https://roboforex.com/beginners/analytics/forex-forecast/gold/xau-usd-gold-weekly-forecast-2026-11-13/' },
      { title: 'iNews: Harga emas Antam hari ini 15 November 2026 masih stagnan', url: 'https://www.inews.id/news/nasional/harga-emas-antam-hari-ini-15-november-2026-masih-stagnan-cek-yang-termurah' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-steadies-3883-ppi-weekly-loss',
    category: 'macro',
    title: {
      id: 'Emas Stabil di $3.883 Usai PPI, tapi Tetap Rugi Mingguan',
      en: 'Gold Steadies at $3,883 After PPI but Still Posts a Weekly Loss',
    },
    excerpt: {
      id: 'PPI Oktober naik 0,3%, di bawah perkiraan 0,4%, tetapi inflasi produsen tahunan mencapai 6,5%. Emas spot naik tipis 0,18% ke sekitar $3.883 setelah menyentuh terendah 13 bulan di $3.852, sementara peluang kenaikan bunga Fed Desember bertahan di 89%. Antam naik Rp8.000 ke Rp2.517.000.',
      en: 'October PPI rose 0.3%, below the 0.4% forecast, but annual producer inflation reached 6.5%. Spot gold edged up 0.18% to about $3,883 after touching a 13-month low at $3,852, while the odds of a December Fed hike held at 89%. Antam rose Rp8,000 to Rp2,517,000.',
    },
    sections: [
      {
        heading: { id: 'PPI Lebih Lunak dari Perkiraan', en: 'A Softer PPI Than Expected' },
        paragraphs: [
          {
            id: 'Indeks harga produsen AS naik 0,3% pada Oktober, sedikit di bawah perkiraan 0,4%, setelah September direvisi ke 1,4%. Harga barang naik 0,5% dan jasa 0,2%. Namun secara tahunan inflasi produsen mencapai 6,5%, tertinggi sejak November 2022, dan indeks tanpa pangan, energi dan jasa perdagangan naik 0,5%, sama seperti September.',
            en: 'US producer prices rose 0.3% in October, slightly below the 0.4% forecast, after September was revised to 1.4%. Goods prices rose 0.5% and services 0.2%. On an annual basis, though, producer inflation reached 6.5%, the highest since November 2022, and the index excluding food, energy and trade services rose 0.5%, matching September.',
          },
          {
            id: 'Emas bereaksi dengan pemantulan kecil. Pada hari itu emas spot bergerak antara $3.874 dan $3.924, lalu ditutup di sekitar $3.883, naik $7 atau 0,18% menurut Kitco. Pemantulan ini datang sehari setelah emas menyentuh $3.852, terendah sejak Oktober 2025, dan tidak cukup untuk menghapus kerugian mingguan yang tajam.',
            en: 'Gold responded with a small bounce. Spot gold traded between $3,874 and $3,924 on the day, then ended near $3,883, up $7 or 0.18% according to Kitco. The bounce came a day after gold touched $3,852, its lowest since October 2025, and was not enough to erase a steep weekly loss.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Pemantulan Belum Cukup', en: 'Why the Bounce Is Not Enough' },
        paragraphs: [
          {
            id: 'Angka bulanan yang lebih lunak tidak mengubah gambaran besar. Pasar tetap memberi peluang 89% untuk kenaikan 25 bps pada rapat Fed 8–9 Desember dan 11% untuk 50 bps. Yield Treasury 10 tahun naik ke arah 5,15% dan yield 2 tahun di sekitar 4,86%, sementara indeks dolar bertahan di atas 103.',
            en: 'The softer monthly figure did not change the bigger picture. Markets still price an 89% chance of a 25 bp hike at the Fed’s 8–9 December meeting and 11% for 50 bp. The 10-year Treasury yield rose toward 5.15% and the 2-year sits near 4.86%, while the dollar index held above 103.',
          },
          {
            id: 'Pasar tenaga kerja juga masih kuat: ekonomi AS menambah 165.000 pekerjaan pada Oktober dan pengangguran turun ke 4,1%. Satu-satunya kabar yang meringankan adalah minyak, yang turun dua pekan beruntun dengan Brent di $95,84 dan WTI di $88,56. Bagi emas yang tidak memberi bunga, yield di atas 5% tetap menjadi hambatan utama.',
            en: 'The labour market is also still firm: the US economy added 165,000 jobs in October and unemployment fell to 4.1%. The only relief came from oil, which fell for a second straight week with Brent at $95.84 and WTI at $88.56. For non-yielding gold, yields above 5% remain the main headwind.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 5,5% dalam sebulan dan kini sekitar 31% di bawah rekor $5.608,35 dari Januari. Support terdekat adalah titik terendah $3.852, lalu $3.823. RoboForex menilai penembusan di bawah $3.852 membuka jalan ke $3.777.',
            en: 'Trading Economics shows gold down about 5.5% on the month and now about 31% below January’s $5,608.35 record. The nearest support is the $3,852 low, then $3,823. RoboForex says a break below $3,852 opens the way to $3,777.',
          },
          {
            id: 'Di atas, resistance berada di $3.903–$3.934, lalu target pemulihan $3.970. Pekan depan ada dua ujian: penjualan ritel Oktober pada Selasa dan risalah rapat Fed pada Rabu 18 November. Data ritel yang kuat atau risalah yang hawkish bisa menguji $3.852 lagi; angka yang lemah bisa memberi ruang ke arah $3.934–$3.970.',
            en: 'Above, resistance sits at $3,903–$3,934, then a recovery target at $3,970. Next week brings two tests: October retail sales on Tuesday and the Fed minutes on Wednesday, 18 November. Strong retail data or hawkish minutes could test $3,852 again; weak numbers could leave room toward $3,934–$3,970.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik, Galeri24 dan UBS Lebih Murah', en: 'Antam Rises, Galeri24 and UBS Cheaper' },
        paragraphs: [
          {
            id: 'Logam Mulia menaikkan Antam 1 gram Rp8.000 ke Rp2.517.000 pada Sabtu, dan buyback ikut naik Rp8.000 ke Rp2.293.000. Spread tetap Rp224.000, sekitar 8,9%. Batangan 10 gram kini Rp24.665.000 dan 100 gram Rp245.912.000.',
            en: 'Logam Mulia raised Antam’s 1-gram price by Rp8,000 to Rp2,517,000 on Saturday, and buyback also rose Rp8,000 to Rp2,293,000. The spread stays at Rp224,000, about 8.9%. The 10-gram bar is now Rp24,665,000 and the 100-gram bar Rp245,912,000.',
          },
          {
            id: 'Galeri24 mencatat Rp2.462.000 dengan buyback Rp2.317.000 (spread Rp145.000, sekitar 5,9%), Rp55.000 lebih murah dari Antam dengan buyback Rp24.000 lebih tinggi. UBS mencatat Rp2.485.000 dengan buyback Rp2.292.000 (spread Rp193.000, sekitar 7,8%), Rp32.000 di bawah Antam dengan buyback hampir sama.',
            en: 'Galeri24 lists Rp2,462,000 with buyback at Rp2,317,000 (a Rp145,000 spread, about 5.9%), Rp55,000 cheaper than Antam with a buyback Rp24,000 higher. UBS lists Rp2,485,000 with buyback at Rp2,292,000 (a Rp193,000 spread, about 7.8%), Rp32,000 below Antam with almost the same buyback.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Sabar di Tengah Yield Tinggi', en: 'Playbook: Patience Amid High Yields' },
        paragraphs: [
          {
            id: 'Permintaan struktural belum hilang. Bank sentral membeli 321 ton pada kuartal III, naik 42% secara tahunan, dan sekitar 675 ton sepanjang tahun ini, sementara PBoC menambah 25,8 ton pada Oktober, bulan ke-24 berturut-turut. Tekanan jangka pendek datang dari yield dan dolar, bukan dari hilangnya pembeli jangka panjang.',
            en: 'Structural demand has not gone away. Central banks bought 321 tonnes in Q3, up 42% year on year, and about 675 tonnes so far this year, while the PBoC added 25.8 tonnes in October, its 24th straight month. The short-term pressure comes from yields and the dollar, not from long-term buyers disappearing.',
          },
          {
            id: 'Dengan spread Antam sekitar 8,9%, harga perlu naik sekitar 9,8% agar buyback menyamai harga beli hari ini. Membeli bertahap dalam jumlah tetap lebih masuk akal daripada menebak dasar, dan perbedaan spread antarmerek, dari sekitar 5,9% hingga 8,9%, layak dibandingkan sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'With Antam’s spread near 8.9%, prices need to rise about 9.8% for the buyback to match today’s purchase price. Buying fixed amounts in stages makes more sense than guessing the bottom, and the spread gap between brands, from about 5.9% to 8.9%, is worth comparing before buying. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'PPI bulanan lebih lunak, tetapi selama yield 10 tahun di dekat 5,15% dan peluang kenaikan bunga 89%, pemantulan emas tetap terbatas.',
      en: 'Monthly PPI came in softer, but with the 10-year yield near 5.15% and hike odds at 89%, gold’s bounce stays limited.',
    },
    callout: 'rates',
    image: withBase('/article-gold-steadies-ppi.png'),
    publishedAt: Date.parse('2026-11-14T02:53:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold posts steep weekly loss as Treasury yields rise, Fed tightening bets persist', url: 'https://www.kitco.com/news/article/2026-11-13/gold-posts-steep-weekly-loss-treasury-yields-rise-fed-tightening-bets' },
      { title: 'Kitco: Gold rebounds from 13-month low as PPI complicates Fed outlook', url: 'https://www.kitco.com/news/article/2026-11-13/gold-rebounds-13-month-low-ppi-complicates-fed-outlook-kitco-am-report' },
      { title: 'Trading Economics: Gold price, news and forecast', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold price today $3,888 Friday on PPI day after a 13-month low', url: 'https://financefeeds.com/gold-price-today-3888-friday-ppi-day-after-13-month-low-bull-3963-bear-3800/' },
      { title: 'Mitrade: Gold hit a one-year low while central banks bought 321 tonnes', url: 'https://www.mitrade.com/insights/commodity-analysis/gold/gold-one-year-low-central-banks-20261113J1040' },
      { title: 'Antara: Harga emas Antam pada Sabtu naik Rp8.000 menjadi Rp2,517 juta/gr', url: 'https://www.antaranews.com/berita/5853411/harga-emas-antam-pada-sabtu-naik-rp8000-menjadi-rp2517-juta-gr' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-one-year-low-3852-ppi-test',
    category: 'macro',
    title: {
      id: 'Emas Sentuh Terendah Setahun di $3.852 Jelang Ujian PPI',
      en: 'Gold Hits a One-Year Low at $3,852 Ahead of the PPI Test',
    },
    excerpt: {
      id: 'Emas spot anjlok 2,8% dan ditutup di $3.876, penutupan terendah dalam lebih dari setahun, saat dolar mencapai tertinggi 19 bulan dan yield 10 tahun di sekitar 5,10%. Pagi ini emas memantul ke sekitar $3.910. Antam turun Rp9.000 ke Rp2.509.000 dan spread melebar ke sekitar 8,9%.',
      en: 'Spot gold slumped 2.8% to close at $3,876, its lowest close in more than a year, as the dollar hit a 19-month high and the 10-year yield sat near 5.10%. This morning gold bounced to about $3,910. Antam fell Rp9,000 to Rp2,509,000 and its spread widened to about 8.9%.',
    },
    sections: [
      {
        heading: { id: 'Hari Terburuk Sejak Tembus $4.000', en: 'The Worst Day Since the $4,000 Break' },
        paragraphs: [
          {
            id: 'Tekanan jual berlanjut pada Kamis. Emas spot turun 2,8% dan ditutup di $3.876, penutupan terendah dalam lebih dari setahun, setelah sempat menyentuh $3.852 di dalam sesi. Ini hari ketiga berturut-turut emas berada di bawah $4.000.',
            en: 'The selling continued on Thursday. Spot gold fell 2.8% to close at $3,876, its lowest close in more than a year, after touching $3,852 intraday. It was the third straight day with gold below $4,000.',
          },
          {
            id: 'Data klaim pengangguran mingguan tidak memberi pertolongan. Klaim awal naik ke 200.000, di atas perkiraan 195.000, sementara klaim lanjutan turun ke 1,697 juta. Kitco mencatat emas justru menyentuh titik terendah sesi setelah rilis itu. Pagi ini emas memantul ke sekitar $3.910, naik 0,87% menurut Trading Economics, tetapi tetap menuju kerugian mingguan yang tajam.',
            en: 'The weekly jobless data offered no help. Initial claims rose to 200,000, above the 195,000 forecast, while continuing claims fell to 1.697 million. Kitco notes gold hit its session lows after the release. This morning gold bounced to about $3,910, up 0.87% according to Trading Economics, but it is still headed for a sharp weekly loss.',
          },
        ],
      },
      {
        heading: { id: 'Dolar dan Yield Masih Memegang Kendali', en: 'The Dollar and Yields Still in Charge' },
        paragraphs: [
          {
            id: 'Indeks dolar naik ke 103,21, tertinggi dalam 19 bulan, dan yield Treasury 10 tahun berada di sekitar 5,10%. Bagi emas yang tidak memberi bunga, kombinasi ini membuat biaya menahan emas makin mahal, terutama bagi investor di luar AS.',
            en: 'The dollar index rose to 103.21, a 19-month high, and the 10-year Treasury yield sits near 5.10%. For non-yielding gold, that combination raises the cost of holding it, especially for investors outside the US.',
          },
          {
            id: 'Trading Economics mencatat pasar memberi peluang sekitar 85% untuk kenaikan 25 bps pada Desember dan 15% untuk kenaikan 50 bps, dengan kenaikan lanjutan diperkirakan tahun depan. Harga minyak juga naik setelah Trump menyebut AS tidak lagi membutuhkan kesepakatan dengan Iran, menambah kekhawatiran inflasi.',
            en: 'Trading Economics says markets price about an 85% chance of a 25 bp hike in December and 15% for a 50 bp hike, with further hikes expected next year. Oil also rose after Trump said the US no longer needed a deal with Iran, adding to inflation worries.',
          },
        ],
      },
      {
        heading: { id: 'Level Kunci dan Ujian PPI', en: 'Key Levels and the PPI Test' },
        paragraphs: [
          {
            id: 'Emas kini turun sekitar 4,8% dalam sebulan dan sekitar 30% di bawah rekor $5.608,35 dari Januari. Support terdekat ada di titik terendah Kamis $3.852 dan level $3.850 yang disorot Goldman Sachs, meski bank itu tetap menargetkan $5.400 pada 2027. Di atas, $3.944 lalu $4.000 menjadi resistance.',
            en: 'Gold is now down about 4.8% on the month and about 30% below January’s $5,608.35 record. The nearest support is Thursday’s $3,852 low and the $3,850 level flagged by Goldman Sachs, even as the bank keeps a $5,400 target for 2027. Above, $3,944 and then $4,000 act as resistance.',
          },
          {
            id: 'Malam ini pasar menunggu PPI Oktober. Setelah CPI yang panas, PPI yang juga tinggi bisa memperkuat taruhan kenaikan 50 bps dan menekan emas ke $3.850; angka yang lebih lunak bisa memberi ruang pemantulan ke arah $3.944–$4.000. Keputusan Fed berikutnya jatuh pada 9 Desember.',
            en: 'Tonight markets await October PPI. After the hot CPI, another high reading could strengthen bets on a 50 bp hike and push gold toward $3,850; a softer print could leave room for a bounce toward $3,944–$4,000. The next Fed decision falls on 9 December.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Spread Mendekati 9%', en: 'Antam Falls, Spread Nears 9%' },
        paragraphs: [
          {
            id: 'Logam Mulia menurunkan Antam 1 gram Rp9.000 ke Rp2.509.000 pada Jumat. Buyback turun lebih dalam, Rp31.000 ke Rp2.285.000, sehingga spread melebar dari Rp202.000 ke Rp224.000, atau dari sekitar 8,0% ke 8,9%. Batangan 10 gram kini Rp24.585.000 dan 100 gram Rp245.112.000.',
            en: 'Logam Mulia cut Antam’s 1-gram price by Rp9,000 to Rp2,509,000 on Friday. Buyback fell further, by Rp31,000 to Rp2,285,000, so the spread widened from Rp202,000 to Rp224,000, or from about 8.0% to 8.9%. The 10-gram bar is now Rp24,585,000 and the 100-gram bar Rp245,112,000.',
          },
          {
            id: 'Galeri24 turun Rp13.000 ke Rp2.483.000 dengan buyback Rp2.337.000 (spread Rp146.000, sekitar 5,9%), sehingga kini Rp26.000 lebih murah dari Antam dan buyback-nya Rp52.000 lebih tinggi. UBS turun Rp12.000 ke Rp2.508.000 dengan buyback Rp2.312.000 (spread Rp196.000, sekitar 7,8%), Rp1.000 di bawah Antam dengan buyback Rp27.000 lebih tinggi.',
            en: 'Galeri24 fell Rp13,000 to Rp2,483,000 with buyback at Rp2,337,000 (a Rp146,000 spread, about 5.9%), so it is now Rp26,000 cheaper than Antam with a buyback Rp52,000 higher. UBS fell Rp12,000 to Rp2,508,000 with buyback at Rp2,312,000 (a Rp196,000 spread, about 7.8%), Rp1,000 below Antam with a buyback Rp27,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Permintaan Struktural vs Tekanan Jangka Pendek', en: 'Playbook: Structural Demand vs Short-Term Pressure' },
        paragraphs: [
          {
            id: 'Di balik penurunan, bank sentral tetap membeli. Pembelian sektor resmi mencapai 321 ton pada kuartal III, naik 42% secara tahunan, sekitar 675 ton sepanjang tahun ini, dan PBoC menambah 25,8 ton pada Oktober, bulan ke-24 berturut-turut. Kepemilikan ETF emas global juga berada di rekor 4.256 ton. Tekanan jangka pendek lebih banyak datang dari penjualan di pasar berjangka.',
            en: 'Beneath the slide, central banks keep buying. Official-sector purchases reached 321 tonnes in Q3, up 42% year on year, about 675 tonnes so far this year, and the PBoC added 25.8 tonnes in October, its 24th straight month. Global gold ETF holdings also sit at a record 4,256 tonnes. The short-term pressure has come mostly from selling in the futures market.',
          },
          {
            id: 'Dengan spread Antam sekitar 8,9%, harga perlu naik sekitar 9,8% agar buyback menyamai harga beli hari ini. Karena itu membeli bertahap dalam jumlah tetap lebih masuk akal daripada menebak dasar, dan selisih spread antarmerek layak dibandingkan sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'With Antam’s spread near 8.9%, prices need to rise about 9.8% for the buyback to match today’s purchase price. That makes buying fixed amounts in stages more sensible than guessing the bottom, and the spread gap between brands is worth comparing before buying. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Dolar di puncak 19 bulan dan yield 10 tahun di sekitar 5,10% menyeret emas ke penutupan terendah dalam lebih dari setahun.',
      en: 'A dollar at a 19-month high and a 10-year yield near 5.10% dragged gold to its lowest close in more than a year.',
    },
    callout: 'rates',
    image: withBase('/article-gold-one-year-low-ppi.png'),
    publishedAt: Date.parse('2026-11-13T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Mitrade: Gold hit a one-year low while central banks bought 321 tonnes', url: 'https://www.mitrade.com/insights/commodity-analysis/gold/gold-one-year-low-central-banks-20261113J1040' },
      { title: 'Kitco: Gold price tests $3,900/oz after U.S. weekly jobless claims rise to 200k', url: 'https://www.kitco.com/news/article/2026-11-12/gold-price-tests-3900oz-after-us-weekly-jobless-claims-rise-200k' },
      { title: 'Trading Economics: Gold price, news and forecast', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Akurat: Harga emas Antam hari ini 13 November 2026, semua ukuran turun, 1 gram jadi Rp2.509.000', url: 'https://www.akurat.co/keuangan/906424/harga-emas-antam-hari-ini-13-november-2026-semua-ukuran-turun-1-gram-jadi-rp2-509-000' },
      { title: 'Antara: Harga emas Antam turun Rp9.000 menjadi Rp2,509 juta/gr', url: 'https://megapolitan.antaranews.com/berita/561887/jumat-13-11-2026-hari-ini-harga-emas-antam-turun-rp9000-menjadi-rp2509-juta-gr' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-breaks-below-4000-fed-hawks',
    category: 'macro',
    title: {
      id: 'Emas Tembus ke Bawah $4.000 Saat Pejabat Fed Makin Hawkish',
      en: 'Gold Breaks Below $4,000 as Fed Officials Turn More Hawkish',
    },
    excerpt: {
      id: 'Emas spot turun 1,2% ke $3.983 pada Rabu setelah Waller membuka peluang kenaikan 50 bps dan Logan melihat dua kenaikan lagi. Pagi ini emas bertahan di sekitar $3.982, dan zona $3.942–$4.000 kini jadi ujian. Antam turun Rp12.000 ke Rp2.518.000 dengan spread melebar ke sekitar 8%.',
      en: 'Spot gold fell 1.2% to $3,983 on Wednesday after Waller opened the door to a 50 bp hike and Logan saw two more hikes. This morning gold holds near $3,982, and the $3,942–$4,000 zone is now the test. Antam fell Rp12,000 to Rp2,518,000 with its spread widening to about 8%.',
    },
    sections: [
      {
        heading: { id: 'Rebound Pagi yang Gagal Bertahan', en: 'A Morning Rebound That Didn’t Last' },
        paragraphs: [
          {
            id: 'Emas sempat mencoba bangkit setelah anjlok akibat CPI panas. Pada sesi London Rabu, emas spot naik 0,6% ke $4.055 dan mencapai tertinggi harian $4.066,77. Namun di sesi New York harga berbalik dan turun 1,2% ke $3.983,55, sementara emas berjangka Desember turun sekitar 1% ke $3.991,50.',
            en: 'Gold tried to recover after the hot-CPI slump. In London trade on Wednesday, spot gold rose 0.6% to $4,055 and hit a daily high of $4,066.77. But in New York the price reversed and fell 1.2% to $3,983.55, while December futures fell about 1% to $3,991.50.',
          },
          {
            id: 'Kitco mencatat ini pertama kalinya emas jatuh di bawah level kritis $4.000 setelah bertahan di sekitar level itu selama kurang lebih dua pekan. Pagi ini emas bertahan di sekitar $3.982, turun tipis 0,14% menurut Trading Economics. Sementara itu paladium melonjak 5,2% ke $1.078,56, tertinggi sejak 22 Oktober.',
            en: 'Kitco notes this is the first time gold has fallen below the critical $4,000 level after holding support near it for about two weeks. This morning gold holds near $3,982, down a slim 0.14% according to Trading Economics. Palladium, meanwhile, jumped 5.2% to $1,078.56, its highest since 22 October.',
          },
        ],
      },
      {
        heading: { id: 'Paduan Suara Hawkish dari Fed', en: 'A Hawkish Chorus From the Fed' },
        paragraphs: [
          {
            id: 'Pemicunya adalah komentar pejabat Fed setelah CPI inti Oktober naik 0,3%. Gubernur Christopher Waller menyebut kenaikan setengah poin layak dipertimbangkan pada Desember bila CPI inti sekitar 0,3% atau lebih. Presiden Fed Dallas Lorie Logan melihat perlunya dua kenaikan 25 bps lagi, Presiden Fed Chicago Austan Goolsbee menyebut laporan CPI "nyaris mengkhawatirkan", dan Gubernur Michelle Bowman mengatakan tekanan inflasi bertahan lebih lama dari harapannya.',
            en: 'The trigger was Fed officials’ comments after October core CPI rose 0.3%. Governor Christopher Waller said a half-point hike should be considered in December if core CPI was around 0.3% or higher. Dallas Fed President Lorie Logan saw a need for two more 25 bp hikes, Chicago Fed President Austan Goolsbee called the CPI report "borderline disturbing", and Governor Michelle Bowman said inflation pressures had persisted longer than she had hoped.',
          },
          {
            id: 'Pasar kini memperkirakan peluang kenaikan bunga Desember sekitar 91% dan total tambahan pengetatan hampir 75 bps, sementara CME FedWatch memberi peluang 13,2% untuk kenaikan 50 bps. Indeks dolar naik 0,15% ke sekitar 103,0 dan yield 10 tahun di sekitar 4,99%. Meredanya permintaan aset aman seiring kemajuan diplomasi AS–Iran ikut menekan emas.',
            en: 'Markets now put the odds of a December hike near 91% and price nearly 75 bp of further tightening in total, while CME FedWatch gives a 13.2% chance of a 50 bp hike. The dollar index rose 0.15% to about 103.0 and the 10-year yield sits near 4.99%. Fading safe-haven demand as US–Iran diplomacy gains momentum also weighed on gold.',
          },
        ],
      },
      {
        heading: { id: 'Level yang Diawasi', en: 'The Levels to Watch' },
        paragraphs: [
          {
            id: 'Emas kini turun sekitar 4,3% dalam sebulan dan sekitar 29% di bawah rekor $5.608,35 dari Januari. Fawad Razaqzada dari FOREX.com menyebut zona $3.942–$4.000 sebagai support kritis. Bila zona itu jebol secara meyakinkan, target berikutnya ada di sekitar $3.870, lalu $3.738. Di atas, resistance berada di $4.106–$4.140.',
            en: 'Gold is now down about 4.3% on the month and about 29% below January’s $5,608.35 record. FOREX.com’s Fawad Razaqzada sees $3,942–$4,000 as the critical support zone. A decisive break would put the next targets near $3,870, then $3,738. Above, resistance sits at $4,106–$4,140.',
          },
          {
            id: 'Bart Melek dari TD Securities memperkirakan uji ulang support di dekat $3.900 karena bunga yang lebih tinggi dan dolar yang lebih kuat, dan menilai harga bisa bertahan di bagian bawah kisaran $3.900–$4.200. Malam ini pasar menunggu klaim pengangguran mingguan, lalu PPI pada Jumat 13 November dan keputusan Fed pada 9 Desember.',
            en: 'TD Securities’ Bart Melek expects a retest of support near $3,900 on higher rates and a stronger dollar, and sees prices staying near the bottom of a $3,900–$4,200 range. Tonight markets await weekly jobless claims, then PPI on Friday 13 November and the Fed decision on 9 December.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Spread Tembus 8%', en: 'Antam Falls, Spread Reaches 8%' },
        paragraphs: [
          {
            id: 'Logam Mulia menurunkan Antam 1 gram Rp12.000 (sekitar 0,5%) ke Rp2.518.000 pada Kamis. Buyback turun lebih dalam, Rp22.000 ke Rp2.316.000, sehingga spread melebar dari Rp192.000 ke Rp202.000, atau dari sekitar 7,6% ke 8,0%. Batangan 10 gram kini Rp24.675.000 dan 100 gram Rp246.012.000.',
            en: 'Logam Mulia cut Antam’s 1-gram price by Rp12,000 (about 0.5%) to Rp2,518,000 on Thursday. Buyback fell further, by Rp22,000 to Rp2,316,000, so the spread widened from Rp192,000 to Rp202,000, or from about 7.6% to 8.0%. The 10-gram bar is now Rp24,675,000 and the 100-gram bar Rp246,012,000.',
          },
          {
            id: 'Galeri24 turun Rp22.000 ke Rp2.496.000 dengan buyback Rp2.349.000 (spread Rp147.000, sekitar 5,9%), sehingga kini Rp22.000 lebih murah dari Antam dan buyback-nya Rp33.000 lebih tinggi. UBS juga turun Rp22.000 ke Rp2.520.000 dengan buyback Rp2.324.000 (spread Rp196.000, sekitar 7,8%), hanya Rp2.000 di atas Antam.',
            en: 'Galeri24 fell Rp22,000 to Rp2,496,000 with buyback at Rp2,349,000 (a Rp147,000 spread, about 5.9%), so it is now Rp22,000 cheaper than Antam with a buyback Rp33,000 higher. UBS also fell Rp22,000 to Rp2,520,000 with buyback at Rp2,324,000 (a Rp196,000 spread, about 7.8%), just Rp2,000 above Antam.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Sabar di Bawah $4.000', en: 'Playbook: Patience Below $4,000' },
        paragraphs: [
          {
            id: 'Permintaan struktural belum hilang. TD mencatat bank sentral telah membeli 675 ton emas sepanjang tahun ini, naik 6% dari periode yang sama 2025, dan World Gold Council melaporkan pembelian sektor resmi 321 ton pada kuartal III, naik 42% secara tahunan. Namun TD menilai pembelian itu mungkin belum cukup mengimbangi melemahnya permintaan investasi dalam jangka pendek.',
            en: 'Structural demand has not gone away. TD notes central banks have bought 675 tonnes of gold so far this year, up 6% from the same period of 2025, and the World Gold Council reported official-sector purchases of 321 tonnes in Q3, up 42% year on year. But TD thinks that buying may not offset weaker investment demand in the short term.',
          },
          {
            id: 'Dengan spread Antam sekitar 8%, harga perlu naik sekitar 8,7% agar buyback menyamai harga beli hari ini, jadi membeli bertahap dalam jumlah tetap lebih masuk akal daripada mengejar titik terendah. Bila PPI Jumat panas, uji $3.900 menjadi skenario yang diawasi; bila lebih lunak, emas punya ruang kembali ke atas $4.000. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'With Antam’s spread near 8%, prices need to rise about 8.7% for the buyback to match today’s purchase price, so buying fixed amounts in stages makes more sense than chasing the bottom. If Friday’s PPI is hot, a test of $3,900 is the scenario to watch; if it is softer, gold has room to climb back above $4,000. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Rebound ke $4.066 hanya bertahan beberapa jam; komentar Waller dan Logan mendorong emas ke bawah $4.000 untuk pertama kalinya dalam dua pekan.',
      en: 'The rebound to $4,066 lasted only hours; Waller’s and Logan’s comments pushed gold below $4,000 for the first time in two weeks.',
    },
    callout: 'rates',
    image: withBase('/article-gold-below-4000-fed-hawks.png'),
    publishedAt: Date.parse('2026-11-12T03:30:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold prices fall below $4,000 as analysts warn of further losses toward $3,900', url: 'https://www.kitco.com/news/article/2026-11-11/gold-prices-fall-below-4000-analysts-warn-further-losses-toward-3900' },
      { title: 'Guardian Gold: Overnight summary, precious metals prices 12/11/2026', url: 'https://guardian-gold.com.au/market-updates/overnight-summary-precious-metals-prices-12-11-2026/' },
      { title: 'Investing.com: Gold clings below $4,000 as inflation fears fuel bets on bigger Fed hikes', url: 'https://www.investing.com/news/commodities-news/gold-clings-below-4000-as-inflation-fears-fuel-bets-on-bigger-fed-hikes-5020139' },
      { title: 'Trading Economics: Gold price, news and forecast', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kumparan: Harga emas Antam turun jadi Rp2.518.000/gram, Galeri24 di Rp2.496.000/gram', url: 'https://kumparan.com/kumparanbisnis/harga-emas-antam-turun-jadi-rp-2-518-000-gram-galeri24-di-rp-2-496-000-gram-28Yaumq1ZDP' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-hot-cpi-drops-4030-fed-hike-priced',
    category: 'macro',
    title: {
      id: 'CPI Panas Seret Emas ke $4.030; Kenaikan Bunga Fed Desember Nyaris Pasti',
      en: 'Hot CPI Drags Gold to $4,030; a December Fed Hike Is Now Nearly Certain',
    },
    excerpt: {
      id: 'CPI Oktober naik 0,4% dan inti 0,3%, keduanya di atas perkiraan. Emas spot turun 2,7% ke $4.028, yield 10 tahun sempat menembus 5% dan peluang kenaikan bunga Fed Desember naik ke sekitar 91%. Antam turun Rp30.000 ke Rp2.530.000.',
      en: 'October CPI rose 0.4% with core at 0.3%, both above forecasts. Spot gold fell 2.7% to $4,028, the 10-year yield briefly topped 5% and the odds of a December Fed hike rose to about 91%. Antam fell Rp30,000 to Rp2,530,000.',
    },
    sections: [
      {
        heading: { id: 'CPI di Atas Perkiraan', en: 'CPI Beats Forecasts' },
        paragraphs: [
          {
            id: 'Indeks harga konsumen AS naik 0,4% pada Oktober, di atas perkiraan 0,3%, dan CPI inti naik 0,3% dibanding perkiraan 0,2%. Angka headline memang melambat dari 0,6% pada September, tetapi inti bertahan di 0,3% dan energi masih naik 0,7%. Perubahan tahunan tidak dipublikasikan karena data Oktober 2025 tidak terkumpul.',
            en: 'US consumer prices rose 0.4% in October, above the 0.3% forecast, and core CPI rose 0.3% against 0.2% expected. Headline did slow from September’s 0.6%, but core held at 0.3% and energy still rose 0.7%. Annual changes were not published because October 2025 data were not collected.',
          },
          {
            id: 'Emas langsung tertekan. Reuters mencatat emas spot turun 2,7% ke $4.028,39 per ons pada Selasa sore waktu AS, sekitar $113 di bawah penutupan Senin di $4.141,14. Emas berjangka Desember ditutup turun 2,0% di $4.030,20 setelah dibuka di $4.149, dan perak anjlok 3,95% ke $51,30.',
            en: 'Gold came under immediate pressure. Reuters reported spot gold down 2.7% at $4,028.39 an ounce on Tuesday afternoon US time, about $113 below Monday’s $4,141.14 close. December gold futures settled 2.0% lower at $4,030.20 after opening at $4,149, and silver slumped 3.95% to $51.30.',
          },
        ],
      },
      {
        heading: { id: 'Fed, Yield dan Dolar', en: 'The Fed, Yields and the Dollar' },
        paragraphs: [
          {
            id: 'Data ini memperkuat taruhan kenaikan bunga. Trading Economics mencatat peluang kenaikan bunga Desember sekitar 91%, naik dari 84% sehari sebelumnya, dan menurut CME FedWatch peluang kenaikan 50 bps naik ke 10% dari 0%. Gubernur Fed Christopher Waller sebelumnya menyebut langkah setengah poin layak dipertimbangkan pada rapat Desember.',
            en: 'The data strengthened hike bets. Trading Economics puts the odds of a December hike near 91%, up from 84% a day earlier, and on CME FedWatch the chance of a 50 bp hike rose to 10% from 0%. Fed Governor Christopher Waller had said a half-point move should be considered at the December meeting.',
          },
          {
            id: 'Yield 10 tahun AS naik 10 bps ke 4,98% dan sempat di atas 5%, sementara indeks dolar naik 0,58% ke 102,25. Yield yang lebih tinggi menaikkan biaya peluang memegang emas, dan dolar yang lebih kuat membuat emas lebih mahal bagi pembeli di luar AS. Brent justru turun 1,17% ke $91,49, tetapi kali ini minyak murah tidak cukup menolong emas.',
            en: 'The US 10-year yield rose 10 bp to 4.98% and briefly traded above 5%, while the dollar index rose 0.58% to 102.25. Higher yields raise the opportunity cost of holding gold, and a stronger dollar makes gold dearer for buyers outside the US. Brent actually fell 1.17% to $91.49, but this time cheaper oil was not enough to help gold.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Pagi ini emas stabil di sekitar $4.042, naik tipis 0,24% menurut Trading Economics. Namun emas kini turun sekitar 3,1% dalam sebulan dan berada sekitar 27,9% di bawah rekor $5.608,35 dari Januari. Lonjakan Senin ke $4.141 ternyata hanya bertahan satu hari.',
            en: 'This morning gold is steady near $4,042, up a slim 0.24% according to Trading Economics. But gold is now down about 3.1% on the month and about 27.9% below January’s $5,608.35 record. Monday’s jump to $4,141 lasted only a day.',
          },
          {
            id: 'Standard Chartered menyebut emas masih diperdagangkan di atas level kritis $4.000, dan itu support utama yang diawasi. Di atas, $4.150 yang gagal ditembus Senin kini menjadi resistance. Data berikutnya adalah PPI pada Jumat 13 November, lalu keputusan Fed pada 9 Desember.',
            en: 'Standard Chartered says gold still trades above the critical $4,000 mark, and that is the main support traders watch. Above, $4,150, which Monday failed to break, is now resistance. The next data point is PPI on Friday 13 November, then the Fed decision on 9 December.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Spread Melebar', en: 'Antam Falls, Spread Widens' },
        paragraphs: [
          {
            id: 'Logam Mulia menurunkan Antam 1 gram Rp30.000 (sekitar 1,2%) ke Rp2.530.000 pada Rabu. Buyback turun lebih dalam, Rp37.000 ke Rp2.338.000, sehingga spread melebar dari Rp185.000 ke Rp192.000, atau dari sekitar 7,2% ke 7,6%. Batangan 10 gram kini Rp24.795.000 dan 100 gram Rp247.212.000.',
            en: 'Logam Mulia cut Antam’s 1-gram price by Rp30,000 (about 1.2%) to Rp2,530,000 on Wednesday. Buyback fell further, by Rp37,000 to Rp2,338,000, so the spread widened from Rp185,000 to Rp192,000, or from about 7.2% to 7.6%. The 10-gram bar is now Rp24,795,000 and the 100-gram bar Rp247,212,000.',
          },
          {
            id: 'Situs Galeri24 masih mencantumkan Galeri24 di Rp2.518.000 dengan buyback Rp2.370.000 (spread Rp148.000, sekitar 5,9%), sehingga selisihnya dengan Antam menyempit ke Rp12.000. UBS turun Rp30.000 ke Rp2.542.000 dengan buyback tetap Rp2.344.000 (spread Rp198.000, sekitar 7,8%). Buyback Galeri24 kini Rp32.000 di atas Antam.',
            en: 'The Galeri24 site still lists Galeri24 at Rp2,518,000 with buyback at Rp2,370,000 (a Rp148,000 spread, about 5.9%), so its gap to Antam narrowed to Rp12,000. UBS fell Rp30,000 to Rp2,542,000 with buyback unchanged at Rp2,344,000 (a Rp198,000 spread, about 7.8%). Galeri24’s buyback is now Rp32,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: $4.000 Jadi Ujian', en: 'Playbook: $4,000 Is the Test' },
        paragraphs: [
          {
            id: 'Skenarionya kini lebih jelas. Bila PPI Jumat juga panas dan peluang kenaikan 50 bps terus naik, emas bisa menguji $4.000 lagi. Bila PPI lebih lunak, emas punya ruang untuk pulih ke arah $4.150. Harga Antam biasanya menyesuaikan pada pembaruan pagi berikutnya.',
            en: 'The scenarios are clearer now. If Friday’s PPI is also hot and the odds of a 50 bp hike keep rising, gold could test $4,000 again. If PPI is softer, gold has room to recover toward $4,150. Antam’s price usually adjusts at the next morning’s update.',
          },
          {
            id: 'Bagi investor rupiah, membeli dalam jumlah tetap secara berkala tetap lebih masuk akal daripada menebak keputusan Fed, apalagi spread sekitar 6–8% di semua merek berarti harga perlu naik cukup jauh sebelum posisi baru impas. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'For rupiah investors, buying fixed amounts on a schedule still makes more sense than guessing the Fed’s decision, especially since spreads of about 6–8% across brands mean prices must rise a fair way before a new position breaks even. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'CPI inti 0,3% menghapus lonjakan Senin dalam sehari; kini $4.000 dan PPI Jumat menjadi ujian berikutnya.',
      en: 'A 0.3% core CPI erased Monday’s jump in a day; now $4,000 and Friday’s PPI are the next test.',
    },
    callout: 'rates',
    image: withBase('/article-gold-hot-cpi-4030.png'),
    publishedAt: Date.parse('2026-11-11T03:15:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'MarketScreener (Reuters): Gold falls nearly 3% as CPI tops forecasts, lifting dollar and yields', url: 'https://www.marketscreener.com/news/gold-drops-1-on-hawkish-fed-comments-ahead-of-us-inflation-data-ce785edada8ff02c' },
      { title: 'Kitco: Gold prices down 2% on the day as US CPI rises more than expected', url: 'https://www.kitco.com/news/article/2026-11-10/gold-prices-down-2-day-us-cpi-rises-more-expected' },
      { title: 'Guardian Gold: Overnight summary, precious metals prices 11/11/2026', url: 'https://guardian-gold.com.au/market-updates/overnight-summary-precious-metals-prices-11-11-2026/' },
      { title: 'Trading Economics: Gold price, news and forecast', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold price today $4,112 Monday as Tuesday’s CPI sets the December hike odds', url: 'https://financefeeds.com/gold-price-today-4112-monday-before-cpi-10-november-bull-4150-bear-4000/' },
      { title: 'Kumparan: Harga emas Antam turun jadi Rp2.530.000/gram, Galeri24 di Rp2.518.000/gram', url: 'https://kumparan.com/kumparanbisnis/harga-emas-antam-turun-jadi-rp-2-530-000-gram-galeri24-di-rp-2-518-000-gram-28YCQHhOWiS' },
      { title: 'CNBC Indonesia: Ambruk! Harga emas Antam Logam Mulia hari ini jatuh Rp30.000', url: 'https://www.cnbcindonesia.com/research/20261111092310-128-784127/ambruk-harga-emas-antam-logam-mulia-hari-ini-jatuh-rp-30000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-cpi-day-4140-hike-odds-84',
    category: 'macro',
    title: {
      id: 'Emas Sentuh $4.141 Jelang CPI, tapi Peluang Kenaikan Bunga Fed Naik ke 84%',
      en: 'Gold Touches $4,141 Ahead of CPI, but Fed Hike Odds Climb to 84%',
    },
    excerpt: {
      id: 'Emas naik 1,7% ke $4.141 pada Senin, tertinggi sejak 21 Oktober, karena minyak dan dolar melemah. Pagi ini emas melunak ke sekitar $4.111 sementara peluang kenaikan bunga Fed Desember naik ke 84%. CPI Oktober malam ini jadi penentu. Antam naik ke Rp2.560.000.',
      en: 'Gold rose 1.7% to $4,141 on Monday, its highest since 21 October, as oil and the dollar weakened. This morning gold eased to around $4,111 while the odds of a December Fed hike climbed to 84%. Tonight’s October CPI is the decider. Antam rises to Rp2,560,000.',
    },
    sections: [
      {
        heading: { id: 'Senin yang Kuat', en: 'A Strong Monday' },
        paragraphs: [
          {
            id: 'Emas spot naik 1,7% dan ditutup di $4.141,14 per ons pada Senin, menurut Investing.com, sementara emas berjangka naik 1,8% ke $4.149,65. CNBC Indonesia mencatat ini level penutupan tertinggi sejak 21 Oktober, atau sekitar dua pekan.',
            en: 'Spot gold rose 1.7% to settle at $4,141.14 an ounce on Monday, according to Investing.com, while gold futures rose 1.8% to $4,149.65. CNBC Indonesia notes this is the highest close since 21 October, about two weeks.',
          },
          {
            id: 'Pemicunya minyak dan dolar. Brent anjlok 5,1% ke $92,61 setelah Trump menyebut serangan lanjutan ke Iran sangat kecil kemungkinannya selama perundingan berjalan, dan indeks dolar turun ke 101,68 dari 102,30. Minyak yang lebih murah meredakan kekhawatiran inflasi energi, dan dolar yang lebih lemah membuat emas lebih murah bagi pembeli di luar AS.',
            en: 'The triggers were oil and the dollar. Brent slumped 5.1% to $92.61 after Trump said further strikes on Iran were highly unlikely while talks continue, and the dollar index fell to 101.68 from 102.30. Cheaper oil eases worries about energy inflation, and a weaker dollar makes gold cheaper for buyers outside the US.',
          },
        ],
      },
      {
        heading: { id: 'Peluang Kenaikan Bunga Justru Naik', en: 'Hike Odds Are Rising Anyway' },
        paragraphs: [
          {
            id: 'Di sisi lain, pasar makin yakin Fed akan menaikkan bunga. Trading Economics mencatat CME FedWatch menunjukkan peluang sekitar 84% kenaikan bunga pada Desember, naik dari sekitar 74% sepekan sebelumnya. Pemicunya payroll Oktober yang bertambah 165.000, jauh di atas perkiraan 65.000, dengan pengangguran turun ke 4,1%.',
            en: 'On the other side, markets are growing more confident the Fed will hike. Trading Economics notes CME FedWatch shows about an 84% chance of a December hike, up from about 74% a week earlier. The driver was October payrolls, which rose 165,000, far above the 65,000 forecast, with unemployment falling to 4.1%.',
          },
          {
            id: 'Yield 10 tahun AS bertahan di sekitar 4,88%. Bunga yang lebih tinggi menaikkan biaya peluang memegang emas, yang tidak memberi imbal hasil. Itu sebabnya pagi ini emas melunak ke sekitar $4.111, turun sekitar 0,7%, menurut Trading Economics: kenaikan Senin belum cukup untuk melawan ekspektasi Fed.',
            en: 'The US 10-year yield is holding near 4.88%. Higher rates raise the opportunity cost of holding gold, which pays no yield. That is why gold eased this morning to around $4,111, down about 0.7%, according to Trading Economics: Monday’s gain is not yet enough to overcome Fed expectations.',
          },
        ],
      },
      {
        heading: { id: 'CPI Malam Ini dan Level Kunci', en: 'Tonight’s CPI and Key Levels' },
        paragraphs: [
          {
            id: 'CPI Oktober terbit pukul 20.30 WIB dan hanya memuat perubahan bulanan, karena data Oktober 2025 tidak terkumpul saat penutupan pemerintah. Nowcast Cleveland Fed memperkirakan headline 0,24% dan inti 0,21%; RBC memperkirakan keduanya 0,3%. Sebagai pembanding, September mencatat 0,6% untuk headline dan 0,3% untuk inti. PPI menyusul Jumat 13 November.',
            en: 'October CPI is out at 8:30 p.m. WIB and carries only monthly changes, because October 2025 data were not collected during the government shutdown. The Cleveland Fed nowcast sees headline at 0.24% and core at 0.21%; RBC expects 0.3% for both. For comparison, September came in at 0.6% headline and 0.3% core. PPI follows on Friday 13 November.',
          },
          {
            id: 'Resistance terdekat di $4.150; menurut FXEmpire yang dikutip FinanceFeeds, penembusan di atasnya bisa membuka jalan ke sekitar $4.400. Support kunci tetap $4.000, dan titik terendah setahun di dekat $3.870 tercapai pada 30 Oktober. Emas masih sekitar 26,7% di bawah rekor $5.608,35 dari Januari, dan Goldman Sachs memangkas proyeksi akhir 2026 ke $4.150 dari $4.650.',
            en: 'Nearest resistance is $4,150; according to FXEmpire as cited by FinanceFeeds, a break above it could open the way toward about $4,400. Key support remains $4,000, and the one-year low near $3,870 came on 30 October. Gold is still about 26.7% below January’s $5,608.35 record, and Goldman Sachs cut its end-2026 forecast to $4,150 from $4,650.',
          },
        ],
      },
      {
        heading: { id: 'Antam Ikut Naik, Spread Menyempit', en: 'Antam Follows, Spread Narrows' },
        paragraphs: [
          {
            id: 'Logam Mulia menaikkan Antam 1 gram Rp15.000 (sekitar 0,6%) ke Rp2.560.000 pada Selasa. Buyback naik lebih besar, Rp25.000 ke Rp2.375.000, sehingga spread menyempit dari Rp195.000 ke Rp185.000, atau dari sekitar 7,7% ke 7,2%. Bagi pembeli baru, ini berarti jarak menuju impas sedikit lebih pendek.',
            en: 'Logam Mulia raised Antam’s 1-gram price by Rp15,000 (about 0.6%) to Rp2,560,000 on Tuesday. Buyback rose more, by Rp25,000 to Rp2,375,000, so the spread narrowed from Rp195,000 to Rp185,000, or from about 7.7% to 7.2%. For new buyers, that means a slightly shorter road to break-even.',
          },
          {
            id: 'Galeri24 naik ke Rp2.518.000 dengan buyback Rp2.370.000 (spread Rp148.000, sekitar 5,9%), dan UBS ke Rp2.572.000 dengan buyback Rp2.344.000 (spread Rp228.000, sekitar 8,9%). Galeri24 kini Rp42.000 (sekitar 1,6%) lebih murah dari Antam, sementara UBS Rp12.000 lebih mahal dengan buyback terendah di antara ketiganya.',
            en: 'Galeri24 rose to Rp2,518,000 with buyback at Rp2,370,000 (a Rp148,000 spread, about 5.9%), and UBS to Rp2,572,000 with buyback at Rp2,344,000 (a Rp228,000 spread, about 8.9%). Galeri24 is now Rp42,000 (about 1.6%) cheaper than Antam, while UBS is Rp12,000 more expensive with the lowest buyback of the three.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Biarkan Data Bicara', en: 'Playbook: Let the Data Speak' },
        paragraphs: [
          {
            id: 'Skenarionya sederhana. CPI di atas 0,3% bisa mengunci taruhan kenaikan bunga Desember dan menyeret emas kembali ke arah $4.000. CPI yang lebih lunak, mendekati nowcast 0,24%, bisa menurunkan peluang kenaikan bunga dan membuka jalan menguji $4.150. Harga Antam biasanya menyesuaikan pada pembaruan pagi berikutnya.',
            en: 'The scenarios are simple. CPI above 0.3% could lock in December hike bets and drag gold back toward $4,000. A softer print, near the 0.24% nowcast, could lower hike odds and open the way to test $4,150. Antam’s price usually adjusts at the next morning’s update.',
          },
          {
            id: 'Bagi investor rupiah, membeli dalam jumlah tetap secara berkala lebih masuk akal daripada menebak hasil CPI, apalagi spread sekitar 6–9% di semua merek berarti harga perlu naik cukup jauh sebelum posisi baru impas. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'For rupiah investors, buying fixed amounts on a schedule makes more sense than guessing the CPI result, especially since spreads of about 6–9% across brands mean prices must rise a fair way before a new position breaks even. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Minyak dan dolar yang melemah mengangkat emas ke $4.141, tetapi peluang kenaikan bunga Fed 84% dan CPI malam ini yang akan menentukan arah berikutnya.',
      en: 'A weaker oil price and dollar lifted gold to $4,141, but 84% Fed hike odds and tonight’s CPI will decide what comes next.',
    },
    callout: 'rates',
    image: withBase('/article-gold-cpi-day-hike-odds.png'),
    publishedAt: Date.parse('2026-11-10T03:30:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Investing.com: Gold rises almost 2% amid sliding dollar, slumping oil prices a day ahead of CPI', url: 'https://www.investing.com/news/commodities-news/gold-rebounds-above-4100-as-traders-await-us-inflation-data-after-jobs-beat-5010397' },
      { title: 'CNBC Indonesia: Harga emas terbang ke rekor tertinggi 2 minggu, tembus US$4.100', url: 'https://www.cnbcindonesia.com/research/20261110062748-128-783718/harga-emas-terbang-ke-rekor-tertinggi-2-minggu-tembus-us--4100' },
      { title: 'Trading Economics: Gold price, news and forecast', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold price today $4,112 Monday as Tuesday’s CPI sets the December hike odds', url: 'https://financefeeds.com/gold-price-today-4112-monday-before-cpi-10-november-bull-4150-bear-4000/' },
      { title: 'Liputan6: Harga emas Antam hari ini melesat Rp15 ribu', url: 'https://www.liputan6.com/bisnis/read/8332018/harga-emas-antam-hari-ini-melesat-rp-15-ribu-cek-rincian-di-sini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebounds-4120-cpi-eve',
    category: 'market',
    title: {
      id: 'Emas Bangkit ke $4.120 Jelang CPI; Minyak Melemah, Peluang Kenaikan Bunga Fed Tetap 80%',
      en: 'Gold Rebounds to $4,120 Ahead of CPI; Oil Eases, Fed Hike Odds Stay Near 80%',
    },
    excerpt: {
      id: 'Emas spot naik sekitar 1,3% ke kisaran $4.123 di awal pekan, memulihkan penurunan Jumat seiring melemahnya minyak. Namun peluang kenaikan bunga Fed Desember sekitar 80% masih membatasi, dan CPI Selasa menjadi ujian. Antam bertahan di Rp2.545.000.',
      en: 'Spot gold rose about 1.3% to around $4,123 at the start of the week, recovering Friday’s drop as oil eased. But roughly 80% odds of a December Fed hike still cap the move, and Tuesday’s CPI is the test. Antam holds at Rp2,545,000.',
    },
    sections: [
      {
        heading: { id: 'Pantulan di Awal Pekan', en: 'A Start-of-Week Bounce' },
        paragraphs: [
          {
            id: 'Emas spot naik sekitar 1,3% atau $52,71 ke kisaran $4.123 per ons pada perdagangan Asia Senin, menurut Trading Economics. Kenaikan ini menghapus penurunan Jumat, ketika payroll Oktober bertambah 165.000 dan menekan emas ke sekitar $4.070.',
            en: 'Spot gold rose about 1.3%, or $52.71, to around $4,123 an ounce in Asian trade on Monday, according to Trading Economics. The gain erased Friday’s drop, when October payrolls rose 165,000 and pushed gold down to around $4,070.',
          },
          {
            id: 'Pemicunya datang dari minyak. Harga minyak turun setelah Trump menyebut serangan baru ke Iran sangat kecil kemungkinannya selama perundingan berlangsung. Minyak yang lebih murah meredakan kekhawatiran inflasi energi, yang selama ini menjadi salah satu alasan pasar memperkirakan Fed menaikkan bunga.',
            en: 'The trigger came from oil. Crude fell after Trump said fresh strikes on Iran were highly unlikely while talks continue. Cheaper oil eases worries about energy inflation, one of the reasons markets have been expecting the Fed to raise rates.',
          },
        ],
      },
      {
        heading: { id: 'Fed Masih Jadi Rem', en: 'The Fed Is Still the Brake' },
        paragraphs: [
          {
            id: 'Meski emas naik, ekspektasi Fed belum berubah. Menurut CME FedWatch yang dikutip InvestingLive, pasar melihat peluang sekitar 80% kenaikan bunga 25 bp pada rapat Desember, naik dari sekitar 70% sebelum payroll. Trading Economics mencatat angka sekitar 81%.',
            en: 'Even as gold rose, Fed expectations have not moved. According to CME FedWatch as cited by InvestingLive, markets see about an 80% chance of a 25 bp hike at the December meeting, up from about 70% before payrolls. Trading Economics puts it at about 81%.',
          },
          {
            id: 'Yield 10 tahun AS berada di sekitar 4,885% dan indeks dolar di sekitar 102,16. Bunga yang lebih tinggi menaikkan biaya peluang memegang emas yang tidak memberi imbal hasil. Selama peluang kenaikan bunga bertahan di kisaran 80%, pantulan emas cenderung terbatas.',
            en: 'The US 10-year yield is near 4.885% and the dollar index near 102.16. Higher rates raise the opportunity cost of holding gold, which pays no yield. As long as hike odds stay around 80%, gold’s bounces tend to be limited.',
          },
        ],
      },
      {
        heading: { id: 'Level yang Diawasi dan CPI Selasa', en: 'Levels to Watch and Tuesday’s CPI' },
        paragraphs: [
          {
            id: 'Emas kini berada di atas resistance $4.089 yang dicatat Kitco. Zona berikutnya $4.150–$4.170, dekat puncak pekan lalu di $4.147,02, yang perlu ditembus untuk mengonfirmasi momentum naik. Di bawah, support awal ada di $4.032 lalu $4.016, dengan $4.000 sebagai pivot penting. Emas masih sekitar 26,5% di bawah rekor $5.608,35 dari Januari.',
            en: 'Gold is now above the $4,089 resistance Kitco flagged. The next zone is $4,150–$4,170, near last week’s $4,147.02 peak, which needs to break to confirm upward momentum. Below, initial support is $4,032 then $4,016, with $4,000 as the key pivot. Gold is still about 26.5% below January’s $5,608.35 record.',
          },
          {
            id: 'CPI Oktober terbit Selasa 10 November pukul 08.30 waktu New York, dan hanya memuat perubahan bulanan karena data Oktober 2025 tidak terkumpul saat penutupan pemerintah. Nowcast Cleveland Fed memperkirakan headline 0,24% dan inti 0,21%, sementara RBC memperkirakan keduanya 0,3%. PPI menyusul Jumat.',
            en: 'October CPI is out on Tuesday 10 November at 8:30 a.m. New York time, and carries only monthly changes because October 2025 data were not collected during the government shutdown. The Cleveland Fed nowcast sees headline at 0.24% and core at 0.21%, while RBC expects 0.3% for both. PPI follows on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Antam Belum Ikut Naik', en: 'Antam Has Not Followed Yet' },
        paragraphs: [
          {
            id: 'Logam Mulia mempertahankan Antam 1 gram di Rp2.545.000 pada Senin, sama seperti Sabtu, dengan buyback Rp2.350.000. Spread tetap Rp195.000 atau sekitar 7,7%. Harga ini belum mencerminkan lonjakan spot pagi ini, sehingga arah pembaruan berikutnya akan bergantung pada apakah emas bertahan di atas $4.100.',
            en: 'Logam Mulia kept Antam’s 1-gram price at Rp2,545,000 on Monday, the same as Saturday, with buyback at Rp2,350,000. The spread is still Rp195,000, or about 7.7%. The price does not yet reflect this morning’s jump in spot, so the direction of the next update depends on whether gold holds above $4,100.',
          },
          {
            id: 'Galeri24 tetap di Rp2.507.000 dengan buyback Rp2.360.000 (spread sekitar 5,9%), dan UBS di Rp2.540.000 dengan buyback Rp2.334.000 (spread sekitar 8,1%). Galeri24 masih Rp38.000 (sekitar 1,5%) lebih murah dari Antam, dan buyback-nya Rp10.000 lebih tinggi.',
            en: 'Galeri24 is unchanged at Rp2,507,000 with buyback at Rp2,360,000 (a spread of about 5.9%), and UBS at Rp2,540,000 with buyback at Rp2,334,000 (about 8.1%). Galeri24 is still Rp38,000 (about 1.5%) cheaper than Antam, and its buyback is Rp10,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Jangan Kejar Pantulan', en: 'Playbook: Don’t Chase the Bounce' },
        paragraphs: [
          {
            id: 'Pantulan sehari sebelum rilis data besar sering berbalik setelah angkanya keluar. Bagi investor rupiah, membeli dalam jumlah tetap secara berkala lebih masuk akal daripada mengejar lonjakan pagi ini, apalagi spread Antam sekitar 7,7% berarti harga perlu naik cukup jauh sebelum posisi baru impas.',
            en: 'A bounce the day before a major data release often reverses once the number is out. For rupiah investors, buying fixed amounts on a schedule makes more sense than chasing this morning’s jump, especially since Antam’s spread of about 7.7% means prices must rise a fair way before a new position breaks even.',
          },
          {
            id: 'Skenarionya: CPI di atas 0,3% bisa menguatkan taruhan kenaikan bunga dan menyeret emas kembali ke $4.032–$4.016; CPI yang lebih lunak bisa membuka jalan menguji $4.150–$4.170. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'The scenarios: CPI above 0.3% could firm hike bets and drag gold back to $4,032–$4,016; a softer print could open the way to test $4,150–$4,170. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Minyak yang melemah mengangkat emas, tetapi peluang kenaikan bunga Fed 80% dan CPI Selasa yang akan menentukan apakah pantulan ini bertahan.',
      en: 'Softer oil lifted gold, but 80% Fed hike odds and Tuesday’s CPI will decide whether the bounce holds.',
    },
    callout: 'rates',
    image: withBase('/article-gold-rebounds-cpi-eve.png'),
    publishedAt: Date.parse('2026-11-09T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold price, news and forecast', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'InvestingLive: Gold ticks higher on softer oil, but Fed’s 80% December hike odds cap gain', url: 'https://investinglive.com/commodities/gold-ticks-higher-on-softer-oil-but-fed-s-80-december-hike-odds-cap-gain/' },
      { title: 'Kitco: Gold price holds critical $4,000 support, but strong U.S. jobs data and inflation risks threaten recovery', url: 'https://www.kitco.com/news/article/2026-11-06/gold-price-holds-critical-4000-support-strong-us-jobs-data-and-inflation' },
      { title: 'Kitco: Wall Street split on gold following Dems’ midterm rout, Main Street bulls emboldened after post-election price rally', url: 'https://www.kitco.com/news/article/2026-11-06/wall-street-split-gold-following-dems-midterm-rout-main-street-bulls' },
      { title: 'Stocktitan: Next CPI report on November 10 will have no yearly inflation rate for overall prices', url: 'https://www.stocktitan.net/articles/october-2026-cpi-preview-no-yearly-rate' },
      { title: 'ANTARA Banten: Info harga emas Antam, bertahan di Rp2.545.000 per gram', url: 'https://banten.antaranews.com/berita/396011/info-harga-emas-antam-bertahan-di-rp2545000-per-gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-cpi-week-split-survey-4070',
    category: 'market',
    title: {
      id: 'Emas Bertahan di $4.070 Jelang Pekan CPI; Analis Terbelah, Ritel Tetap Optimistis',
      en: 'Gold Holds Near $4,070 Ahead of CPI Week; Analysts Split, Retail Stays Upbeat',
    },
    excerpt: {
      id: 'Emas menutup pekan di sekitar $4.070, sekitar $194 di atas pembukaan pekan meski payroll panas menekannya pada Jumat. Survei Kitco terbelah menjelang CPI Oktober pada Selasa, yang kali ini terbit tanpa angka inflasi tahunan. Antam bertahan di Rp2.545.000.',
      en: 'Gold ended the week near $4,070, about $194 above the week’s open even after hot payrolls pressed it on Friday. Kitco’s survey is split ahead of Tuesday’s October CPI, which this time comes without an annual inflation figure. Antam holds at Rp2,545,000.',
    },
    sections: [
      {
        heading: { id: 'Pekan yang Naik Turun', en: 'A Week of Swings' },
        paragraphs: [
          {
            id: 'Emas spot membuka pekan di $3.875,21, lalu melonjak setelah Demokrat menyapu pemilu sela dan Wall Street dilanda aksi jual. Puncaknya $4.147,02 pada Kamis. Menurut Kitco, emas menutup pekan di sekitar $4.069,63, atau sekitar $194 (sekitar 5,0%) di atas pembukaan pekan.',
            en: 'Spot gold opened the week at $3,875.21, then surged after the Democrats swept the midterms and Wall Street sold off. It peaked at $4,147.02 on Thursday. According to Kitco, gold ended the week near $4,069.63, about $194 (about 5.0%) above the week’s open.',
          },
          {
            id: 'Jumat menjadi rem. Payroll Oktober bertambah 165.000, hampir tiga kali perkiraan 65.000, pengangguran turun ke 4,1% dan upah per jam naik 0,4%. Emas turun 0,43% pada hari itu dan berakhir sekitar $77 di bawah puncak Kamis. Yield 2 tahun naik sekitar 6 bp ke 4,53%.',
            en: 'Friday applied the brakes. October payrolls rose 165,000, nearly three times the 65,000 forecast, unemployment fell to 4.1% and hourly earnings rose 0.4%. Gold fell 0.43% on the day and finished about $77 below Thursday’s peak. The 2-year yield rose about 6 bp to 4.53%.',
          },
        ],
      },
      {
        heading: { id: 'Wall Street Terbelah, Ritel Optimistis', en: 'Wall Street Split, Retail Upbeat' },
        paragraphs: [
          {
            id: 'Survei mingguan Kitco menunjukkan analis profesional tidak sepakat. Dari 13 analis Wall Street, empat (31%) memperkirakan emas naik pekan depan, lima (38%) memperkirakan turun, dan empat (31%) melihat pergerakan mendatar. Sebaliknya, 143 dari 212 investor ritel (68%) memperkirakan kenaikan dan hanya 15% memperkirakan penurunan.',
            en: 'Kitco’s weekly survey shows professionals disagree. Of 13 Wall Street analysts, four (31%) expect gold to rise next week, five (38%) expect a fall and four (31%) see it moving sideways. By contrast, 143 of 212 retail investors (68%) expect gains and only 15% expect losses.',
          },
          {
            id: 'Alasannya beragam. Marc Chandler dari Bannockburn belum yakin emas sudah menemukan dasar dan menyebut tembusnya $3.975 akan menguatkan keraguannya. CPM Group justru merekomendasikan beli dengan target awal $4.275 dan stop loss $3.970, karena emas mencetak puncak dan lembah yang makin tinggi sejak 3 November.',
            en: 'The reasons vary. Bannockburn’s Marc Chandler is not convinced gold has bottomed and says a break of $3,975 would support his doubts. CPM Group instead rates gold a buy with an initial target of $4,275 and a stop at $3,970, since gold has made higher highs and higher lows since 3 November.',
          },
        ],
      },
      {
        heading: { id: 'CPI Tanpa Angka Tahunan', en: 'A CPI Without an Annual Number' },
        paragraphs: [
          {
            id: 'CPI Oktober terbit Selasa 10 November. Kali ini ada keanehan: karena penutupan pemerintah pada Oktober–November 2025, BLS tidak bisa mengumpulkan harga Oktober 2025. Akibatnya, inflasi tahunan headline dan inti tidak akan diterbitkan; hanya perubahan bulanan yang dirilis. Pasar akan fokus penuh pada angka bulanan.',
            en: 'October CPI is out on Tuesday 10 November. This time there is a quirk: because of the October–November 2025 government shutdown, BLS could not collect October 2025 prices. As a result, annual headline and core inflation will not be published; only monthly changes will be. Markets will focus entirely on the monthly figures.',
          },
          {
            id: 'Nowcast Cleveland Fed memperkirakan headline naik 0,24% dan inti 0,21% sebulan, sedangkan RBC memperkirakan keduanya 0,3%. Angka di atas 0,3% bisa memperkuat taruhan kenaikan bunga Fed pada 8–9 Desember dan menekan emas; angka yang lebih lunak bisa memberi ruang pantulan. PPI menyusul Jumat 13 November. Kitco mencatat support $4.022 lalu $3.992 dan resistance $4.089.',
            en: 'The Cleveland Fed nowcast sees headline up 0.24% and core up 0.21% on the month, while RBC expects 0.3% for both. A print above 0.3% could firm bets on a Fed hike on 8–9 December and weigh on gold; a softer number could leave room for a bounce. PPI follows on Friday 13 November. Kitco has support at $4,022 then $3,992 and resistance at $4,089.',
          },
        ],
      },
      {
        heading: { id: 'Antam Bertahan pada Hari Minggu', en: 'Antam Holds Steady on Sunday' },
        paragraphs: [
          {
            id: 'Logam Mulia tidak memperbarui harga pada Minggu, sehingga Antam 1 gram tetap Rp2.545.000 dan buyback Rp2.350.000, sama seperti Sabtu. Spread tetap Rp195.000 atau sekitar 7,7%. Pembaruan berikutnya dijadwalkan Senin pagi, sehari sebelum rilis CPI.',
            en: 'Logam Mulia did not update prices on Sunday, so Antam’s 1-gram price stays at Rp2,545,000 with buyback at Rp2,350,000, the same as Saturday. The spread is still Rp195,000, or about 7.7%. The next update is due on Monday morning, a day before the CPI release.',
          },
          {
            id: 'Galeri24 juga tetap di Rp2.507.000 dengan buyback Rp2.360.000 (spread sekitar 5,9%), dan UBS di Rp2.540.000 dengan buyback Rp2.334.000 (spread sekitar 8,1%). Galeri24 masih Rp38.000 (sekitar 1,5%) lebih murah dari Antam, dan buyback-nya Rp10.000 lebih tinggi.',
            en: 'Galeri24 is also unchanged at Rp2,507,000 with buyback at Rp2,360,000 (a spread of about 5.9%), and UBS at Rp2,540,000 with buyback at Rp2,334,000 (about 8.1%). Galeri24 is still Rp38,000 (about 1.5%) cheaper than Antam, and its buyback is Rp10,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Biarkan Data yang Bicara', en: 'Playbook: Let the Data Speak' },
        paragraphs: [
          {
            id: 'Saat analis terbelah, tidak perlu menebak arah. Emas masih sekitar 27,4% di bawah rekor $5.608,35 dari Januari, dan arah jangka pendeknya bergantung pada CPI dan ekspektasi Fed. Bagi investor rupiah, mencicil dalam jumlah tetap mengurangi risiko membeli di puncak volatilitas sekitar rilis data.',
            en: 'When analysts are split, there is no need to guess the direction. Gold is still about 27.4% below January’s $5,608.35 record, and its short-term path depends on CPI and Fed expectations. For rupiah investors, buying fixed amounts in instalments reduces the risk of buying at the peak of data-day volatility.',
          },
          {
            id: 'Skenarionya: CPI panas dan tembusnya $4.022 membuka jalan ke $3.992; CPI lunak bisa mendorong emas menguji $4.089 lalu puncak pekan lalu di $4.147. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'The scenarios: hot CPI and a break of $4,022 open the way to $3,992; soft CPI could push gold to test $4,089 and then last week’s $4,147 peak. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Wall Street terbelah, ritel optimistis, dan CPI Selasa terbit tanpa angka tahunan; angka bulanan yang akan menentukan.',
      en: 'Wall Street is split, retail is upbeat, and Tuesday’s CPI comes without an annual figure; the monthly number will decide.',
    },
    callout: 'rates',
    image: withBase('/article-gold-cpi-week-split-survey.png'),
    publishedAt: Date.parse('2026-11-08T03:10:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Wall Street split on gold following Dems’ midterm rout, Main Street bulls emboldened after post-election price rally', url: 'https://www.kitco.com/news/article/2026-11-06/wall-street-split-gold-following-dems-midterm-rout-main-street-bulls' },
      { title: 'Kitco: Gold falls as U.S. payrolls surge by 165,000, strengthening December Fed hike case', url: 'https://www.kitco.com/news/article/2026-11-06/gold-falls-us-payrolls-surge-165000-strengthening-december-fed-hike-case' },
      { title: 'Stocktitan: Next CPI report on November 10 will have no yearly inflation rate for overall prices', url: 'https://www.stocktitan.net/articles/october-2026-cpi-preview-no-yearly-rate' },
      { title: 'Trading Economics: Gold retreats on strong US jobs data', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Beritasatu: Harga emas Antam hari ini setelah turun Rp20.000 per gram', url: 'https://www.beritasatu.com/ekonomi/3039488/harga-emas-antam-hari-ini-setelah-turun-rp-20000-per-gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-slips-4065-hot-payrolls-fed-hike',
    category: 'macro',
    title: {
      id: 'Emas Turun ke $4.065 Usai Payroll Panas; Peluang Kenaikan Bunga Desember Naik ke 79%',
      en: 'Gold Slips to $4,065 After Hot Payrolls; December Hike Odds Climb to 79%',
    },
    excerpt: {
      id: 'Payroll Oktober melonjak 165.000, hampir tiga kali perkiraan, dan pengangguran turun ke 4,1%. Dolar dan yield naik, emas turun 0,6% ke $4.065 tetapi tetap naik 4,9% sepekan. Antam turun Rp20.000 ke Rp2.545.000 dengan spread tetap 7,7%.',
      en: 'October payrolls jumped 165,000, nearly three times the forecast, and unemployment fell to 4.1%. The dollar and yields rose and gold fell 0.6% to $4,065, yet still gained 4.9% on the week. Antam fell Rp20,000 to Rp2,545,000 with the spread steady at 7.7%.',
    },
    sections: [
      {
        heading: { id: 'Payroll Jauh di Atas Perkiraan', en: 'Payrolls Far Above Forecast' },
        paragraphs: [
          {
            id: 'Laporan tenaga kerja Oktober mengejutkan pasar. Ekonomi AS menambah 165.000 pekerjaan, padahal konsensus hanya sekitar 65.000. Pengangguran turun ke 4,1% dari 4,2%, dan revisi Agustus serta September menambah 84.000 pekerjaan. Upah per jam naik 0,4% sebulan, di atas perkiraan 0,3%, atau 3,1% setahun.',
            en: 'The October jobs report caught markets off guard. The US economy added 165,000 jobs against a consensus of about 65,000. Unemployment fell to 4.1% from 4.2%, and revisions to August and September added 84,000 jobs. Hourly earnings rose 0.4% on the month, above the 0.3% forecast, or 3.1% on the year.',
          },
          {
            id: 'Emas langsung tertekan. Kitco mencatat emas spot di sekitar $4.051 tak lama setelah rilis, turun $34,10. Pada penutupan Jumat, Investing.com mencatat emas spot di $4.065, turun 0,6%, sedangkan perak berjangka turun 0,78% ke sekitar $51,97.',
            en: 'Gold came under pressure straight away. Kitco has spot gold near $4,051 shortly after the release, down $34.10. At Friday’s close, Investing.com has spot gold at $4,065, down 0.6%, while silver futures fell 0.78% to about $51.97.',
          },
        ],
      },
      {
        heading: { id: 'Fed Kembali Jadi Penekan', en: 'The Fed Weighs Again' },
        paragraphs: [
          {
            id: 'Data yang kuat menghidupkan lagi taruhan kenaikan bunga. Menurut CME FedWatch yang dikutip Investing.com, peluang kenaikan 25 bp pada rapat 9 Desember naik ke hampir 79% dari sekitar 73% sebelum rilis. Yield 2 tahun naik sekitar 6 bp ke 4,53% dan yield 10 tahun berada di sekitar 4,86%.',
            en: 'The strong data revived hike bets. According to CME FedWatch, cited by Investing.com, the odds of a 25 bp hike at the 9 December meeting rose to nearly 79% from about 73% before the release. The 2-year yield rose about 6 bp to 4.53% and the 10-year sits near 4.86%.',
          },
          {
            id: 'Dolar ikut menguat: indeks dolar naik 0,74% ke 102,18. Emas tidak memberi bunga, jadi yield dan dolar yang lebih tinggi membuatnya kurang menarik dalam jangka pendek. Satu-satunya penolong adalah minyak: Brent sedikit turun ke sekitar $97,75 dan WTI ke sekitar $90,34, sehingga tekanan inflasi dari energi sedikit mereda.',
            en: 'The dollar firmed too: the dollar index rose 0.74% to 102.18. Gold pays no interest, so higher yields and a stronger dollar make it less attractive in the short run. The one help came from oil: Brent eased to about $97.75 and WTI to about $90.34, slightly easing energy-driven inflation pressure.',
          },
        ],
      },
      {
        heading: { id: 'Tetap Naik 4,9% Sepekan', en: 'Still Up 4.9% on the Week' },
        paragraphs: [
          {
            id: 'Penurunan Jumat tidak menghapus kenaikan pekan ini. Emas spot tetap naik 4,9% sepekan, ditopang permintaan safe haven setelah Demokrat menyapu pemilu sela dan aksi jual di Wall Street. Namun dalam sebulan emas masih turun 0,99% dan berada sekitar 27,5% di bawah rekor $5.608,35 dari Januari.',
            en: 'Friday’s drop did not erase the week’s gain. Spot gold still rose 4.9% on the week, supported by safe-haven demand after the Democrats swept the midterms and the Wall Street sell-off. Over the month, though, gold is still down 0.99% and about 27.5% below January’s $5,608.35 record.',
          },
          {
            id: 'Kitco menyebut resistance di $4.051 lalu $4.089, support di $4.022, dan target bearish di $3.992. Ujian berikutnya adalah CPI Oktober pada Selasa 10 November, lalu PPI pada Jumat 13 November. Inflasi yang panas bisa mengunci kenaikan bunga Desember; inflasi yang lunak bisa membuka ruang pantulan.',
            en: 'Kitco puts resistance at $4,051 then $4,089, support at $4,022, and a bearish target at $3,992. The next test is October CPI on Tuesday 10 November, then PPI on Friday 13 November. Hot inflation could lock in a December hike; soft inflation could leave room for a bounce.',
          },
        ],
      },
      {
        heading: { id: 'Antam, Galeri24 dan UBS Kompak Turun', en: 'Antam, Galeri24 and UBS All Lower' },
        paragraphs: [
          {
            id: 'Antam 1 gram turun Rp20.000 ke Rp2.545.000 pada Sabtu. Buyback juga turun Rp20.000 ke Rp2.350.000, sehingga spread tetap Rp195.000 atau sekitar 7,7%. Artinya, buyback perlu naik sekitar 8,3% (Rp195.000 dari Rp2.350.000) agar pembeli hari ini kembali ke modal.',
            en: 'Antam’s 1-gram price fell Rp20,000 to Rp2,545,000 on Saturday. Buyback also fell Rp20,000 to Rp2,350,000, leaving the spread at Rp195,000, or about 7.7%. That means buyback needs to rise about 8.3% (Rp195,000 on Rp2,350,000) for today’s buyers to break even.',
          },
          {
            id: 'Galeri24 turun Rp11.000 ke Rp2.507.000 dengan buyback Rp2.360.000 (spread sekitar 5,9%), dan UBS turun Rp25.000 ke Rp2.540.000 dengan buyback Rp2.334.000 (spread sekitar 8,1%). Galeri24 kini Rp38.000 (sekitar 1,5%) lebih murah dari Antam, dan buyback-nya Rp10.000 lebih tinggi.',
            en: 'Galeri24 fell Rp11,000 to Rp2,507,000 with buyback at Rp2,360,000 (a spread of about 5.9%), and UBS fell Rp25,000 to Rp2,540,000 with buyback at Rp2,334,000 (about 8.1%). Galeri24 is now Rp38,000 (about 1.5%) cheaper than Antam, and its buyback is Rp10,000 higher.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Data Kuat, Fondasi Tetap Kokoh', en: 'Playbook: Strong Data, Solid Foundations' },
        paragraphs: [
          {
            id: 'Dalam jangka pendek, emas bergerak mengikuti ekspektasi Fed, dan payroll panas jelas negatif. Namun fondasi strukturalnya tetap kuat: bank sentral membeli 321 ton pada kuartal III dan kepemilikan ETF mencapai rekor 4.256 ton. Bagi investor rupiah, koreksi setelah data seperti ini bisa menjadi kesempatan mencicil, bukan sinyal untuk masuk sekaligus.',
            en: 'In the short run gold trades on Fed expectations, and hot payrolls are clearly negative. But the structural base stays strong: central banks bought 321 tonnes in Q3 and ETF holdings hit a record 4,256 tonnes. For rupiah investors, a dip after data like this can be a chance to buy in instalments, not a signal to go all in.',
          },
          {
            id: 'Skenarionya: jika CPI panas dan emas menembus $4.022, area $3.992 menjadi sasaran berikutnya; jika CPI lunak, emas bisa menguji lagi $4.089. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan, jangka waktu dan profil risiko Anda.',
            en: 'The scenarios: if CPI runs hot and gold breaks $4,022, the $3,992 area is the next target; if CPI is soft, gold could retest $4,089. This article is educational analysis, not personal financial advice. Match decisions to your own goals, time horizon and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Payroll 165.000 menghidupkan lagi taruhan kenaikan bunga, tetapi emas tetap menutup pekan dengan kenaikan 4,9%.',
      en: 'A 165,000 payroll print revived hike bets, yet gold still closed the week up 4.9%.',
    },
    callout: 'rates',
    image: withBase('/article-gold-hot-payrolls-fed-hike.png'),
    publishedAt: Date.parse('2026-11-07T03:10:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold falls as U.S. payrolls surge by 165,000, strengthening December Fed hike case', url: 'https://www.kitco.com/news/article/2026-11-06/gold-falls-us-payrolls-surge-165000-strengthening-december-fed-hike-case' },
      { title: 'Investing.com: Gold prices fall as blowout U.S. jobs report boosts Fed rate hike bets', url: 'https://www.investing.com/news/commodities-news/gold-heads-for-best-week-since-august-as-us-political-shift-lifts-bonds-5006271' },
      { title: 'Trading Economics: Gold retreats on strong US jobs data', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FX Leaders: Gold fundamentals, midterm shock, softer dollar and record ETF holdings lift XAU/USD back above $4,000', url: 'https://www.fxleaders.com/news/2026/11/04/gold-fundamentals-midterm-shock-softer-dollar-and-record-etf-holdings-lift-xau-usd-back-above-4000/' },
      { title: 'tvOnenews: Harga emas Antam hari ini 7 November 2026 turun jadi Rp2.545.000 per gram', url: 'https://www.tvonenews.com/ekonomi/477066-saatnya-beli-untuk-investasi-harga-emas-antam-hari-ini-7-november-2026-turun-jadi-rp2545000-per-gram' },
      { title: 'CNBC Indonesia: Harga emas Antam hari ini turun jadi Rp2.545.000', url: 'https://www.cnbcindonesia.com/research/20261107091337-128-783149/pengumuman-harga-emas-antam-hari-ini-turun-jadi-rp2545000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-holds-4070-wall-street-rout-payrolls',
    category: 'market',
    title: {
      id: 'Emas Bertahan di $4.070 saat Wall Street Anjlok; Payroll Oktober Jadi Penentu',
      en: 'Gold Holds Near $4,070 as Wall Street Tumbles; October Payrolls Hold the Key',
    },
    excerpt: {
      id: 'Emas sempat menyentuh $4.148, tertinggi sejak 20 Oktober, lalu memangkas kenaikan saat S&P 500 jatuh 4,36%. Yield turun dan peluang kenaikan bunga Desember mereda ke sekitar 66–69%, tetapi minyak kembali naik. Antam naik Rp8.000 ke Rp2.565.000 dan spread menyempit ke 7,6%.',
      en: 'Gold touched $4,148, its highest since 20 October, then pared gains as the S&P 500 fell 4.36%. Yields dropped and December hike odds eased to about 66–69%, but oil climbed again. Antam rose Rp8,000 to Rp2,565,000 and the spread narrowed to 7.6%.',
    },
    sections: [
      {
        heading: { id: 'Naik ke $4.148, lalu Tertahan', en: 'Up to $4,148, Then Held Back' },
        paragraphs: [
          {
            id: 'Reli pascapemilu berlanjut pada Kamis. Kitco mencatat emas sempat naik ke $4.148, tertinggi sejak 20 Oktober, dan diperdagangkan di sekitar $4.120 pada pagi hari waktu AS, naik sekitar 1,5%. Data biaya tenaga kerja yang lebih lunak dan yield yang turun menjadi penopang.',
            en: 'The post-election rally carried on into Thursday. Kitco has gold rising as high as $4,148, its highest since 20 October, and trading near $4,120 in the US morning, up about 1.5%. Softer labour-cost data and falling yields provided support.',
          },
          {
            id: 'Menjelang penutupan, kenaikan menyusut ke sekitar $4.087 (naik 0,64%) saat pasar saham jatuh. Pada Jumat pagi, Trading Economics mencatat emas di $4.068, turun 0,48%, atau sekitar $80 di bawah puncak Kamis. Meski begitu, emas masih menuju kenaikan mingguan sekitar 5%.',
            en: 'By the close the gain had shrunk to around $4,087 (up 0.64%) as stocks fell. On Friday morning Trading Economics has gold at $4,068, down 0.48%, or about $80 below Thursday’s peak. Even so, gold is still heading for a weekly gain of about 5%.',
          },
        ],
      },
      {
        heading: { id: 'Wall Street Jatuh, Obligasi Diburu', en: 'Wall Street Falls and Bonds Are in Demand' },
        paragraphs: [
          {
            id: 'S&P 500 turun 4,36% ke 7.353,73, penurunan harian terdalam sejak April 2025, dan Nasdaq turun sekitar 5,5%. Indeks semikonduktor Philadelphia anjlok sekitar 12% karena kekhawatiran belanja AI dan kemungkinan regulasi lebih ketat setelah Demokrat menguasai Kongres. Saat terjadi aksi jual besar, sebagian investor menjual emas untuk menutup kerugian, sehingga kenaikan emas ikut terpangkas.',
            en: 'The S&P 500 fell 4.36% to 7,353.73, its steepest daily drop since April 2025, and the Nasdaq lost about 5.5%. The Philadelphia semiconductor index sank about 12% on worries about AI spending and possible tighter regulation now that Democrats control Congress. In a broad sell-off some investors sell gold to cover losses, which trimmed gold’s gains.',
          },
          {
            id: 'Di sisi lain, investor memburu obligasi. Yield 10 tahun AS turun ke sekitar 4,82%, terendah sejak awal September, dan peluang kenaikan bunga Fed Desember turun ke sekitar 66–69% dari sekitar 83% pada Rabu. Yield dan taruhan kenaikan bunga yang lebih rendah biasanya mendukung emas, yang tidak memberi bunga.',
            en: 'On the other side, investors piled into bonds. The US 10-year yield fell to about 4.82%, its lowest since early September, and the odds of a December Fed hike dropped to about 66–69% from about 83% on Wednesday. Lower yields and fewer hike bets usually support gold, which pays no interest.',
          },
        ],
      },
      {
        heading: { id: 'Minyak Naik Lagi, Data Tenaga Kerja Campuran', en: 'Oil Rises Again and Labour Data Is Mixed' },
        paragraphs: [
          {
            id: 'Setelah jatuh lebih dari 8% pada Rabu, minyak kembali naik. Serangan baru terhadap kapal di sekitar Selat Hormuz mendorong Brent naik 3,9% ke $98,29 dan WTI naik 2,7% ke $90,52. Bank of England juga menaikkan bunga 0,25 poin ke 4% karena inflasi Inggris 3,5%. Ini mengingatkan bahwa risiko inflasi dan bunga tinggi belum hilang.',
            en: 'After falling more than 8% on Wednesday, oil rose again. Renewed attacks on shipping near the Strait of Hormuz pushed Brent up 3.9% to $98.29 and WTI up 2.7% to $90.52. The Bank of England also raised rates by 0.25 points to 4% with UK inflation at 3.5%. It is a reminder that inflation and high-rate risks have not gone away.',
          },
          {
            id: 'Data tenaga kerja AS memberi sinyal campuran. Klaim pengangguran turun 6.000 ke 189.000, di bawah perkiraan 196.000, tanda pasar kerja masih kuat. Namun produktivitas naik 3,6% pada kuartal III dan biaya tenaga kerja per unit turun 0,7%, sehingga tekanan upah terhadap inflasi terlihat mereda.',
            en: 'US labour data sent mixed signals. Jobless claims fell 6,000 to 189,000, below the 196,000 forecast, a sign the job market is still firm. But productivity rose 3.6% in Q3 and unit labour costs fell 0.7%, so wage pressure on inflation looks to be easing.',
          },
        ],
      },
      {
        heading: { id: 'Level yang Dipantau dan Payroll Malam Ini', en: 'Levels to Watch and Tonight’s Payrolls' },
        paragraphs: [
          {
            id: 'Kitco menyebut resistance di $4.146, lalu $4.212 bila emas bertahan di atasnya. Support pertama di $4.075, dan emas kini sedikit di bawahnya; support berikutnya $3.989. Di $4.068, emas masih sekitar 27,5% di bawah rekor $5.608,35.',
            en: 'Kitco puts resistance at $4,146, then $4,212 if gold holds above it. First support is $4,075, and gold is now just below it; the next support is $3,989. At $4,068, gold is still about 27.5% below its $5,608.35 record.',
          },
          {
            id: 'Payroll Oktober rilis malam ini waktu Indonesia, dengan perkiraan sekitar 50.000–65.000 pekerjaan dan tingkat pengangguran 4,2%. Payroll yang lemah bisa memangkas taruhan kenaikan bunga dan membawa emas kembali menguji $4.146; payroll yang kuat bisa mendorong emas ke arah $3.989.',
            en: 'October payrolls are due tonight Indonesian time, forecast at about 50,000–65,000 jobs with 4.2% unemployment. Weak payrolls could trim hike bets and send gold back to test $4,146; strong payrolls could push gold towards $3,989.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Tipis, Galeri24 Mengejar', en: 'Antam Edges Up as Galeri24 Catches Up' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp8.000 ke Rp2.565.000 dan buyback naik Rp13.000 ke Rp2.370.000, sehingga spread menyempit dari Rp200.000 ke Rp195.000, atau sekitar 7,6%. Sejak Senin (Rp2.531.000), Antam naik Rp34.000 atau sekitar 1,3%, jauh di bawah kenaikan emas dunia sekitar 5% pekan ini.',
            en: 'Antam’s 1-gram price rose Rp8,000 to Rp2,565,000 and buyback rose Rp13,000 to Rp2,370,000, narrowing the spread from Rp200,000 to Rp195,000, or about 7.6%. Since Monday (Rp2,531,000) Antam is up Rp34,000, or about 1.3%, well short of global gold’s gain of about 5% this week.',
          },
          {
            id: 'Di Galeri 24, Galeri24 naik Rp39.000 ke Rp2.518.000 (buyback Rp2.370.000, spread sekitar 5,9%) dan UBS naik Rp30.000 ke Rp2.565.000 (buyback Rp2.344.000, spread sekitar 8,6%). Harga jual Antam kini sama dengan UBS dan Rp47.000 di atas Galeri24, sementara buyback Galeri24 menyamai Antam.',
            en: 'At Galeri 24, Galeri24 rose Rp39,000 to Rp2,518,000 (buyback Rp2,370,000, spread about 5.9%) and UBS rose Rp30,000 to Rp2,565,000 (buyback Rp2,344,000, spread about 8.6%). Antam’s selling price now matches UBS and sits Rp47,000 above Galeri24, while Galeri24’s buyback matches Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Strategi: Tunggu Data, Jangan Tebak Arah', en: 'Playbook: Wait for the Data, Don’t Guess the Direction' },
        paragraphs: [
          {
            id: 'Permintaan struktural tetap menjadi penopang. FX Leaders mencatat bank sentral membeli 321 ton emas pada kuartal III dan kepemilikan ETF mencapai rekor 4.256 ton. Namun gejolak pasar saham menunjukkan emas bisa ikut terjual dalam aksi jual besar, setidaknya untuk sementara.',
            en: 'Structural demand remains a support. FX Leaders notes central banks bought 321 tonnes of gold in Q3 and ETF holdings reached a record 4,256 tonnes. But the stock-market turmoil shows gold can be sold in a broad sell-off too, at least for a while.',
          },
          {
            id: 'Bagi investor rupiah, membeli bertahap (DCA) dengan jumlah tetap lebih masuk akal daripada menebak hasil payroll. Bandingkan merek: Galeri24 kini paling murah dengan spread tersempit di antara ketiganya. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For rupiah investors, buying in fixed amounts over time (DCA) makes more sense than guessing the payrolls result. Compare brands: Galeri24 is now the cheapest, with the narrowest spread of the three. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Obligasi dan taruhan bunga yang lebih rendah menopang emas, tetapi aksi jual saham dan minyak yang naik lagi menahan reli.',
      en: 'Bonds and lower rate bets are propping gold up, but the stock sell-off and rebounding oil are holding the rally back.',
    },
    callout: 'rates',
    image: withBase('/article-gold-wall-street-rout-payrolls.png'),
    publishedAt: Date.parse('2026-11-06T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco (via HeadTopics): Gold holds gains, silver slips as Wall Street plunges, Fed hike bets ease', url: 'https://ca.headtopics.com/news/gold-holds-gains-silver-slips-as-wall-street-plunges-fed-89595199' },
      { title: 'Kitco: Gold climbs above $4,100 as falling yields, softer labor costs support bullion', url: 'https://www.kitco.com/news/article/2026-11-05/gold-climbs-above-4100-falling-yields-softer-labor-costs-support-bullion' },
      { title: 'Trading Economics: Gold heads for strong weekly gain', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kitco: Gold market holding solid gains even as BoE raises interest rates', url: 'https://www.kitco.com/news/article/2026-11-05/gold-market-holding-solid-gains-even-boe-raises-interest-rates-due-rising' },
      { title: 'IndexBox: Gold holds above $4,100 as labor market strength weighs on prices', url: 'https://www.indexbox.io/blog/gold-holds-above-4100-as-labor-market-strength-weighs-on-prices/' },
      { title: 'FX Leaders: Gold fundamentals, midterm shock, softer dollar and record ETF holdings lift XAU/USD back above $4,000', url: 'https://www.fxleaders.com/news/2026/11/04/gold-fundamentals-midterm-shock-softer-dollar-and-record-etf-holdings-lift-xau-usd-back-above-4000/' },
      { title: 'Kumparan: Harga emas Antam naik Rp8 ribu jadi Rp2,56 juta per gram, Galeri24 Rp2,51 juta', url: 'https://kumparan.com/kumparanbisnis/harga-emas-antam-naik-rp-8-ribu-jadi-rp-2-56-juta-per-gram-galeri24-rp-2-51-juta-28WDybM7kWt' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rallies-4130-democratic-sweep-oil-slide',
    category: 'market',
    title: {
      id: 'Emas Melonjak ke $4.130 Setelah Demokrat Menyapu Pemilu Sela; Minyak dan Dolar Merosot',
      en: 'Gold Jumps to $4,130 After a Democratic Midterm Sweep as Oil and the Dollar Slide',
    },
    excerpt: {
      id: 'Emas naik sekitar 2,6% pada Rabu, kenaikan harian terbesar sejak pertengahan Agustus, lalu menembus $4.130 pada Kamis pagi. Kemenangan Demokrat menekan dolar dan yield, sementara Brent jatuh di bawah $100. Antam naik Rp20.000 ke Rp2.557.000 dan spread menyempit ke 7,8%.',
      en: 'Gold rose about 2.6% on Wednesday, its biggest daily gain since mid-August, then pushed past $4,130 on Thursday morning. The Democratic win weighed on the dollar and yields while Brent fell below $100. Antam rose Rp20,000 to Rp2,557,000 and the spread narrowed to 7.8%.',
    },
    sections: [
      {
        heading: { id: 'Dua Hari, Naik Hampir $200', en: 'Two Days, Almost $200 Higher' },
        paragraphs: [
          {
            id: 'Demokrat memenangi DPR dan Senat AS dalam pemilu sela. Kitco mencatat mereka merebut sedikitnya tujuh kursi Senat dan 18 kursi DPR. Emas langsung bereaksi: Trading Economics mencatat kenaikan sekitar 2,6% ke $4.035 pada Rabu, kenaikan harian terbesar sejak pertengahan Agustus.',
            en: 'Democrats won both the US House and Senate in the midterms. Kitco says they took at least seven Senate seats and 18 House seats. Gold reacted at once: Trading Economics has it up about 2.6% to $4,035 on Wednesday, its biggest daily gain since mid-August.',
          },
          {
            id: 'Reli berlanjut pada Kamis. Investing.com mencatat spot di $4.132,36, naik 1,8%, pada pukul 08.52 WIB, dan perak naik 2,1% ke $53,34. Dari sekitar $3.938 pada Rabu pagi, emas sudah naik sekitar 4,9% dalam sehari semalam.',
            en: 'The rally carried on into Thursday. Investing.com has spot at $4,132.36, up 1.8%, at 08:52 WIB, with silver up 2.1% at $53.34. From around $3,938 on Wednesday morning, gold has gained about 4.9% in a single day.',
          },
        ],
      },
      {
        heading: { id: 'Dolar, Yield dan Minyak Kompak Turun', en: 'The Dollar, Yields and Oil All Fall' },
        paragraphs: [
          {
            id: 'FX Leaders mencatat indeks dolar turun sekitar 0,6% ke 101,27 pada Rabu, dan Investing.com mencatat dolar di sekitar 101,3 pada Kamis pagi. Yield obligasi AS turun di semua tenor; yield 10 tahun di sekitar 4,85%. ANZ menilai komposisi politik baru bisa membatasi rencana pajak dan belanja Trump, sehingga mendukung obligasi.',
            en: 'FX Leaders has the dollar index down about 0.6% at 101.27 on Wednesday, and Investing.com has it near 101.3 on Thursday morning. US Treasury yields fell across maturities, with the 10-year near 4.85%. ANZ says the new political balance could limit Trump’s tax and spending plans, which supports bonds.',
          },
          {
            id: 'Minyak ikut jatuh. Trump meredam kemungkinan serangan baru ke Iran, dan Brent turun di bawah $100 untuk pertama kali sejak awal Oktober, kini sekitar $94. Trading Economics mencatat minyak yang lebih murah bisa meredakan tekanan inflasi dan kekhawatiran kenaikan bunga jangka pendek.',
            en: 'Oil fell too. Trump played down the chance of new strikes on Iran, and Brent dropped below $100 for the first time since early October, now around $94. Trading Economics notes cheaper oil could ease inflation pressure and near-term rate-hike worries.',
          },
        ],
      },
      {
        heading: { id: 'Yang Belum Berubah: Taruhan Kenaikan Bunga', en: 'What Has Not Changed: Rate-Hike Bets' },
        paragraphs: [
          {
            id: 'Data tenaga kerja masih kuat. Kitco mencatat ADP menghitung 86.000 pekerjaan swasta pada Oktober, di atas perkiraan 67.000, dan CME FedWatch masih menunjukkan peluang 79% kenaikan bunga Fed pada Desember. ANZ juga mengingatkan bahwa pinjaman pemerintah selama ini menjadi penopang penting emas, sehingga belanja yang lebih terbatas bisa melemahkan salah satu pilar itu.',
            en: 'Labour data is still firm. Kitco reports ADP counted 86,000 private jobs in October, above the 67,000 forecast, and CME FedWatch still shows a 79% chance of a December Fed hike. ANZ also warns that government borrowing has been a major support for gold, so tighter spending could weaken one of those pillars.',
          },
          {
            id: 'Gambaran besarnya: di $4.132, emas masih sekitar 26,3% di bawah rekor $5.608,35 dan turun sekitar 0,7% dalam sebulan. Investing.com mencatat emas masih lebih dari 20% di bawah level sebelum perang AS–Iran pecah akhir Februari.',
            en: 'The big picture: at $4,132, gold is still about 26.3% below its $5,608.35 record and down about 0.7% over the month. Investing.com notes gold is still more than 20% below where it stood before the US–Iran war broke out in late February.',
          },
        ],
      },
      {
        heading: { id: 'Level yang Dipantau dan Payroll Jumat', en: 'Levels to Watch and Friday’s Payrolls' },
        paragraphs: [
          {
            id: 'Emas sudah menembus resistance yang disebut Kitco di $4.068 dan level FX Leaders di $4.046 dan $4.082. Area $4.046–$4.082 kini menjadi support pertama, lalu $3.992 dan $3.975. Penutupan di bawah $3.975 akan membuka kembali $3.871.',
            en: 'Gold has broken the resistance Kitco cited at $4,068 and FX Leaders’ levels at $4,046 and $4,082. The $4,046–$4,082 zone is now the first support, followed by $3,992 and $3,975. A close below $3,975 would reopen $3,871.',
          },
          {
            id: 'Hari ini rilis klaim pengangguran mingguan, lalu payroll Oktober pada Jumat dengan perkiraan 68.000 pekerjaan setelah 29.000 pada September. Payroll yang lemah bisa memangkas taruhan kenaikan bunga dan menjaga reli; payroll yang kuat bisa memicu aksi ambil untung kembali ke area $4.000.',
            en: 'Weekly jobless claims are due today, then October payrolls on Friday, forecast at 68,000 jobs after 29,000 in September. Weak payrolls could trim hike bets and keep the rally going; strong payrolls could trigger profit-taking back towards $4,000.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik, Spread Menyempit', en: 'Antam Rises and the Spread Narrows' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp20.000 dari harga pagi kemarin ke Rp2.557.000 (Rp3.000 di atas revisi sore kemarin di Rp2.554.000). Buyback naik lebih cepat, Rp50.000 ke Rp2.357.000, sehingga spread menyempit dari Rp230.000 ke Rp200.000, atau sekitar 7,8%. Kenaikan Antam sekitar 0,8% masih jauh di bawah kenaikan emas dunia sekitar 4,9%.',
            en: 'Antam’s 1-gram price rose Rp20,000 from yesterday morning to Rp2,557,000 (Rp3,000 above yesterday’s afternoon revision of Rp2,554,000). Buyback rose faster, by Rp50,000 to Rp2,357,000, narrowing the spread from Rp230,000 to Rp200,000, or about 7.8%. Antam’s gain of about 0.8% still trails global gold’s rise of about 4.9%.',
          },
          {
            id: 'Di Galeri 24, Galeri24 naik Rp12.000 ke Rp2.479.000 (buyback Rp2.333.000, spread sekitar 5,9%) dan UBS naik Rp39.000 ke Rp2.535.000 (buyback Rp2.308.000, spread sekitar 9,0%). Harga jual Antam kini Rp78.000 di atas Galeri24 dan Rp22.000 di atas UBS, tetapi buyback Antam tertinggi di antara ketiganya.',
            en: 'At Galeri 24, Galeri24 rose Rp12,000 to Rp2,479,000 (buyback Rp2,333,000, spread about 5.9%) and UBS rose Rp39,000 to Rp2,535,000 (buyback Rp2,308,000, spread about 9.0%). Antam’s selling price is now Rp78,000 above Galeri24’s and Rp22,000 above UBS’s, but Antam’s buyback is the highest of the three.',
          },
        ],
      },
      {
        heading: { id: 'Strategi: Jangan Kejar Lonjakan Sehari', en: 'Playbook: Don’t Chase a One-Day Spike' },
        paragraphs: [
          {
            id: 'Permintaan struktural tetap menjadi penopang. FX Leaders mencatat bank sentral membeli 321 ton emas pada kuartal III, naik 42% dari tahun lalu, dan kepemilikan ETF mencapai rekor 4.256 ton. Namun lonjakan hampir 5% dalam sehari juga rawan koreksi bila payroll Jumat kuat.',
            en: 'Structural demand remains a support. FX Leaders notes central banks bought 321 tonnes of gold in Q3, up 42% from a year earlier, and ETF holdings reached a record 4,256 tonnes. But a near-5% jump in a day is also vulnerable to a pullback if Friday’s payrolls are strong.',
          },
          {
            id: 'Bagi investor rupiah, membeli bertahap (DCA) dengan jumlah tetap lebih masuk akal daripada mengejar lonjakan sehari. Spread Antam yang menyempit ke 7,8% sedikit mengurangi biaya masuk, tetapi tetap bandingkan merek sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For rupiah investors, buying in fixed amounts over time (DCA) makes more sense than chasing a one-day spike. Antam’s spread narrowing to 7.8% trims the cost of entry a little, but compare brands before buying. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pemilu menekan dolar dan minyak sekaligus, tetapi selama peluang kenaikan bunga Desember di 79%, payroll Jumat tetap jadi penentu.',
      en: 'The vote knocked the dollar and oil at the same time, but with December hike odds at 79%, Friday’s payrolls still decide the next move.',
    },
    callout: 'rates',
    image: withBase('/article-gold-democratic-sweep-4130.png'),
    publishedAt: Date.parse('2026-11-05T03:20:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Investing.com: Gold extends rally above $4,100 as dollar, Treasury yields fall after U.S. vote', url: 'https://www.investing.com/news/commodities-news/gold-extends-rally-above-4100-as-dollar-treasury-yields-fall-after-us-vote-5002012' },
      { title: 'Trading Economics: Gold extends gain on US-Iran optimism', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kitco: Gold and silver surge as Democratic midterm sweep drives dollar, yields lower', url: 'https://www.kitco.com/news/article/2026-11-04/gold-and-silver-surge-democratic-midterm-sweep-drives-dollar-yields-lower' },
      { title: 'Kitco: Gold prices holding $4,000 as ADP says US economy created 86k jobs in October', url: 'https://www.kitco.com/news/article/2026-11-04/gold-prices-holding-4000-adp-says-us-economy-created-86k-jobs-october' },
      { title: 'FX Leaders: Gold fundamentals, midterm shock, softer dollar and record ETF holdings lift XAU/USD back above $4,000', url: 'https://www.fxleaders.com/news/2026/11/04/gold-fundamentals-midterm-shock-softer-dollar-and-record-etf-holdings-lift-xau-usd-back-above-4000/' },
      { title: 'FX Leaders: Gold price forecast, XAU/USD tests $3,920 on midterm election day, NFP Friday', url: 'https://www.fxleaders.com/news/2026/11/03/gold-price-forecast-xau-usd-tests-3920-on-midterm-election-day-after-2-oil-driven-rebound-nfp-friday/' },
      { title: 'Investor.id: Harga emas Antam (ANTM) hari ini, Kamis 5 November 2026, menguat', url: 'https://investor.id/market/460784/harga-emas-antam-antm-hari-ini-kamis-5-november-2026-menguat/2' },
      { title: 'Bloomberg Technoz: Harga emas Antam hari ini naik, buyback nanjak', url: 'https://www.bloombergtechnoz.com/detail-news/126819/harga-emas-antam-hari-ini-naik-buyback-nanjak' },
      { title: 'Kumparan: Harga emas 5 November 2026, Antam melesat Rp20 ribu, Galeri24 naik 12 ribu', url: 'https://kumparan.com/kumparanbisnis/harga-emas-5-november-2026-antam-melesat-rp-20-ribu-galeri24-naik-12-ribu-28VpOZrlqTw' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-steadies-3930-midterms-dollar-five-week-low',
    category: 'market',
    title: {
      id: 'Emas Stabil di $3.930 saat Hasil Pemilu Sela Menekan Dolar; Peluang Kenaikan Bunga Naik ke 78%',
      en: 'Gold Steadies Near $3,930 as Midterm Results Weigh on the Dollar; Hike Odds Rise to 78%',
    },
    excerpt: {
      id: 'Emas turun sekitar 0,5% pada Selasa lalu stabil di sekitar $3.938 pada Rabu pagi. Hasil awal pemilu sela yang menguntungkan Demokrat mendorong dolar ke level terendah lima pekan, tetapi peluang kenaikan bunga Fed Desember naik ke 78%. Antam turun Rp4.000 ke Rp2.537.000.',
      en: 'Gold fell about 0.5% on Tuesday, then steadied near $3,938 on Wednesday morning. Early midterm results favouring the Democrats pushed the dollar to a five-week low, but the odds of a December Fed hike rose to 78%. Antam fell Rp4,000 to Rp2,537,000.',
    },
    sections: [
      {
        heading: { id: 'Konsolidasi Setelah Pantulan 2%', en: 'Consolidation After a 2% Bounce' },
        paragraphs: [
          {
            id: 'Emas naik lebih dari 2% ke $3.954,41 pada Senin, pulih dari level terendah setahun, lalu turun sekitar 0,5% pada Selasa. Business Recorder mencatat spot di $3.926,52 pada Selasa siang waktu Asia, dan Liputan6 mencatat penutupan Selasa di sekitar $3.927.',
            en: 'Gold rose more than 2% to $3,954.41 on Monday, recovering from a one-year low, then fell about 0.5% on Tuesday. Business Recorder has spot at $3,926.52 around midday Tuesday in Asia, and Liputan6 puts Tuesday’s close near $3,927.',
          },
          {
            id: 'Analis KCM Trade, Tim Waterer, menyebut emas masih dalam fase konsolidasi setelah tekanan tajam pekan lalu, dan masih dijual sebagai aset likuid untuk menutup kerugian serta margin call di pasar lain. Pada Rabu pagi, Trading Economics mencatat emas stabil di sekitar $3.938, naik tipis 0,2%.',
            en: 'KCM Trade analyst Tim Waterer says gold is still consolidating after last week’s sharp drop and is still being sold as a liquid asset to cover losses and margin calls elsewhere. On Wednesday morning Trading Economics has gold steady near $3,938, up a slight 0.2%.',
          },
        ],
      },
      {
        heading: { id: 'Dolar Melemah, tetapi Bunga Masih Jadi Penghalang', en: 'The Dollar Slips, but Rates Still Stand in the Way' },
        paragraphs: [
          {
            id: 'Hasil awal pemilu sela menunjukkan Demokrat unggul di sejumlah kursi kunci. Trading Economics mencatat indeks dolar turun sekitar 0,6% ke 101,3, terendah lima pekan, karena pasar menimbang kemungkinan Demokrat menguasai DPR dan Senat. Kebuntuan politik bisa berarti belanja pemerintah lebih kecil. Brent juga turun ke sekitar $102,6, terendah empat pekan, sehingga kekhawatiran inflasi sedikit mereda.',
            en: 'Early midterm results show Democrats gaining in several key races. Trading Economics has the dollar index down about 0.6% at 101.3, a five-week low, as markets weigh a possible Democratic takeover of the House and Senate. Political gridlock could mean less government spending. Brent also fell to around $102.6, a four-week low, easing inflation worries slightly.',
          },
          {
            id: 'Dolar yang lemah dan minyak yang turun biasanya membantu emas. Masalahnya, pasar justru menaikkan taruhan kenaikan bunga: peluang Fed menaikkan bunga pada Desember kini sekitar 78%, dari sekitar 75% sehari sebelumnya. Yield 10 tahun AS masih sekitar 4,90%. Selama imbal hasil obligasi setinggi ini, emas yang tidak memberi bunga sulit naik jauh.',
            en: 'A weaker dollar and falling oil usually help gold. The problem is that markets raised their rate-hike bets instead: the odds of a December Fed hike are now about 78%, up from about 75% a day earlier. The US 10-year yield is still around 4.90%. With bond yields this high, a metal that pays no interest struggles to climb far.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Kunci', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Emas turun hampir 7% sepanjang Oktober dan jatuh di bawah $4.000 di akhir bulan. Investing.com mencatat emas sudah turun sekitar 25% sejak konflik AS–Iran dimulai akhir Februari. Harga kini sekitar 29,8% di bawah rekor $5.608,35 dan turun sekitar 4,9% dalam sebulan.',
            en: 'Gold fell almost 7% in October and broke below $4,000 at the end of the month. Investing.com notes gold is down about 25% since the US–Iran conflict began in late February. The price is now about 29.8% below its $5,608.35 record and down about 4.9% over the month.',
          },
          {
            id: 'FX Leaders mencatat resistance di $3.951 lalu $4.000, sekitar 1,6% di atas harga kini, dengan EMA 50 di $4.023. Support berada di $3.869 dan $3.828. Pekan ini padat: ADP dan ISM jasa hari ini, klaim pengangguran mingguan Kamis, lalu payroll Oktober Jumat dengan perkiraan 68.000 pekerjaan setelah 29.000 pada September.',
            en: 'FX Leaders puts resistance at $3,951 then $4,000, about 1.6% above the current price, with the 50 EMA at $4,023. Support sits at $3,869 and $3,828. The week is busy: ADP and ISM services today, weekly jobless claims on Thursday, then October payrolls on Friday, forecast at 68,000 jobs after 29,000 in September.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Tipis, Spread Tetap', en: 'Antam Dips, Spread Unchanged' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp4.000 ke Rp2.537.000, setelah dua hari naik. Buyback juga turun Rp4.000 ke Rp2.307.000 per gram, sehingga spread tetap Rp230.000, sekitar 9,1% dari harga jual. Pecahan 0,5 gram kini Rp1.318.500, 10 gram Rp24.920.000 dan 100 gram Rp248.060.000.',
            en: 'Antam’s 1-gram price fell Rp4,000 to Rp2,537,000 after two days of gains. Buyback also fell Rp4,000 to Rp2,307,000 per gram, so the spread holds at Rp230,000, about 9.1% of the selling price. The 0.5-gram bar is now Rp1,318,500, the 10-gram bar Rp24,920,000 and the 100-gram bar Rp248,060,000.',
          },
          {
            id: 'Di situs Galeri 24, Galeri24 tercatat Rp2.467.000 dengan buyback Rp2.322.000 (spread sekitar 5,9%), dan UBS Rp2.496.000 dengan buyback Rp2.297.000 (spread sekitar 8,0%). Antam kini Rp70.000 lebih mahal dari Galeri24 dan Rp41.000 lebih mahal dari UBS. Buyback Galeri24 bahkan Rp15.000 di atas buyback Antam.',
            en: 'On the Galeri 24 site, Galeri24 is listed at Rp2,467,000 with buyback at Rp2,322,000 (spread about 5.9%), and UBS at Rp2,496,000 with buyback at Rp2,297,000 (spread about 8.0%). Antam is now Rp70,000 dearer than Galeri24 and Rp41,000 dearer than UBS. Galeri24’s buyback is even Rp15,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Biarkan Data yang Bicara', en: 'Playbook: Let the Data Speak' },
        paragraphs: [
          {
            id: 'Skenario naik: dolar terus melemah setelah pemilu dan data tenaga kerja mendingin, sehingga taruhan kenaikan bunga surut dan emas kembali menguji $3.951 lalu $4.000. Skenario turun: ADP, ISM jasa atau payroll yang kuat menegaskan kenaikan bunga Desember dan emas kembali ke support $3.869 atau $3.828.',
            en: 'Upside scenario: the dollar keeps weakening after the vote and labour data cools, so rate-hike bets fade and gold retests $3,951 and then $4,000. Downside scenario: strong ADP, ISM services or payrolls confirm a December hike and gold falls back to support at $3,869 or $3,828.',
          },
          {
            id: 'Bagi investor rupiah, membeli bertahap (DCA) dengan jumlah tetap tetap lebih masuk akal daripada menebak hasil pemilu atau angka payroll. Bandingkan juga merek: selisih harga jual dan buyback antarmerek bisa mencapai puluhan ribu rupiah per gram. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For rupiah investors, buying in fixed amounts over time (DCA) still makes more sense than betting on the election result or the payroll number. Compare brands too: the gap in selling and buyback prices between brands can reach tens of thousands of rupiah per gram. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Dolar boleh melemah karena pemilu, tetapi selama pasar memperhitungkan kenaikan bunga Desember, emas tetap terkunci di bawah $4.000.',
      en: 'The dollar may slip on the election, but while markets price a December hike, gold stays locked below $4,000.',
    },
    callout: 'rates',
    image: withBase('/article-gold-midterms-dollar-3930.png'),
    publishedAt: Date.parse('2026-11-04T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold steady as US midterms, Iran talks in focus', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Trading Economics: Dollar falls on strong Democratic showing', url: 'https://tradingeconomics.com/united-states/currency' },
      { title: 'Business Recorder: Gold eases ahead of US midterm elections', url: 'https://www.brecorder.com/news/40447185/gold-eases-ahead-of-us-midterm-elections' },
      { title: 'Investing.com: Gold holds near $3,930 as Iran talks, U.S. midterms shape outlook', url: 'https://ng.investing.com/news/commodities-news/gold-holds-near-3930-as-iran-talks-us-midterms-shape-outlook-2780004' },
      { title: 'FX Leaders: Gold price forecast, XAU/USD tests $3,920 on midterm election day, NFP Friday', url: 'https://www.fxleaders.com/news/2026/11/03/gold-price-forecast-xau-usd-tests-3920-on-midterm-election-day-after-2-oil-driven-rebound-nfp-friday/' },
      { title: 'Liputan6.com: Harga emas Antam 4 November 2026 turun, cek daftar lengkapnya', url: 'https://www.liputan6.com/bisnis/read/8327978/harga-emas-antam-4-november-2026-turun-cek-daftar-lengkapnya' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-holds-3950-midterms-hot-ism',
    category: 'market',
    title: {
      id: 'Emas Bertahan di $3.950 Jelang Pemilu Sela AS; ISM yang Panas Menahan Laju ke $4.000',
      en: 'Gold Holds $3,950 Ahead of US Midterms as a Hot ISM Caps the Run at $4,000',
    },
    excerpt: {
      id: 'Emas naik sekitar 2% ke $3.955 pada Senin, pulih dari level terendah setahun, tetapi tertahan di bawah $4.000 setelah ISM manufaktur naik ke 55,5. Pasar masih memperhitungkan peluang sekitar 75% kenaikan bunga Fed pada Desember. Antam naik Rp10.000 ke Rp2.541.000 dan buyback naik Rp25.000.',
      en: 'Gold rose about 2% to $3,955 on Monday, recovering from a one-year low, but stalled below $4,000 after the ISM manufacturing index rose to 55.5. Markets still price about a 75% chance of a December Fed hike. Antam rose Rp10,000 to Rp2,541,000 and buyback rose Rp25,000.',
    },
    sections: [
      {
        heading: { id: 'Pantulan yang Tertahan di Bawah $4.000', en: 'A Bounce That Stalled Below $4,000' },
        paragraphs: [
          {
            id: 'Emas melanjutkan pantulan dari level terendah setahun. BullionVault mencatat emas naik hampir $75 dari penutupan Jumat dan menyentuh $3.948 saat siang di London. Kitco mencatat spot di $3.955,60, naik 2% dalam sehari, setelah sempat menguji resistance tepat di bawah $4.000.',
            en: 'Gold extended its bounce from a one-year low. BullionVault says gold gained almost $75 from Friday’s close to touch $3,948 by lunchtime in London. Kitco has spot at $3,955.60, up 2% on the day, after it tested resistance just below $4,000.',
          },
          {
            id: 'Laju itu terhenti oleh data ISM manufaktur Oktober. Indeksnya naik ke 55,5 dari 54,5, padahal konsensus memperkirakan angka tidak berubah. Produksi naik ke 59,0 dari 56,7 dan pesanan baru ke 55,3. Kitco mencatat aksi jual kembali muncul setelah rilis tersebut. Pada Selasa pagi, Trading Economics mencatat emas datar di sekitar $3.949.',
            en: 'The run was stopped by October’s ISM manufacturing data. The index rose to 55.5 from 54.5, while consensus expected no change. Production rose to 59.0 from 56.7 and new orders to 55.3. Kitco says renewed selling followed the release. On Tuesday morning Trading Economics has gold flat at around $3,949.',
          },
        ],
      },
      {
        heading: { id: 'Minyak Membantu, Bunga Masih Menahan', en: 'Oil Helps, Rates Still Hold It Back' },
        paragraphs: [
          {
            id: 'Pendorong utama pantulan adalah minyak. Trading Economics menyebut harga minyak turun karena tanda kemajuan diplomasi AS–Iran, sehingga sebagian kekhawatiran inflasi mereda. Brent kini sekitar $104,6 dan WTI sekitar $96,6.',
            en: 'The main driver of the bounce was oil. Trading Economics says oil fell on signs of US–Iran diplomatic progress, easing some inflation worries. Brent is now near $104.6 and WTI near $96.6.',
          },
          {
            id: 'Namun data ekonomi yang kuat memberi The Fed ruang untuk tetap fokus menekan inflasi. Pasar masih memperhitungkan peluang sekitar 75% kenaikan bunga pada Desember. Yield obligasi 10 tahun AS sekitar 4,91% dan indeks dolar sekitar 101,8. Selama imbal hasil obligasi setinggi ini, emas yang tidak memberi imbal hasil sulit naik jauh.',
            en: 'But strong economic data gives the Fed room to stay focused on inflation. Markets still price about a 75% chance of a December hike. The US 10-year yield is around 4.91% and the dollar index around 101.8. With bond yields this high, a metal that pays no yield struggles to climb far.',
          },
        ],
      },
      {
        heading: { id: 'Pemilu Sela dan Level yang Dipantau', en: 'The Midterms and the Levels in Focus' },
        paragraphs: [
          {
            id: 'AS menggelar pemilu sela hari ini. BullionVault mencatat jajak pendapat mengunggulkan Demokrat di DPR, sementara Senat terlalu ketat untuk ditebak; hasil mulai keluar Selasa malam waktu AS. Emas turun 11,0% dalam 40 sesi menjelang pemungutan suara, penurunan pra-pemilu sela terdalam dari lima pemilu yang dibandingkan. Dalam empat pemilu sela sebelumnya, emas selalu naik dalam 40 sesi setelahnya, dari 0,5% (2014) hingga 11,9% (2022).',
            en: 'The US holds its midterm elections today. BullionVault says polls favour the Democrats in the House while the Senate is too close to call, with results due from late Tuesday US time. Gold fell 11.0% in the 40 sessions before the vote, the steepest pre-midterm loss of the five elections compared. In each of the four previous midterms, gold rose over the 40 sessions after the vote, from 0.5% (2014) to 11.9% (2022).',
          },
          {
            id: 'Pola historis itu bukan jaminan. Emas masih sekitar 29,6% di bawah rekor $5.608,35 dari Januari dan turun sekitar 4,6% dalam sebulan. Resistance terdekat $4.000, sekitar 1,3% di atas harga kini, dan support di area penutupan Jumat, sekitar $75 lebih rendah. Setelah pemilu, pasar menunggu ADP dan ISM jasa pada Rabu, lalu payroll Oktober pada Jumat.',
            en: 'That historical pattern is no guarantee. Gold is still about 29.6% below its $5,608.35 January record and down about 4.6% over the month. The nearest resistance is $4,000, about 1.3% above the current price, with support around Friday’s close, about $75 lower. After the vote, markets await ADP and ISM services on Wednesday, then October payrolls on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Dua Hari, Spread Menyempit', en: 'Antam Up Two Days, Spread Narrows' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram naik Rp10.000 ke Rp2.541.000, kenaikan hari kedua. Buyback naik lebih besar, Rp25.000 ke Rp2.311.000 per gram. Spread menyempit dari Rp245.000 menjadi Rp230.000, atau sekitar 9,1% dari harga jual. Pecahan 0,5 gram kini Rp1.320.500 dan 10 gram Rp24.905.000.',
            en: 'Antam’s 1-gram price rose Rp10,000 to Rp2,541,000, a second daily gain. Buyback rose more, by Rp25,000 to Rp2,311,000 per gram. The spread narrowed from Rp245,000 to Rp230,000, or about 9.1% of the selling price. The 0.5-gram bar is now Rp1,320,500 and the 10-gram bar Rp24,905,000.',
          },
          {
            id: 'Merek lain juga naik. Galeri24 naik Rp8.000 ke Rp2.451.000 dengan buyback Rp2.307.000 (spread sekitar 5,9%), dan UBS naik Rp8.000 ke Rp2.475.000 dengan buyback Rp2.281.000 (spread sekitar 7,8%). Antam kini Rp90.000 lebih mahal dari Galeri24 dan Rp66.000 lebih mahal dari UBS. Buyback Galeri24 bahkan hampir setara buyback Antam, selisihnya hanya Rp4.000.',
            en: 'Other brands rose too. Galeri24 rose Rp8,000 to Rp2,451,000 with buyback at Rp2,307,000 (spread about 5.9%), and UBS rose Rp8,000 to Rp2,475,000 with buyback at Rp2,281,000 (spread about 7.8%). Antam is now Rp90,000 dearer than Galeri24 and Rp66,000 dearer than UBS. Galeri24’s buyback is almost level with Antam’s, just Rp4,000 apart.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Hari Volatil, Strategi Tetap', en: 'Playbook: A Volatile Day, a Steady Plan' },
        paragraphs: [
          {
            id: 'Hasil pemilu sela, ADP, ISM jasa dan payroll bisa menggerakkan emas puluhan dolar dalam beberapa hari. Skenario naik: data melemah dan minyak terus turun, sehingga taruhan kenaikan bunga surut dan $4.000 kembali diuji. Skenario turun: payroll kuat menegaskan kenaikan bunga Desember dan emas kembali ke low pekan lalu.',
            en: 'The midterm results, ADP, ISM services and payrolls could move gold by tens of dollars within days. Upside scenario: data softens and oil keeps falling, so rate-hike bets fade and $4,000 is tested again. Downside scenario: strong payrolls confirm a December hike and gold revisits last week’s low.',
          },
          {
            id: 'Bagi investor rupiah, cara paling sederhana menghadapi pekan seperti ini adalah membeli bertahap (DCA) dengan jumlah tetap, bukan menebak arah hasil pemilu. Perhatikan spread: dengan spread Antam sekitar 9,1%, emas perlu naik cukup jauh sebelum posisi baru impas. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For rupiah investors, the simplest way through a week like this is to buy in fixed amounts over time (DCA) rather than bet on the election outcome. Watch the spread: with Antam’s spread at about 9.1%, gold has to rise a fair way before a new position breaks even. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Minyak yang turun memberi emas ruang bernapas, tetapi selama pasar memperhitungkan kenaikan bunga Desember, $4.000 tetap jadi tembok.',
      en: 'Falling oil gives gold room to breathe, but while markets price a December hike, $4,000 remains a wall.',
    },
    callout: 'rates',
    image: withBase('/article-gold-midterms-3950.png'),
    publishedAt: Date.parse('2026-11-03T03:00:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold’s recovery hits a wall as US manufacturing heats up', url: 'https://www.kitco.com/news/article/2026-11-02/golds-recover-hits-wall-us-manufacturing-heats' },
      { title: 'BullionVault: Gold rallies nearly $75 after 11% pre-midterms plunge; silver rebounds', url: 'https://www.bullionvault.com/gold-news/gold-price-news/gold-price-us-midterms-110220261' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'IndexBox: Gold pulls back from session highs as strong ISM manufacturing data weighs on prices', url: 'https://www.indexbox.io/blog/gold-retreats-from-session-highs-as-strong-manufacturing-data-weighs-on-prices/' },
      { title: 'Medcom.id: Tren positif berlanjut, emas Antam naik ke Rp2.541.000 per gram', url: 'https://www.medcom.id/ekonomi/keuangan/8KyxWrXk-tren-positif-berlanjut-emas-antam-naik-ke-rp2-541-000-per-gram' },
      { title: 'Ngopibareng.id: Harga emas Selasa 3 November 2026, Antam naik Rp10.000, UBS dan Galeri24 ikut menguat', url: 'https://www.ngopibareng.id/read/harga-emas-selasa-3-november-2026-antam-naik-rp10-000-ubs-dan-galeri24-ikut-menguat' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebounds-toward-3900-oil-eases-payrolls-week',
    category: 'market',
    title: {
      id: 'Emas Memantul ke $3.900 saat Minyak Turun; Taruhan Kenaikan Bunga Masih Menahan',
      en: 'Gold Bounces to $3,900 as Oil Eases; Rate-Hike Bets Still Cap Gains',
    },
    excerpt: {
      id: 'Emas naik 0,6% ke $3.900 di sesi Asia Senin setelah Oktober terburuk sejak 2008, dibantu minyak yang turun. Namun pasar masih memperhitungkan peluang sekitar 75% kenaikan bunga Fed pada Desember. Antam naik Rp5.000 ke Rp2.531.000, memutus tiga hari penurunan.',
      en: 'Gold rose 0.6% to $3,900 in Monday’s Asian session after its worst October since 2008, helped by lower oil. But markets still price about a 75% chance of a December Fed hike. Antam rose Rp5,000 to Rp2,531,000, ending a three-day decline.',
    },
    sections: [
      {
        heading: { id: 'Pantulan di Awal Pekan', en: 'A Bounce to Start the Week' },
        paragraphs: [
          {
            id: 'Emas dibuka pekan ini dengan pantulan. Investing.com mencatat spot naik 0,6% ke $3.900,05 per ons pada sesi Asia, setelah sempat naik hingga 0,7%. Futures emas AS naik 0,2% ke $3.908,30, dan perak naik 1,4% ke $49,83.',
            en: 'Gold opened the week with a bounce. Investing.com has spot up 0.6% to $3,900.05 an ounce in the Asian session, after gaining as much as 0.7%. US gold futures rose 0.2% to $3,908.30, and silver rose 1.4% to $49.83.',
          },
          {
            id: 'Pantulan ini datang setelah penurunan tajam. Pada Jumat emas jatuh 3,7% ke level terendah setahun, dan Oktober menjadi penurunan bulanan terdalam sejak 2008. Investing.com menyebut harga minyak yang turun dua sesi berturut-turut meredakan sebagian kekhawatiran inflasi, sementara pembeli yang menunggu harga murah kembali masuk.',
            en: 'The bounce follows a steep drop. On Friday gold fell 3.7% to a one-year low, and October was its steepest monthly decline since 2008. Investing.com says oil falling for a second session eased some inflation worries, while bargain hunters came back in.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Pantulan Ini Belum Cukup', en: 'Why the Bounce Isn’t Enough Yet' },
        paragraphs: [
          {
            id: 'Masalah utama emas belum berubah: ekspektasi bunga. Trading Economics menyebut pasar masih memperhitungkan peluang sekitar 75% kenaikan bunga Fed pada Desember, setelah Fed menahan bunga di 3,75%–4,00% pada 28 Oktober dengan dua pejabat meminta kenaikan. Yield obligasi AS masih sekitar 4,94%, tinggi bagi aset tanpa imbal hasil seperti emas.',
            en: 'Gold’s main problem hasn’t changed: rate expectations. Trading Economics says markets still price about a 75% chance of a December Fed hike, after the Fed held at 3.75%–4.00% on October 28 with two officials calling for a hike. US yields are still around 4.94%, high for a non-yielding asset like gold.',
          },
          {
            id: 'Minyak memang turun, tetapi masih mahal: Brent sekitar $110 dan WTI sekitar $101 per barel. Indeks dolar berada di sekitar 101,9–102. Risiko lain datang dari saham teknologi, karena aksi jual di sana bisa memaksa investor menjual emas untuk menutup kerugian, dan dari ancaman Trump untuk kembali menyerang Iran setelah pemilu sela.',
            en: 'Oil is lower but still expensive: Brent is around $110 and WTI around $101 a barrel. The dollar index is around 101.9–102. Other risks come from tech stocks, since a selloff there can force investors to sell gold to cover losses, and from Trump’s threats to resume strikes on Iran after the midterms.',
          },
        ],
      },
      {
        heading: { id: 'Level dan Agenda Pekan Ini', en: 'Levels and This Week’s Calendar' },
        paragraphs: [
          {
            id: 'Emas kini sekitar 30,5% di bawah rekor $5.608,35 dari Januari dan, menurut Trading Economics, turun sekitar 5,7% dalam sebulan terakhir. Resistance pertama $4.000, sekitar 2,6% di atas harga saat ini. Support terdekat adalah low pekan lalu di $3.870,25, sekitar 0,8% di bawah, lalu $3.750, sekitar 3,8% di bawah.',
            en: 'Gold is now about 30.5% below its $5,608.35 January record and, per Trading Economics, down about 5.7% over the past month. First resistance is $4,000, about 2.6% above the current price. Nearest support is last week’s $3,870.25 low, about 0.8% below, then $3,750, about 3.8% below.',
          },
          {
            id: 'Skenario dasar Financefeeds adalah rentang $3.800–3.950, dan survei Kitco menunjukkan 10 dari 16 analis Wall Street (63%) memperkirakan emas turun. Agenda: ISM manufaktur Senin, pemilu sela AS dan JOLTS Selasa, ADP dan ISM jasa Rabu, Bank of England Kamis, dan payroll Oktober Jumat. Data kerja yang kuat bisa menguatkan taruhan kenaikan bunga.',
            en: 'Financefeeds’ base case is a $3,800–3,950 range, and Kitco’s survey shows 10 of 16 Wall Street analysts (63%) expecting lower gold. Calendar: ISM manufacturing Monday, the US midterms and JOLTS Tuesday, ADP and ISM services Wednesday, the Bank of England Thursday and October payrolls Friday. Strong jobs data could firm up hike bets.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Tipis, Galeri24 dan UBS Tetap', en: 'Antam Edges Up, Galeri24 and UBS Unchanged' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram naik Rp5.000 ke Rp2.531.000, memutus penurunan tiga hari yang total mencapai Rp44.000. Buyback naik lebih banyak, Rp10.000 ke Rp2.286.000 per gram, sehingga spread menyempit dari Rp250.000 ke Rp245.000, atau sekitar 9,7% dari harga jual. Bar 10 gram kini Rp24.805.000.',
            en: 'Antam’s 1-gram price rose Rp5,000 to Rp2,531,000, ending a three-day decline that totalled Rp44,000. Buyback rose more, Rp10,000 to Rp2,286,000 per gram, so the spread narrowed from Rp250,000 to Rp245,000, about 9.7% of the selling price. The 10-gram bar is now Rp24,805,000.',
          },
          {
            id: 'Galeri24 dan UBS tidak berubah dari Minggu. Galeri24 Rp2.443.000 (buyback Rp2.299.000, spread sekitar 5,9%) dan UBS Rp2.467.000 (buyback Rp2.274.000, spread sekitar 7,8%). Harga jual Antam kini Rp88.000 di atas Galeri24 dan Rp64.000 di atas UBS, sementara buyback Galeri24 masih Rp13.000 di atas Antam.',
            en: 'Galeri24 and UBS are unchanged from Sunday. Galeri24 is at Rp2,443,000 (buyback Rp2,299,000, spread about 5.9%) and UBS at Rp2,467,000 (buyback Rp2,274,000, spread about 7.8%). Antam’s selling price is now Rp88,000 above Galeri24’s and Rp64,000 above UBS’s, while Galeri24’s buyback is still Rp13,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Cara Membaca Pantulan', en: 'How to Read the Bounce' },
        paragraphs: [
          {
            id: 'Satu hari naik setelah penurunan bulanan terdalam sejak 2008 belum menandakan tren berbalik. Selama pasar memperhitungkan kenaikan bunga dan yield bertahan dekat 4,9%, pantulan bisa cepat hilang jika data kerja Jumat kuat. Sebaliknya, data yang lebih lemah dan minyak yang terus turun bisa membuka jalan ke $4.000.',
            en: 'One up day after the steepest monthly drop since 2008 doesn’t mark a reversal. As long as markets price a hike and yields hold near 4.9%, the bounce can fade quickly if Friday’s jobs data is strong. Conversely, softer data and oil that keeps falling could open the way to $4,000.',
          },
          {
            id: 'Bagi investor DCA, pekan seperti ini adalah alasan untuk tetap pada jadwal, bukan mengejar pantulan atau menebak payroll. Membandingkan merek juga penting: spread Antam sekitar 9,7% berarti emas batangan paling cocok untuk horizon panjang. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For DCA investors, a week like this is a reason to stick to the schedule, not to chase the bounce or guess payrolls. Comparing brands matters too: Antam’s spread of about 9.7% means gold bars suit long horizons best. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas memantul ke $3.900, tetapi selama peluang kenaikan bunga Desember sekitar 75%, $4.000 masih menjadi ujian berat.',
      en: 'Gold bounced to $3,900, but with December hike odds around 75%, $4,000 remains a tough test.',
    },
    callout: 'rates',
    image: withBase('/article-gold-rebound-3900.png'),
    publishedAt: Date.parse('2026-11-02T03:00:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      {
        title: 'Investing.com: Gold rebounds toward $3,900 as dip buyers emerge, Iran risks persist',
        url: 'https://www.investing.com/news/commodities-news/gold-rebounds-toward-3900-as-dip-buyers-emerge-iran-risks-persist-4989797',
      },
      {
        title: 'Trading Economics: Gold price',
        url: 'https://tradingeconomics.com/commodity/gold',
      },
      {
        title: 'Financefeeds: Gold Price Today $3,875: 63% of Wall Street Says Lower',
        url: 'https://financefeeds.com/gold-price-today-3875-sunday-week-ahead-midterms-3-november-jobs-6-november-bull-4000-bear-3750',
      },
      {
        title: 'CNBC Indonesia: Mimpi Buruk Usai! Harga Emas Antam Logam Mulia Hari Ini Naik Rp5.000',
        url: 'https://www.cnbcindonesia.com/research/20261102091537-128-781403/mimpi-buruk-usai-harga-emas-antam-logam-mulia-hari-ini-naik-rp5000',
      },
      {
        title: 'Medcom.id: Harga Emas Antam Hari Ini Naik ke Rp 2.531.000/Gram, Cek Daftarnya',
        url: 'https://www.medcom.id/ekonomi/bisnis/4KZQpBEk-harga-emas-antam-hari-ini-naik-ke-rp-2-531-000-gram-cek-daftarnya',
      },
      {
        title: 'Galeri 24: Harga emas hari ini',
        url: 'https://galeri24.co.id/harga-emas/',
      },
    ],
  },
  {
    slug: 'gold-ends-october-down-7-percent-midterms-payrolls-week',
    category: 'market',
    title: {
      id: 'Emas Tutup Oktober Turun 7,2% di $3.875; Pekan Pemilu Sela dan Payroll Menanti',
      en: 'Gold Ends October Down 7.2% at $3,875; Midterms and Payrolls Week Ahead',
    },
    excerpt: {
      id: 'Emas mengakhiri Oktober di level terlemah setahun, turun 3,7% dalam sepekan dan sekitar 7,2% dalam sebulan. Pekan ini pasar menghadapi ISM, pemilu sela AS dan data payroll. Antam masih Rp2.526.000 pada Minggu, sementara Galeri24 dan UBS sudah turun sekitar Rp35.000.',
      en: 'Gold ended October at a one-year low, down 3.7% on the week and about 7.2% on the month. This week the market faces ISM, the US midterms and payrolls. Antam is still at Rp2,526,000 on Sunday, while Galeri24 and UBS have already fallen about Rp35,000.',
    },
    sections: [
      {
        heading: { id: 'Oktober Ditutup dengan Luka', en: 'October Closes Bruised' },
        paragraphs: [
          {
            id: 'Emas menutup bulan dengan tekanan berat. Financefeeds mencatat spot ditutup Jumat di $3.875,19, sementara kontrak Desember COMEX selesai di $3.898,90, turun 3,3% dalam sehari. Dalam sepekan emas turun 3,7%, dan sepanjang Oktober sekitar 7,2%, penurunan bulanan kedua berturut-turut.',
            en: 'Gold closed the month under heavy pressure. Financefeeds has spot closing Friday at $3,875.19, while December COMEX futures settled at $3,898.90, down 3.3% on the day. Gold fell 3.7% on the week and about 7.2% in October, a second straight monthly decline.',
          },
          {
            id: 'Kitco mencatat pekan ini dibuka di $3.994,95, sempat naik ke $4.082,50 pada Rabu, lalu jatuh ke $3.870,25 pada Jumat. Pasar logam tutup di akhir pekan, sehingga harga Jumat menjadi titik awal ketika sesi Asia dibuka Senin, 2 November.',
            en: 'Kitco says the week opened at $3,994.95, rose to $4,082.50 on Wednesday, then fell to $3,870.25 on Friday. Metals markets are shut over the weekend, so Friday’s price is the starting point when the Asian session opens on Monday, November 2.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Bunga Masih Menjadi Beban', en: 'Why Rates Still Weigh' },
        paragraphs: [
          {
            id: 'Fed menahan bunga di 3,75%–4,00% pada 28 Oktober, tetapi dua pejabat meminta kenaikan segera. Data PCE September menunjukkan inflasi 3,6% yoy dan PDB kuartal III tumbuh 3,4% tahunan. Kombinasi ini membuat pasar memperhitungkan kenaikan lagi: Polymarket memberi peluang 70% untuk kenaikan sebelum akhir tahun.',
            en: 'The Fed held rates at 3.75%–4.00% on October 28, but two officials called for an immediate hike. September PCE showed inflation at 3.6% y/y and Q3 GDP grew 3.4% annualised. Together they have the market pricing another hike: Polymarket puts the odds of a hike before year-end at 70%.',
          },
          {
            id: 'Yield Treasury 10 tahun berada di 4,93%, tinggi bagi aset tanpa imbal hasil seperti emas. Pasar saham juga goyah: S&P 500 turun 1,82% dan Nasdaq 2,86% pada Jumat. Trading Economics menyebut kemungkinan penjualan paksa dan margin call, ditambah permintaan fisik yang lesu di Asia, sebagai faktor tambahan.',
            en: 'The 10-year Treasury yield is at 4.93%, high for a non-yielding asset like gold. Stocks wobbled too: the S&P 500 fell 1.82% and the Nasdaq 2.86% on Friday. Trading Economics cites possible forced selling and margin calls, plus subdued physical demand in Asia, as added factors.',
          },
        ],
      },
      {
        heading: { id: 'Level dan Agenda Pekan Ini', en: 'Levels and This Week’s Calendar' },
        paragraphs: [
          {
            id: 'Financefeeds memetakan tiga skenario. Skenario dasar $3.840–3.950 jika penjualan mereda. Skenario turun ke $3.800, sekitar 1,9% di bawah penutupan, jika data kerja kuat dan aksi jual paksa berlanjut. Skenario naik ke $4.000, sekitar 3,2% di atas, jika saham stabil dan data kerja mendinginkan taruhan kenaikan bunga.',
            en: 'Financefeeds maps three scenarios. The base case is $3,840–3,950 if selling slows. The bear case is $3,800, about 1.9% below the close, if jobs data is strong and forced selling persists. The bull case is $4,000, about 3.2% above, if stocks stabilise and jobs data cools hike bets.',
          },
          {
            id: 'Survei Kitco menunjukkan 10 dari 16 analis Wall Street (63%) memperkirakan emas turun, sementara 53% responden ritel masih memperkirakan naik. Marc Chandler menyebut rentang $3.750–3.850. Agenda: ISM manufaktur Senin, pemilu sela dan JOLTS Selasa, ADP dan ISM jasa Rabu, Bank of England Kamis, payroll Oktober Jumat. Emas kini sekitar 30,9% di bawah rekor $5.608,35.',
            en: 'Kitco’s survey shows 10 of 16 Wall Street analysts (63%) expecting lower gold, while 53% of retail respondents still expect gains. Marc Chandler cites a $3,750–3,850 range. Calendar: ISM manufacturing Monday, the midterms and JOLTS Tuesday, ADP and ISM services Wednesday, the Bank of England Thursday, October payrolls Friday. Gold is now about 30.9% below its $5,608.35 record.',
          },
        ],
      },
      {
        heading: { id: 'Antam Tertahan, Galeri24 dan UBS Sudah Turun', en: 'Antam Holds, Galeri24 and UBS Already Lower' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram masih Rp2.526.000 dengan buyback Rp2.276.000, karena Logam Mulia belum memperbarui harga pada Minggu. Menurut rekap Liputan6, sepanjang pekan lalu Antam bergerak dari Rp2.540.000 pada Senin ke puncak Rp2.570.000 pada Rabu, lalu turun ke Rp2.526.000 pada Sabtu. Buyback turun Rp59.000 dalam sepekan, dari Rp2.335.000.',
            en: 'Antam’s 1-gram price is still Rp2,526,000 with a Rp2,276,000 buyback, as Logam Mulia has not updated prices on Sunday. Per Liputan6’s recap, Antam moved last week from Rp2,540,000 on Monday to a Rp2,570,000 peak on Wednesday, then fell to Rp2,526,000 on Saturday. Buyback fell Rp59,000 over the week, from Rp2,335,000.',
          },
          {
            id: 'Galeri24 dan UBS sudah memperbarui harga hari Minggu. Galeri24 turun Rp35.000 ke Rp2.443.000 (buyback Rp2.299.000, spread sekitar 5,9%), dan UBS turun Rp34.000 ke Rp2.467.000 (buyback Rp2.274.000, spread sekitar 7,8%). Spread Antam sekitar 9,9%, dan selisih harga jualnya Rp83.000 di atas Galeri24 dan Rp59.000 di atas UBS.',
            en: 'Galeri24 and UBS have already updated their Sunday prices. Galeri24 fell Rp35,000 to Rp2,443,000 (buyback Rp2,299,000, spread about 5.9%), and UBS fell Rp34,000 to Rp2,467,000 (buyback Rp2,274,000, spread about 7.8%). Antam’s spread is about 9.9%, and its selling price is Rp83,000 above Galeri24’s and Rp59,000 above UBS’s.',
          },
        ],
      },
      {
        heading: { id: 'Cara Menyikapi Pekan Data', en: 'How to Approach a Data-Heavy Week' },
        paragraphs: [
          {
            id: 'Di balik tekanan jangka pendek, permintaan struktural belum hilang: Financefeeds mencatat ETF emas global menerima arus masuk sekitar $10 miliar pada September dan memegang rekor 4.256 ton. Namun pekan ini harga akan lebih ditentukan data kerja AS dan ekspektasi bunga daripada faktor jangka panjang.',
            en: 'Behind the short-term pressure, structural demand hasn’t vanished: Financefeeds notes global gold ETFs took in about $10 billion in September and hold a record 4,256 tonnes. But this week price is likely to be driven more by US jobs data and rate expectations than by long-term factors.',
          },
          {
            id: 'Bagi investor DCA, pekan dengan banyak data adalah alasan untuk tetap pada jadwal, bukan menebak hasil payroll. Spread lebar Antam juga mengingatkan bahwa emas batangan cocok untuk horizon panjang, dan membandingkan merek layak dilakukan. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For DCA investors, a data-heavy week is a reason to stick to the schedule, not to guess the payroll print. Antam’s wide spread is also a reminder that gold bars suit long horizons, and comparing brands is worth the effort. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas kehilangan sekitar 7,2% di Oktober; pekan ini payroll dan pemilu sela akan menentukan apakah $3.800 diuji.',
      en: 'Gold lost about 7.2% in October; this week payrolls and the midterms will decide whether $3,800 gets tested.',
    },
    callout: 'rates',
    image: withBase('/article-gold-october-close-week-ahead.png'),
    publishedAt: Date.parse('2026-11-01T03:30:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      {
        title: 'Financefeeds: Gold Price Today: $3,875 After a 7% October Drop',
        url: 'https://financefeeds.com/gold-price-today-3875-saturday-week-ahead-after-second-monthly-decline-midterms-jobs-report-bull-4000-bear-3800/',
      },
      {
        title: 'Kitco: Wall Street abandons ship after gold sinks below $3,900/oz, Main Street maintains bullish majority bias as midterms, payrolls loom',
        url: 'https://www.kitco.com/news/article/2026-10-30/wall-street-abandons-ship-after-gold-sinks-below-3900oz-main-street',
      },
      {
        title: 'Trading Economics: Gold price',
        url: 'https://tradingeconomics.com/commodity/gold',
      },
      {
        title: 'Liputan6: Harga Emas Antam Sepekan: Sempat Naik, Lalu Anjlok ke Rp 2,52 Juta',
        url: 'https://www.liputan6.com/bisnis/read/8325878/harga-emas-antam-sepekan-sempat-naik-lalu-anjlok-ke-rp-252-juta',
      },
      {
        title: 'Galeri 24: Harga emas hari ini',
        url: 'https://galeri24.co.id/harga-emas/',
      },
    ],
  },
  {
    slug: 'gold-plunges-below-3900-year-low-antam-buyback-down-65000',
    category: 'market',
    title: {
      id: 'Emas Ambruk ke Bawah $3.900, Terendah dalam Setahun; Buyback Antam Anjlok Rp65.000',
      en: 'Gold Plunges Below $3,900 to a One-Year Low; Antam Buyback Drops Rp65,000',
    },
    excerpt: {
      id: 'Emas turun 3,62% dalam sehari ke $3.875 dan menyentuh level terlemah dalam lebih dari setahun, tertekan taruhan kenaikan Fed dan minyak yang naik akibat insiden di Selat Hormuz. Harga Antam 1 gram turun Rp20.000 ke Rp2.526.000, tetapi buyback anjlok Rp65.000 sehingga spread melebar ke sekitar 9,9%.',
      en: 'Gold fell 3.62% in a day to $3,875 and touched its weakest level in more than a year, pressured by Fed hike bets and oil lifted by an incident in the Strait of Hormuz. Antam’s 1-gram price fell Rp20,000 to Rp2,526,000, but buyback dropped Rp65,000, widening the spread to about 9.9%.',
    },
    sections: [
      {
        heading: { id: 'Jumat yang Berat untuk Logam Mulia', en: 'A Heavy Friday for Precious Metals' },
        paragraphs: [
          {
            id: 'Emas tertekan tajam di akhir pekan. Kitco mencatat spot di $3.875,05 pada Jumat malam, turun 3,62% dalam sehari dan 3,74% dalam sepekan. Harga sempat menyentuh $3.870,25, level terlemah dalam lebih dari setahun, padahal pekan ini dibuka di $3.994,95 dan sempat mencapai $4.082,50 menjelang keputusan Fed.',
            en: 'Gold sold off hard into the weekend. Kitco had spot at $3,875.05 on Friday evening, down 3.62% on the day and 3.74% on the week. Price touched $3,870.25, its weakest level in more than a year, after the week opened at $3,994.95 and reached $4,082.50 ahead of the Fed decision.',
          },
          {
            id: 'Tekanan merata di semua logam. USAGold mencatat perak anjlok 5,90% ke $49,09, kembali di bawah $50, dan platinum turun 4,22% ke $1.425,20. Rasio emas-perak naik dari 76,8 ke 79,4. USAGold menilai penjualan ini lebih mirip pelepasan posisi untuk mencari likuiditas daripada perubahan pandangan jangka panjang.',
            en: 'The pressure hit every metal. USAGold says silver dropped 5.90% to $49.09, back below $50, and platinum fell 4.22% to $1,425.20. The gold-silver ratio rose from 76.8 to 79.4. USAGold reads the selling as deleveraging for liquidity rather than a change in long-term views.',
          },
        ],
      },
      {
        heading: { id: 'Fed, Minyak, dan Selat Hormuz', en: 'The Fed, Oil and the Strait of Hormuz' },
        paragraphs: [
          {
            id: 'Latar belakangnya sudah terbentuk sepanjang pekan. Fed menahan bunga di 3,75–4,00% dengan dua dissent yang meminta kenaikan, lalu PDB kuartal III tumbuh 3,4% dan PCE tahunan naik ke 3,6%. Trading Economics mencatat pasar memberi peluang sekitar 75% kenaikan pada Desember menurut CME FedWatch. Kenaikan bunga membuat emas, yang tidak memberi imbal hasil, kurang menarik.',
            en: 'The backdrop built up all week. The Fed held at 3.75–4.00% with two dissents calling for a hike, then Q3 GDP grew 3.4% and annual PCE rose to 3.6%. Trading Economics notes markets price about 75% odds of a December hike, according to CME FedWatch. Higher rates make gold, which pays no yield, less attractive.',
          },
          {
            id: 'Minyak menambah tekanan. Yahoo Finance melaporkan sebuah tanker di Selat Hormuz terkena bahan peledak menurut UKMTO, dan Trading Economics mencatat Brent naik ke sekitar $113,43 serta WTI ke $104,12. Minyak mahal memperkuat argumen bahwa bunga akan tinggi lebih lama. Yield obligasi AS berada di sekitar 4,93% dan indeks dolar di 101,96.',
            en: 'Oil added to the pressure. Yahoo Finance reports that a tanker in the Strait of Hormuz was hit by explosives, according to UKMTO, and Trading Economics shows Brent up to about $113.43 and WTI to $104.12. Expensive oil strengthens the case for rates staying high for longer. The US bond yield is about 4.93% and the dollar index 101.96.',
          },
        ],
      },
      {
        heading: { id: 'Level yang Dipantau Pekan Depan', en: 'Levels to Watch Next Week' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun 7,23% dalam sebulan, dan pada $3.875 harganya sekitar 30,9% di bawah rekor $5.608,35 pada Januari 2026. Analis yang dikutip Kitco menilai zona support $3.900–4.000 sudah jebol. Marc Chandler melihat peluang turun ke $3.750–3.850, sementara Jesse Colombo menyebut support berikutnya di sekitar $3.500. USAGold juga mencatat harga sudah menembus low Juli di sekitar $3.941.',
            en: 'Trading Economics shows gold down 7.23% on the month, and at $3,875 it sits about 30.9% below its $5,608.35 record from January 2026. Analysts quoted by Kitco see the $3,900–4,000 support zone as broken. Marc Chandler sees room to fall to $3,750–3,850, while Jesse Colombo puts the next support around $3,500. USAGold also notes price has broken the July low near $3,941.',
          },
          {
            id: 'Sentimen terbelah. Dalam survei Kitco, 63% analis Wall Street memperkirakan emas turun pekan depan, sementara 53% investor ritel masih memperkirakan naik. Agenda padat: ISM manufaktur Senin, pemilu sela AS dan JOLTS Selasa, ADP dan ISM jasa Rabu, keputusan Bank of England Kamis, lalu data payroll Oktober Jumat. Data tenaga kerja yang melemah bisa meredakan taruhan kenaikan Fed.',
            en: 'Sentiment is split. In Kitco’s survey, 63% of Wall Street analysts expect lower gold next week, while 53% of retail investors still expect gains. The calendar is full: ISM manufacturing Monday, the US midterms and JOLTS Tuesday, ADP and ISM services Wednesday, the Bank of England decision Thursday, then October payrolls Friday. Weaker jobs data could cool Fed hike bets.',
          },
        ],
      },
      {
        heading: { id: 'Buyback Antam Turun Lebih Dalam', en: 'Antam’s Buyback Falls Further' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp20.000 ke Rp2.526.000, penurunan hari ketiga berturut-turut. Yang lebih mencolok, buyback anjlok Rp65.000 ke Rp2.276.000 per gram. Spread pun melebar dari Rp205.000 ke Rp250.000, atau sekitar 9,9%. Artinya, pembeli hari ini perlu kenaikan harga hampir 10% sebelum impas jika menjual kembali ke Antam.',
            en: 'Antam’s 1-gram price fell Rp20,000 to Rp2,526,000, its third straight decline. More striking, buyback dropped Rp65,000 to Rp2,276,000 per gram. The spread widened from Rp205,000 to Rp250,000, or about 9.9%. That means a buyer today needs a price rise of almost 10% to break even when selling back to Antam.',
          },
          {
            id: 'Galeri24 turun Rp21.000 ke Rp2.478.000 (buyback Rp2.337.000, spread sekitar 5,7%), dan UBS turun Rp23.000 ke Rp2.501.000 (buyback Rp2.312.000, spread sekitar 7,6%). Selisih harga jual Antam dengan Galeri24 kini Rp48.000. Di sisi jual kembali, buyback Galeri24 Rp61.000 dan UBS Rp36.000 di atas Antam, selisih yang penting bagi yang berencana menjual.',
            en: 'Galeri24 fell Rp21,000 to Rp2,478,000 (buyback Rp2,337,000, spread about 5.7%), and UBS fell Rp23,000 to Rp2,501,000 (buyback Rp2,312,000, spread about 7.6%). Antam’s selling price is now Rp48,000 above Galeri24’s. On the sell-back side, Galeri24’s buyback is Rp61,000 and UBS’s Rp36,000 above Antam’s, a gap that matters for anyone planning to sell.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Saat Emas di Titik Terendah Setahun', en: 'A Playbook at a One-Year Low' },
        paragraphs: [
          {
            id: 'Tekanan saat ini datang dari suku bunga, minyak, dan pelepasan posisi, bukan dari satu kabar buruk tentang emas sendiri. Jika payroll Oktober dan data ISM melemah, emas bisa memantul ke zona $3.900–4.000 yang kini menjadi resistance. Jika data tetap kuat dan minyak terus naik, ujian ke $3.750–3.850 menjadi skenario yang dipantau analis.',
            en: 'The current pressure comes from rates, oil and deleveraging, not from bad news about gold itself. If October payrolls and the ISM data weaken, gold could bounce back toward the $3,900–4,000 zone, which is now resistance. If the data stays strong and oil keeps rising, a test of $3,750–3,850 is the scenario analysts are watching.',
          },
          {
            id: 'Bagi investor DCA, membeli dengan jumlah tetap secara berkala tetap lebih masuk akal daripada menebak dasar harga, apalagi saat volatilitas tinggi. Spread Antam yang kini sekitar 9,9% juga mengingatkan bahwa emas batangan cocok untuk horizon panjang, dan membandingkan merek layak dilakukan. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For DCA investors, buying a fixed amount at regular intervals still makes more sense than guessing the bottom, especially when volatility is high. Antam’s spread, now about 9.9%, is also a reminder that gold bars suit long horizons, and comparing brands is worth the effort. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas turun 3,62% dalam sehari ke level terlemah setahun, dan buyback Antam turun tiga kali lebih dalam dari harga jualnya.',
      en: 'Gold fell 3.62% in a day to a one-year low, and Antam’s buyback fell more than three times as far as its selling price.',
    },
    callout: 'rates',
    image: withBase('/article-gold-below-3900-year-low.png'),
    publishedAt: Date.parse('2026-10-31T03:30:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      {
        title: 'Kitco: Wall Street abandons ship after gold sinks below $3,900/oz, Main Street maintains bullish majority bias as midterms, payrolls loom',
        url: 'https://www.kitco.com/news/article/2026-10-30/wall-street-abandons-ship-after-gold-sinks-below-3900oz-main-street',
      },
      {
        title: 'USAGold: Gold Tumbles 3% To $3,897 As Fed Hike Bets Deepen; Silver Sinks Below $50',
        url: 'https://www.usagold.com/daily-precious-metals-market-report-october-30-2026/',
      },
      {
        title: 'Trading Economics: Gold price',
        url: 'https://tradingeconomics.com/commodity/gold',
      },
      {
        title: 'Yahoo Finance: Gold price today, Friday, October 30, 2026: Gold slips below $4,000 as Mid-East concerns mount',
        url: 'https://finance.yahoo.com/personal-finance/investing/article/gold-price-today-friday-october-30-2026-gold-slips-below-4000-as-mid-east-concerns-mount-111451238.html',
      },
      {
        title: 'ANTARA: Harga emas Antam lanjutkan tren penurunan menjadi Rp2,526 juta/gr',
        url: 'https://www.antaranews.com/berita/5823123/harga-emas-antam-lanjutkan-tren-penurunan-menjadi-rp2526-juta-gr',
      },
      {
        title: 'tvOne News: Harga Emas Antam Hari Ini 31 Oktober 2026 Lagi-Lagi Menurun, Kini Jadi Rp2.526.000 per Gram',
        url: 'https://www.tvonenews.com/ekonomi/475873-harga-emas-antam-hari-ini-31-oktober-2026-lagi-lagi-menurun-kini-jadi-rp2526000-per-gram',
      },
      {
        title: 'Galeri 24: Harga emas hari ini',
        url: 'https://galeri24.co.id/harga-emas/',
      },
    ],
  },
  {
    slug: 'gold-slips-below-4000-hot-gdp-pce-antam-down-13000',
    category: 'market',
    title: {
      id: 'Emas Tergelincir ke Bawah $4.000 Usai PDB dan PCE Panas, Antam Turun Rp13.000',
      en: 'Gold Slips Below $4,000 After Hot GDP and PCE, Antam Down Rp13,000',
    },
    excerpt: {
      id: 'PDB AS kuartal III tumbuh 3,4% dan PCE September naik ke 3,6% tahunan, menjaga taruhan kenaikan Fed Desember. Emas turun 1% ke $4.025 lalu sekitar $3.998 Jumat pagi. Harga Antam 1 gram turun Rp13.000 ke Rp2.546.000, sementara Galeri24 dan UBS tidak berubah.',
      en: 'US Q3 GDP grew 3.4% and September PCE rose to 3.6% annually, keeping December Fed hike bets alive. Gold fell 1% to $4,025, then to about $3,998 on Friday morning. Antam’s 1-gram price fell Rp13,000 to Rp2,546,000, while Galeri24 and UBS were unchanged.',
    },
    sections: [
      {
        heading: { id: 'Data AS Lebih Panas dari Perkiraan', en: 'US Data Runs Hotter Than Expected' },
        paragraphs: [
          {
            id: 'Perkiraan awal PDB AS kuartal III menunjukkan pertumbuhan 3,4% secara tahunan, di atas perkiraan sekitar 3,2% dan jauh dari 2,2% pada kuartal II. Belanja konsumen tumbuh 3,8%. Di saat yang sama, indeks PCE September naik 0,5% secara bulanan, kenaikan terbesar dalam enam bulan, sehingga inflasi tahunan naik dari 3,4% ke 3,6%.',
            en: 'The advance estimate of US Q3 GDP showed 3.4% annualized growth, above the roughly 3.2% expected and well up from 2.2% in Q2. Consumer spending grew 3.8%. At the same time, the September PCE index rose 0.5% on the month, its biggest gain in six months, lifting annual inflation from 3.4% to 3.6%.',
          },
          {
            id: 'PCE inti naik 0,3% bulanan, sesuai perkiraan, tetapi laju tahunannya naik dari 3,0% ke 3,1%. Emas bereaksi turun: Kitco mencatat spot melemah $42 atau 1,03% ke sekitar $4.024,60 di akhir sesi AS, dan perak jatuh 3,10% ke sekitar $52,18. Jumat pagi, Trading Economics menunjukkan emas sekitar $3.998, turun lagi 0,59%.',
            en: 'Core PCE rose 0.3% on the month, as expected, but its annual pace rose from 3.0% to 3.1%. Gold reacted lower: Kitco had spot down $42, or 1.03%, to about $4,024.60 late in the US session, and silver fell 3.10% to about $52.18. On Friday morning, Trading Economics shows gold near $3,998, down another 0.59%.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Data Kuat Menekan Emas', en: 'Why Strong Data Weighs on Gold' },
        paragraphs: [
          {
            id: 'Ekonomi yang tumbuh cepat dengan inflasi yang naik memberi Fed alasan untuk menaikkan suku bunga, bukan menurunkannya. Sehari setelah Fed menahan bunga di 3,75–4,00% dengan dua dissent yang meminta kenaikan, data ini memperkuat skenario itu. Trading Economics mencatat pasar memberi peluang sekitar 75% kenaikan pada Desember menurut CME FedWatch.',
            en: 'An economy growing fast with rising inflation gives the Fed a reason to raise rates, not cut them. A day after the Fed held at 3.75–4.00% with two dissents calling for a hike, this data strengthens that scenario. Trading Economics notes markets price about 75% odds of a December hike, according to CME FedWatch.',
          },
          {
            id: 'Yield Treasury 10 tahun bertahan dekat 5,0% dan indeks dolar sekitar 101,73. Minyak tetap mahal, Brent sekitar $114,88 dan WTI sekitar $102, karena perundingan AS–Iran belum menemukan titik temu. Di Eropa, ECB menahan suku bunga di 2,50% dan membuka kemungkinan pengetatan bila tekanan inflasi berlanjut. Bagi emas yang tidak memberi bunga, kombinasi ini berat.',
            en: 'The 10-year Treasury yield holds near 5.0% and the dollar index is about 101.73. Oil stays expensive, with Brent near $114.88 and WTI near $102, as US–Iran talks have yet to find common ground. In Europe, the ECB held its rate at 2.50% and left the door open to tightening if inflation pressure persists. For gold, which pays no interest, this mix is heavy.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Penting', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 4,3% dalam sebulan dan sekitar 28,7% di bawah rekor $5.608,35 pada Januari 2026. Kitco menempatkan resistance di $4.084 lalu $4.146, dengan support di $4.024 lalu $3.986. Analis yang dikutip Vibiznews melihat support spot di zona $4.000–3.975 dan resistance di $4.045–4.070.',
            en: 'Trading Economics shows gold down about 4.3% on the month and about 28.7% below its $5,608.35 record from January 2026. Kitco puts resistance at $4,084, then $4,146, with support at $4,024, then $3,986. Analysts quoted by Vibiznews see spot support in the $4,000–3,975 zone and resistance at $4,045–4,070.',
          },
          {
            id: 'Bertahan di bawah $4.000 menjadi sinyal bahwa penjual masih memegang kendali, dengan ujian berikutnya di $3.986–3.975. Kembali di atas $4.045–4.070 dibutuhkan untuk meredakan tekanan. Agenda terdekat adalah keputusan Bank of Japan pada Jumat ini, lalu rapat Fed 8–9 Desember yang kini menjadi fokus utama pasar.',
            en: 'Holding below $4,000 would signal that sellers remain in control, with the next test at $3,986–3,975. A move back above $4,045–4,070 is needed to ease the pressure. The nearest event is the Bank of Japan decision this Friday, followed by the Fed’s December 8–9 meeting, now the market’s main focus.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Galeri24 dan UBS Diam', en: 'Antam Down, Galeri24 and UBS Unchanged' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp13.000 ke Rp2.546.000, penurunan hari kedua berturut-turut. Buyback juga turun Rp13.000 ke Rp2.341.000 per gram, sehingga spread tetap Rp205.000 atau sekitar 8,1%. Artinya, pembeli hari ini perlu kenaikan harga sekitar 8% sebelum impas jika menjual kembali ke Antam.',
            en: 'Antam’s 1-gram price fell Rp13,000 to Rp2,546,000, its second straight decline. Buyback also fell Rp13,000 to Rp2,341,000 per gram, so the spread stays at Rp205,000, or about 8.1%. That means a buyer today needs a price rise of about 8% to break even when selling back to Antam.',
          },
          {
            id: 'Galeri24 tidak berubah di Rp2.499.000 (buyback Rp2.355.000, spread sekitar 5,8%), begitu pula UBS di Rp2.524.000 (buyback Rp2.329.000, spread sekitar 7,7%). Karena Antam turun sendirian, selisihnya dengan Galeri24 menyempit dari Rp60.000 ke Rp47.000, dan dengan UBS dari Rp35.000 ke Rp22.000. Buyback Galeri24 kini Rp14.000 di atas Antam.',
            en: 'Galeri24 is unchanged at Rp2,499,000 (buyback Rp2,355,000, spread about 5.8%), as is UBS at Rp2,524,000 (buyback Rp2,329,000, spread about 7.7%). Because only Antam fell, its gap over Galeri24 narrowed from Rp60,000 to Rp47,000, and over UBS from Rp35,000 to Rp22,000. Galeri24’s buyback is now Rp14,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Saat Emas di Bawah $4.000', en: 'A Playbook With Gold Below $4,000' },
        paragraphs: [
          {
            id: 'Tekanan saat ini datang dari suku bunga dan yield, bukan dari hilangnya permintaan struktural. Selama pasar menimbang kenaikan Desember, emas cenderung sensitif terhadap setiap data inflasi dan tenaga kerja AS. Data yang mendingin bisa memicu pantulan ke $4.045–4.084, sedangkan data yang terus panas bisa menguji $3.986–3.975.',
            en: 'The current pressure comes from rates and yields, not from a loss of structural demand. While markets weigh a December hike, gold tends to be sensitive to every US inflation and jobs report. Cooling data could spark a bounce toward $4,045–4,084, while persistently hot data could test $3,986–3,975.',
          },
          {
            id: 'Bagi investor DCA, membeli dengan jumlah tetap secara berkala tetap lebih masuk akal daripada menebak dasar harga, dan membandingkan merek penting karena spread berbeda dari sekitar 5,8% hingga 8,1%. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For DCA investors, buying a fixed amount at regular intervals still makes more sense than guessing the bottom, and comparing brands matters because spreads range from about 5.8% to 8.1%. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'PDB 3,4% dan PCE 3,6% memberi Fed alasan untuk naik, dan emas pun tergelincir ke bawah $4.000.',
      en: 'GDP at 3.4% and PCE at 3.6% give the Fed a reason to hike, and gold slipped below $4,000.',
    },
    callout: 'rates',
    image: withBase('/article-gold-below-4000-hot-gdp-pce.png'),
    publishedAt: Date.parse('2026-10-30T03:05:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      {
        title: 'Kitco: Gold, silver fall as strong U.S. GDP, inflation support Fed tightening bets',
        url: 'https://www.kitco.com/news/article/2026-10-29/gold-silver-fall-strong-us-gdp-inflation-support-fed-tightening-bets-kitco',
      },
      {
        title: 'Kitco: Spot gold at $4,025/oz as U.S. GDP growth rises 3.4% in Q3, core PCE rises 2.5%',
        url: 'https://www.kitco.com/news/article/2026-10-29/spot-gold-4025oz-us-gdp-growth-rises-34-q3-core-pce-rises-25',
      },
      {
        title: 'Kitco: Gold falls toward $4,000 as core PCE rises, U.S. growth accelerates',
        url: 'https://www.kitco.com/news/article/2026-10-29/gold-falls-toward-4000-core-pce-rises-us-growth-accelerates-kitco-am-report',
      },
      {
        title: 'Trading Economics: Gold price',
        url: 'https://tradingeconomics.com/commodity/gold',
      },
      {
        title: 'Vibiznews: Harga Beli dan Buyback Emas Antam Hari ini Jumat 30 Oktober 2026, Kompak Turun Rp13.000',
        url: 'https://vibiznews.com/index.php/2026/10/30/harga-beli-dan-buyback-emas-antam-hari-ini-jumat-30-oktober-2026-kompak-turun-rp13-000/',
      },
      {
        title: 'Medcom.id: Tren Penurunan Berlanjut, Harga Emas Antam Hari Ini Parkir di Rp2.546.000/Gram',
        url: 'https://www.medcom.id/ekonomi/keuangan/9K5yoalK-tren-penurunan-berlanjut-harga-emas-antam-hari-ini-parkir-di-rp2-546-000-gram',
      },
      {
        title: 'Galeri 24: Harga emas hari ini',
        url: 'https://galeri24.co.id/harga-emas/',
      },
    ],
  },
  {
    slug: 'fed-holds-10-2-hawkish-dissents-gold-4050-antam-down-11000',
    category: 'macro',
    title: {
      id: 'Fed Tahan Bunga dengan Dua Dissent, Emas di $4.050 dan Antam Turun Rp11.000',
      en: 'Fed Holds With Two Hawkish Dissents, Gold Near $4,050 and Antam Down Rp11,000',
    },
    excerpt: {
      id: 'Fed menahan suku bunga di 3,75–4,00%, tetapi dua pejabat memilih kenaikan dan Warsh tidak menutup pintu Desember. Emas sempat turun ke $4.035 lalu stabil dekat $4.050. Harga Antam 1 gram turun Rp11.000 ke Rp2.559.000, sementara Galeri24 dan UBS justru naik.',
      en: 'The Fed held at 3.75–4.00%, but two officials voted for a hike and Warsh left the December door open. Gold dipped to $4,035, then steadied near $4,050. Antam’s 1-gram price fell Rp11,000 to Rp2,559,000, while Galeri24 and UBS rose.',
    },
    sections: [
      {
        heading: { id: 'Fed Menahan, Dua Pejabat Minta Naik', en: 'The Fed Holds, Two Officials Want a Hike' },
        paragraphs: [
          {
            id: 'Fed menahan suku bunga di 3,75–4,00% dengan voting 10-2, sesuai perkiraan pasar. Yang menarik perhatian adalah dua dissent: Gubernur Lisa Cook dan Presiden Fed Cleveland Beth Hammack sama-sama memilih kenaikan 25 bp. Pernyataan Fed menyebut inflasi masih tinggi dan aktivitas ekonomi tumbuh kuat, tanpa panduan soal langkah berikutnya.',
            en: 'The Fed held rates at 3.75–4.00% in a 10-2 vote, as markets expected. What caught attention were the two dissents: Governor Lisa Cook and Cleveland Fed President Beth Hammack both voted for a 25 bp hike. The Fed’s statement said inflation remains elevated and activity is expanding at a strong pace, with no guidance on its next move.',
          },
          {
            id: 'Emas bereaksi turun. Kitco mencatat spot sempat melemah 0,60% ke $4.035,48 setelah pengumuman, lalu stabil sekitar $4.056,80 di akhir sesi AS, hanya turun $2,50. Kamis pagi, Trading Economics menunjukkan emas sekitar $4.048, turun sekitar 0,5%. Perak lebih lemah, turun 1,07% ke sekitar $53,72.',
            en: 'Gold reacted lower. Kitco had spot slipping 0.60% to $4,035.48 after the announcement, then steadying near $4,056.80 late in the US session, down just $2.50. On Thursday morning, Trading Economics shows gold near $4,048, down about 0.5%. Silver was weaker, down 1.07% to about $53.72.',
          },
        ],
      },
      {
        heading: { id: 'Warsh Tidak Mau Mengunci Desember', en: 'Warsh Won’t Lock In December' },
        paragraphs: [
          {
            id: 'Dalam konferensi pers, Ketua Fed Kevin Warsh menolak memberi forward guidance di luar kondisi krisis, tetapi menegaskan Fed siap bertindak bila diperlukan. Pasar membaca ini sebagai pintu yang tetap terbuka: futures memberi peluang sekitar 83% kenaikan 25 bp pada rapat 8–9 Desember. Warsh juga mengubah kalender Fed menjadi tujuh keputusan suku bunga pada 2027 dan enam pada 2028.',
            en: 'At his press conference, Fed Chair Kevin Warsh declined to give forward guidance outside a crisis, but stressed that the Fed is ready to act if needed. Markets read this as a door left open: futures give about 83% odds of a 25 bp hike at the December 8–9 meeting. Warsh also changed the Fed calendar to seven rate decisions in 2027 and six in 2028.',
          },
          {
            id: 'Latar belakangnya tetap berat bagi emas. Yield Treasury 10 tahun dekat 5,0% dan 2 tahun di atas 4,76%, indeks dolar sekitar 102,13, sementara Brent sekitar $115 dan WTI sekitar $102 menjaga kekhawatiran inflasi. Bagi emas yang tidak memberi bunga, yield setinggi ini menaikkan biaya peluang memegangnya.',
            en: 'The backdrop remains heavy for gold. The 10-year Treasury yield is near 5.0% and the 2-year above 4.76%, the dollar index is about 102.13, while Brent near $115 and WTI near $102 keep inflation worries alive. For gold, which pays no interest, yields this high raise the opportunity cost of holding it.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Penting', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Emas turun 2,65% dalam sebulan dan sekitar 27,8% di bawah rekor $5.608,35 pada Januari 2026. Kitco mencatat resistance di $4.059, zona $4.079–4.103 dan rata-rata 20 hari dekat $4.124. Support ada di $4.039, $4.015, $3.975 dan area $3.942–3.936; tembus di bawah $4.015 menjadi pemicu utama bagi penjual.',
            en: 'Gold is down 2.65% on the month and about 27.8% below its $5,608.35 record from January 2026. Kitco puts resistance at $4,059, the $4,079–4,103 zone and the 20-day average near $4,124. Support is at $4,039, $4,015, $3,975 and the $3,942–3,936 area; a break below $4,015 is the sellers’ main trigger.',
          },
          {
            id: 'Ujian berikutnya datang malam ini pukul 19.30 WIB: PDB kuartal III, PCE September dan klaim pengangguran AS. Data yang panas akan memperkuat taruhan kenaikan Desember. Sucden Financial melihat emas bisa turun ke sekitar $3.900 sebelum rapat Desember, lalu pulih ke $4.200–4.300 pada pertengahan Januari.',
            en: 'The next test comes tonight at 19:30 WIB: US Q3 GDP, September PCE and jobless claims. Hot data would strengthen bets on a December hike. Sucden Financial sees gold possibly falling to about $3,900 before the December meeting, then recovering to $4,200–4,300 by mid-January.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Galeri24 dan UBS Naik', en: 'Antam Down, Galeri24 and UBS Up' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp11.000 ke Rp2.559.000 setelah dua hari naik. Buyback juga turun Rp11.000 ke Rp2.354.000 per gram, sehingga spread tetap Rp205.000 atau sekitar 8,0%. Pembeli hari ini masih perlu kenaikan harga sekitar 8% sebelum impas jika menjual kembali ke Antam.',
            en: 'Antam’s 1-gram price fell Rp11,000 to Rp2,559,000 after two days of gains. Buyback also fell Rp11,000 to Rp2,354,000 per gram, so the spread stays at Rp205,000, or about 8.0%. A buyer today still needs a price rise of about 8% to break even when selling back to Antam.',
          },
          {
            id: 'Galeri24 justru naik Rp21.000 ke Rp2.499.000 (buyback Rp2.355.000, spread sekitar 5,8%), dan UBS naik Rp23.000 ke Rp2.524.000 (buyback Rp2.329.000, spread sekitar 7,7%). Selisih Antam dengan Galeri24 menyempit dari Rp92.000 ke Rp60.000, dan dengan UBS dari Rp69.000 ke Rp35.000. Buyback Galeri24 kini bahkan Rp1.000 di atas Antam.',
            en: 'Galeri24 instead rose Rp21,000 to Rp2,499,000 (buyback Rp2,355,000, spread about 5.8%), and UBS rose Rp23,000 to Rp2,524,000 (buyback Rp2,329,000, spread about 7.7%). Antam’s gap over Galeri24 narrowed from Rp92,000 to Rp60,000, and over UBS from Rp69,000 to Rp35,000. Galeri24’s buyback is now even Rp1,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Setelah Fed', en: 'A Playbook After the Fed' },
        paragraphs: [
          {
            id: 'Permintaan struktural masih menopang. Sucden mencatat bank sentral membeli sekitar 289 ton pada kuartal II, PBoC menambah 23 ton pada September (103 ton sepanjang 2026, 23 bulan berturut-turut), dan kepemilikan ETF emas mencetak rekor 101,55 juta ons pada pertengahan Oktober. Tekanan jangka pendek datang dari suku bunga, bukan dari hilangnya pembeli besar.',
            en: 'Structural demand is still supportive. Sucden notes central banks bought about 289 tonnes in Q2, the PBoC added 23 tonnes in September (103 tonnes in 2026, 23 months in a row), and gold ETF holdings hit a record 101.55 million oz in mid-October. The short-term pressure comes from rates, not from big buyers leaving.',
          },
          {
            id: 'Skenarionya jelas: data malam ini yang panas bisa menguji $4.015 dan $3.975, sedangkan data yang lebih dingin membuka ruang ke $4.079–4.103. Bagi investor DCA, membeli dengan jumlah tetap secara berkala tetap lebih masuk akal daripada menebak satu rilis data, dan membandingkan merek kini makin penting karena spread berbeda jauh. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'The scenarios are clear: hot data tonight could test $4,015 and $3,975, while cooler data opens room toward $4,079–4,103. For DCA investors, buying a fixed amount at regular intervals still makes more sense than guessing one data release, and comparing brands matters more now that spreads differ widely. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Fed menahan bunga, tetapi dua dissent dan peluang 83% kenaikan Desember membuat emas tetap tertahan di sekitar $4.050.',
      en: 'The Fed held, but two dissents and 83% odds of a December hike keep gold pinned near $4,050.',
    },
    callout: 'rates',
    image: withBase('/article-fed-holds-hawkish-dissents.png'),
    publishedAt: Date.parse('2026-10-29T02:55:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      {
        title: 'Kitco: Gold steadies, silver falls as Fed holds rates, two officials favor hike',
        url: 'https://www.kitco.com/news/article/2026-10-28/gold-steadies-silver-falls-fed-holds-rates-two-officials-favor-hike-kitco',
      },
      {
        title: 'Kitco: Gold price drops to $4,035/oz as Fed votes 10-2 in favor of rate hold',
        url: 'https://www.kitco.com/news/article/2026-10-28/gold-price-drops-4035oz-fed-votes-10-2-favor-rate-hold',
      },
      {
        title: 'Fat Tail: Warsh Press Conference: December, Dissents and the VIX',
        url: 'https://fattail.ai/warsh-press-conference-october-2026/',
      },
      {
        title: 'investingLive: Recap: Fed holds at 3.75%-4% in 10-2 vote as Cook dissents for a hike, December move in focus',
        url: 'https://investinglive.com/central-banks/recap-fed-holds-at-3-75-4-in-10-2-vote-as-cook-dissents-for-a-hike-december-move-in-focus/',
      },
      {
        title: 'Trading Economics: Gold price',
        url: 'https://tradingeconomics.com/commodity/gold',
      },
      {
        title: 'Kitco: Gold prices could fall to $3,900, silver to $50 as Fed tightening pressures precious metals',
        url: 'https://www.kitco.com/news/article/2026-10-28/gold-prices-could-fall-3900-silver-50-fed-tightening-pressures-precious',
      },
      {
        title: 'iNews: Harga Emas Antam Hari Ini Turun Rp11.000, per Gram Dijual Segini',
        url: 'https://www.inews.id/news/nasional/harga-emas-antam-hari-ini-turun-rp11000-per-gram-dijual-segini',
      },
      {
        title: 'Galeri 24: Harga emas hari ini',
        url: 'https://galeri24.co.id/harga-emas/',
      },
    ],
  },
  {
    slug: 'gold-swings-60-to-4050-before-fed-antam-up-20000',
    category: 'market',
    title: {
      id: 'Emas Berayun $60 ke $4.050 Jelang Fed, Antam Naik Rp20.000 ke Rp2.570.000',
      en: 'Gold Swings $60 to $4,050 Ahead of the Fed, Antam Up Rp20,000 to Rp2,570,000',
    },
    excerpt: {
      id: 'Emas sempat turun di bawah $4.000 lalu ditutup di $4.058 seiring reli Wall Street, meski data AS kuat. Fed diperkirakan menahan suku bunga dini hari nanti, tetapi peluang kenaikan sebelum akhir tahun sekitar 73%. Harga Antam 1 gram naik Rp20.000 ke Rp2.570.000, kenaikan kedua berturut-turut.',
      en: 'Gold dipped below $4,000, then closed at $4,058 as Wall Street rallied, despite strong US data. The Fed is expected to hold early Thursday WIB, but the odds of a hike by year-end are about 73%. Antam’s 1-gram price rose Rp20,000 to Rp2,570,000, its second straight rise.',
    },
    sections: [
      {
        heading: { id: 'Dari $3.994 ke $4.058 dalam Sehari', en: 'From $3,994 to $4,058 in One Day' },
        paragraphs: [
          {
            id: 'Selasa pagi waktu AS, Kitco mencatat spot emas turun 0,54% ke sekitar $3.994,60 karena ketidakpastian di Selat Hormuz menahan minyak di level tinggi: Brent sekitar $116,24 dan WTI sekitar $102,07. Perak juga turun 2,03% ke sekitar $52,75.',
            en: 'On Tuesday morning US time, Kitco had spot gold down 0.54% to about $3,994.60 as uncertainty around the Strait of Hormuz kept oil high: Brent near $116.24 and WTI near $102.07. Silver also fell 2.03% to about $52.75.',
          },
          {
            id: 'Sore harinya arah berbalik. Emas ditutup di $4.058,20, naik $42 (1,05%), seiring reli Wall Street: S&P 500 naik 0,60% dan Nasdaq 1,18%. Rabu pagi, Trading Economics menunjukkan emas sekitar $4.050, turun tipis 0,24% setelah dua sesi naik.',
            en: 'By the afternoon the direction reversed. Gold closed at $4,058.20, up $42 (1.05%), as Wall Street rallied: the S&P 500 rose 0.60% and the Nasdaq 1.18%. On Wednesday morning, Trading Economics shows gold near $4,050, down a slight 0.24% after two sessions of gains.',
          },
        ],
      },
      {
        heading: { id: 'Data Kuat, Tapi Emas Tetap Naik', en: 'Strong Data, Yet Gold Still Rose' },
        paragraphs: [
          {
            id: 'Data AS Selasa tidak ramah bagi emas. Pesanan barang tahan lama September naik 1,8%, dan keyakinan konsumen Oktober melonjak ke 91,7 dari 84,2. Data seperti ini biasanya memperkuat alasan Fed untuk tetap ketat, apalagi inflasi konsumen September masih 3,7% secara tahunan.',
            en: 'Tuesday’s US data was not friendly to gold. September durable goods orders rose 1.8%, and October consumer confidence jumped to 91.7 from 84.2. Data like this usually strengthens the case for the Fed to stay tight, especially with September consumer inflation still at 3.7% year on year.',
          },
          {
            id: 'Faktor penahannya juga masih ada: yield Treasury 10 tahun sekitar 4,99% dan indeks dolar sekitar 102,23. Fed funds futures memberi peluang sekitar 90,6% Fed menahan suku bunga di 3,75–4,00%, tetapi peluang kenaikan lagi sebelum akhir tahun sekitar 73%. Jadi kenaikan emas kemarin lebih karena selera risiko dan minyak yang turun dari puncak paginya, bukan karena prospek suku bunga membaik.',
            en: 'The headwinds are still there: the 10-year Treasury yield is about 4.99% and the dollar index about 102.23. Fed funds futures give about 90.6% odds that the Fed holds at 3.75–4.00%, but about 73% odds of another hike by year-end. So yesterday’s gain in gold came more from risk appetite and oil easing from its morning high than from a better rate outlook.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Penting', en: 'The Big Picture and Key Levels' },
        paragraphs: [
          {
            id: 'Meski naik dua hari, emas masih turun 3,14% dalam sebulan dan sekitar 27,8% di bawah rekor $5.608,35 pada Januari 2026. Kitco mencatat resistance di $4.079 dan $4.100, dengan target $4.160–4.180 jika tembus. Support ada di $4.039 dan $4.015, lalu $3.975 dan $3.959.',
            en: 'Despite two days of gains, gold is still down 3.14% on the month and about 27.8% below its $5,608.35 record from January 2026. Kitco puts resistance at $4,079 and $4,100, with targets of $4,160–4,180 on a break. Support is at $4,039 and $4,015, then $3,975 and $3,959.',
          },
          {
            id: 'Penentunya datang dalam 36 jam. Keputusan Fed keluar Kamis 01.00 WIB, disusul konferensi pers Ketua Fed Kevin Warsh pukul 01.30 WIB. Lalu Kamis 19.30 WIB ada PDB kuartal III, PCE September dan klaim pengangguran. Nada Warsh soal Desember kemungkinan lebih penting daripada keputusan itu sendiri.',
            en: 'The deciding moments come within 36 hours. The Fed decision is out at 01:00 WIB Thursday, followed by Fed Chair Kevin Warsh’s press conference at 01:30 WIB. Then on Thursday at 19:30 WIB come Q3 GDP, September PCE and jobless claims. Warsh’s tone on December probably matters more than the decision itself.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Dua Hari, Galeri24 Makin Murah Relatif', en: 'Antam Up Two Days, Galeri24 Relatively Cheaper' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram naik Rp20.000 ke Rp2.570.000, kenaikan kedua berturut-turut setelah Rp10.000 kemarin. Buyback juga naik Rp20.000 ke Rp2.365.000 per gram, sehingga spread tetap Rp205.000 atau sekitar 8,0%. Artinya, pembeli hari ini perlu kenaikan harga sekitar 8% sebelum impas jika menjual kembali ke Antam.',
            en: 'Antam’s 1-gram price rose Rp20,000 to Rp2,570,000, its second straight rise after Rp10,000 yesterday. Buyback also rose Rp20,000 to Rp2,365,000 per gram, so the spread stays at Rp205,000, or about 8.0%. That means a buyer today needs a price rise of about 8% to break even when selling back to Antam.',
          },
          {
            id: 'Galeri24 naik Rp11.000 ke Rp2.478.000 (buyback Rp2.336.000, spread sekitar 5,7%), dan UBS naik Rp10.000 ke Rp2.501.000 (buyback Rp2.311.000, spread sekitar 7,6%). Karena Antam naik lebih banyak, selisihnya dengan Galeri24 melebar dari Rp83.000 ke Rp92.000, dan dengan UBS menjadi Rp69.000.',
            en: 'Galeri24 rose Rp11,000 to Rp2,478,000 (buyback Rp2,336,000, spread about 5.7%), and UBS rose Rp10,000 to Rp2,501,000 (buyback Rp2,311,000, spread about 7.6%). Because Antam rose more, its gap over Galeri24 widened from Rp83,000 to Rp92,000, and over UBS it is now Rp69,000.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Menjelang Fed', en: 'A Playbook Ahead of the Fed' },
        paragraphs: [
          {
            id: 'Ayunan $60 dalam sehari menunjukkan pasar sangat sensitif menjelang Fed. Jika Warsh terdengar ketat soal Desember, support $4.015 dan $3.975 bisa diuji lagi. Jika nadanya lebih lunak, area $4.079–4.100 menjadi ujian berikutnya. Menebak arah sebelum keputusan berarti bertaruh pada satu konferensi pers.',
            en: 'A $60 swing in one day shows how sensitive the market is ahead of the Fed. If Warsh sounds hawkish on December, support at $4,015 and $3,975 could be tested again. If his tone is softer, the $4,079–4,100 area becomes the next test. Guessing the direction before the decision means betting on one press conference.',
          },
          {
            id: 'Bagi investor DCA, rutinitas tetap lebih penting daripada momen: membeli dengan jumlah tetap secara berkala meratakan harga di tengah ayunan seperti ini. Perhatikan juga spread: dengan selisih Rp92.000 ke Galeri24, membandingkan merek sebelum membeli bisa berarti lebih dari pilihan waktu. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For DCA investors, routine still matters more than timing: buying a fixed amount at regular intervals averages out the price through swings like this. Watch the spread too: with a Rp92,000 gap to Galeri24, comparing brands before buying can matter more than timing. This article is educational analysis, not personal financial advice; match any decision to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas naik meski data AS kuat. Yang menentukan berikutnya adalah nada Kevin Warsh soal Desember, bukan keputusan Fed dini hari nanti.',
      en: 'Gold rose despite strong US data. What decides the next move is Kevin Warsh’s tone on December, not the Fed decision itself.',
    },
    callout: 'rates',
    image: withBase('/article-gold-swings-60-before-fed.png'),
    publishedAt: Date.parse('2026-10-28T03:05:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      {
        title: 'Kitco: Gold climbs above $4,050 as Wall Street rallies ahead of Fed decision',
        url: 'https://www.kitco.com/news/article/2026-10-27/gold-climbs-above-4050-wall-street-rallies-ahead-fed-decision-kitco-pm',
      },
      {
        title: 'Kitco: Precious metals weaken as Hormuz uncertainty keeps oil elevated ahead of Fed decision',
        url: 'https://www.kitco.com/news/article/2026-10-27/precious-metals-weaken-hormuz-uncertainty-keeps-oil-elevated-ahead-fed',
      },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      {
        title: 'iNews: Harga Emas Antam Naik 2 Hari Berturut-turut, Buyback Ikut Melejit',
        url: 'https://www.inews.id/news/nasional/harga-emas-antam-naik-2-hari-berturut-turut-buyback-ikut-melejit',
      },
      {
        title: 'Kontan: Harga Emas Antam Hari Ini (28/10) Naik, Selisih Harga dan Buyback Tetap Rp 205.000',
        url: 'https://momsmoney.kontan.co.id/news/harga-emas-antam-hari-ini-2810-naik-selisih-harga-dan-buyback-tetap-rp-205000',
      },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-reclaims-4000-before-fed-antam-up-10000',
    category: 'market',
    title: {
      id: 'Emas Rebut Lagi $4.000 Jelang Fed, Antam Naik Rp10.000 ke Rp2.550.000',
      en: 'Gold Reclaims $4,000 Ahead of the Fed, Antam Up Rp10,000 to Rp2,550,000',
    },
    excerpt: {
      id: 'Emas kembali di atas $4.000 setelah menyentuh $3.975 Jumat lalu, dibantu minyak yang turun. Pasar memperkirakan Fed menahan suku bunga Rabu, tetapi peluang kenaikan Desember sekitar 82%. Harga Antam 1 gram naik Rp10.000 ke Rp2.550.000, kenaikan pertama setelah sepekan melemah.',
      en: 'Gold is back above $4,000 after touching $3,975 last Friday, helped by lower oil. Markets expect the Fed to hold on Wednesday, but put the odds of a December hike at about 82%. Antam’s 1-gram price rose Rp10,000 to Rp2,550,000, its first rise after a week of declines.',
    },
    sections: [
      {
        heading: { id: 'Pemulihan Kecil di Atas $4.000', en: 'A Small Recovery Above $4,000' },
        paragraphs: [
          {
            id: 'Jumat lalu emas turun ke $3.975, level terendah sejak 20 Juli. Senin, Kitco mencatat spot naik 0,50% ke sekitar $4.014,49, dan emas ditutup kembali di atas $4.000 di sesi AS. Pemicunya bukan data baru, melainkan minyak yang mereda karena diplomasi di Selat Hormuz.',
            en: 'Last Friday gold fell to $3,975, its lowest since July 20. On Monday, Kitco had spot up 0.50% to about $4,014.49, and gold closed back above $4,000 in the US session. The trigger was not new data but cooler oil prices on diplomacy around the Strait of Hormuz.',
          },
          {
            id: 'Selasa pagi, Trading Economics menunjukkan emas sekitar $4.010, turun tipis 0,16%. Jadi pemulihan ini masih kecil: dalam sebulan emas tetap turun 2,54%. Pasar menunggu Fed sebelum mengambil posisi besar.',
            en: 'On Tuesday morning, Trading Economics shows gold at about $4,010, down a slight 0.16%. So the recovery is still small: gold remains down 2.54% on the month. The market is waiting for the Fed before taking big positions.',
          },
        ],
      },
      {
        heading: { id: 'Minyak Turun, tetapi Ancaman Kenaikan Bunga Tetap', en: 'Oil Eases, but the Rate-Hike Threat Remains' },
        paragraphs: [
          {
            id: 'Brent ditutup turun 0,8% di $115,81 dan WTI sekitar $102. Minyak yang lebih murah mengurangi kekhawatiran inflasi, dan yield Treasury 10 tahun bertahan di bawah 4,98%, turun dari puncak 5,31%. Bagi emas yang tidak memberi bunga, yield yang turun sedikit mengurangi tekanan.',
            en: 'Brent settled down 0.8% at $115.81 and WTI was near $102. Cheaper oil eases inflation worries, and the 10-year Treasury yield is holding below 4.98%, down from a 5.31% peak. For gold, which pays no interest, slightly lower yields ease the pressure.',
          },
          {
            id: 'Namun arah kebijakan belum berubah. Pasar memperkirakan Fed menahan suku bunga di 3,75–4,00% pekan ini (peluang sekitar 90%), tetapi CME FedWatch menempatkan peluang kenaikan Desember sekitar 82%. Nowcast Cleveland Fed menunjukkan PCE inti 3,1% dan PCE umum 3,6% secara tahunan, masih jauh di atas target 2%.',
            en: 'But the policy path has not changed. Markets expect the Fed to hold at 3.75–4.00% this week (about 90% odds), but CME FedWatch puts the odds of a December hike at about 82%. The Cleveland Fed nowcast shows core PCE at 3.1% and headline PCE at 3.6% year on year, still far above the 2% target.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level yang Dipantau', en: 'The Big Picture and Levels to Watch' },
        paragraphs: [
          {
            id: 'Di sekitar $4.010, emas masih sekitar 28,5% di bawah rekor $5.608,35 pada Januari 2026. Resistance terdekat di $4.032, lalu $4.075; tembus ke atas membuka target $4.160–4.180. Support di $3.963 dan $3.946, dengan target turun $3.890 lalu $3.800.',
            en: 'At about $4,010, gold is still about 28.5% below its $5,608.35 record from January 2026. The nearest resistance is $4,032, then $4,075; a break higher opens targets of $4,160–4,180. Support is at $3,963 and $3,946, with downside targets of $3,890, then $3,800.',
          },
          {
            id: 'Agendanya padat: durable goods September malam ini pukul 19.30 WIB dan keyakinan konsumen Oktober pukul 21.00 WIB. Keputusan Fed keluar Kamis pukul 01.00 WIB, disusul konferensi pers Ketua Fed Kevin Warsh. Kamis pukul 19.30 WIB ada PDB kuartal III dan PCE September. Nada Warsh soal Desember kemungkinan lebih penting daripada keputusan menahan itu sendiri.',
            en: 'The agenda is busy: September durable goods tonight at 19:30 WIB and October consumer confidence at 21:00 WIB. The Fed decision is out at 01:00 WIB Thursday, followed by Fed Chair Kevin Warsh’s press conference. Q3 GDP and September PCE follow on Thursday at 19:30 WIB. Warsh’s tone on December likely matters more than the hold itself.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik, Galeri24 dan UBS Tetap', en: 'Antam Up, Galeri24 and UBS Steady' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram naik Rp10.000 ke Rp2.550.000, kenaikan pertama setelah sepekan melemah dari Rp2.574.000 pada 19 Oktober. Buyback juga naik Rp10.000 ke Rp2.345.000 per gram, sehingga spread tetap Rp205.000, sekitar 8,0%. Batangan 10 gram kini Rp25.050.000.',
            en: 'Antam’s 1-gram price rose Rp10,000 to Rp2,550,000, its first rise after a week of declines from Rp2,574,000 on October 19. Buyback also rose Rp10,000 to Rp2,345,000 per gram, so the spread stays at Rp205,000, about 8.0%. The 10-gram bar is now Rp25,050,000.',
          },
          {
            id: 'Galeri24 tidak berubah di Rp2.467.000 (buyback Rp2.326.000, spread sekitar 5,7%), dan UBS tetap Rp2.491.000 (buyback Rp2.301.000, spread sekitar 7,6%). Karena hanya Antam yang naik, selisihnya dengan Galeri24 melebar ke Rp83.000 per gram, dan dengan UBS ke Rp59.000.',
            en: 'Galeri24 is unchanged at Rp2,467,000 (buyback Rp2,326,000, spread about 5.7%), and UBS stays at Rp2,491,000 (buyback Rp2,301,000, spread about 7.6%). Since only Antam rose, its gap over Galeri24 widens to Rp83,000 per gram, and over UBS to Rp59,000.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Pekan Fed', en: 'Fed-Week Playbook' },
        paragraphs: [
          {
            id: 'Dua skenario utama: jika Warsh terdengar sabar dan PCE Kamis lebih dingin dari nowcast, emas punya ruang menguji $4.075 lalu $4.160. Jika Fed memberi sinyal kenaikan Desember dan PCE panas, support $3.946 dan $3.890 kembali jadi fokus. Dengan spread Antam sekitar 8%, pergerakan harian beberapa puluh dolar jarang cukup untuk menutup biaya jual-beli jangka pendek.',
            en: 'Two main scenarios: if Warsh sounds patient and Thursday’s PCE is cooler than the nowcast, gold has room to test $4,075, then $4,160. If the Fed signals a December hike and PCE runs hot, support at $3,946 and $3,890 is back in focus. With Antam’s spread at about 8%, daily moves of a few tens of dollars rarely cover the cost of a short-term round trip.',
          },
          {
            id: 'Bagi penabung rutin, pekan yang bergejolak seperti ini adalah alasan untuk menyebar pembelian (DCA) alih-alih menebak satu hari terbaik, dan membandingkan spread antarmerek sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal; sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For regular savers, a volatile week like this is a reason to spread purchases out (DCA) instead of guessing the single best day, and to compare spreads across brands before buying. This article is educational analysis, not personal financial advice; match your decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Fed hampir pasti menahan suku bunga; yang menggerakkan emas adalah nada Warsh soal Desember.',
      en: 'The Fed is all but certain to hold; what moves gold is Warsh’s tone on December.',
    },
    callout: 'rates',
    image: withBase('/article-gold-reclaims-4000-before-fed.png'),
    publishedAt: Date.parse('2026-10-27T02:50:00Z'),
    readMinutes: 5,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold holds above $4,000 as Hormuz diplomacy cools crude ahead of Fed decision', url: 'https://www.kitco.com/news/article/2026-10-26/gold-holds-above-4000-hormuz-diplomacy-cools-crude-ahead-fed-decision-kitco' },
      { title: 'Kitco: Gold rebounds above $4,000 as lower oil prices ease Fed tightening concerns', url: 'https://www.kitco.com/news/article/2026-10-26/gold-rebounds-above-4000-lower-oil-prices-ease-fed-tightening-concerns' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold Price Today: $4,010 Into Fed Week, Bull $4,075, Bear $3,890', url: 'https://financefeeds.com/gold-price-today-4010-monday-fed-week-28-october-pce-29-october-bull-4075-bear-3890' },
      { title: 'Suara.com: Tahan Beli Dulu, Harga Emas Antam Mulai Naik Jadi Rp2,55 Juta/Gram', url: 'https://www.suara.com/bisnis/2026/10/27/093606/tahan-beli-dulu-harga-emas-antam-mulai-naik-jadi-rp255-jutagram' },
      { title: 'Sumeks: Harga Emas Antam Naik Rp10.000 per Gram pada Selasa 27 Oktober 2026', url: 'https://sumeks.disway.id/headline/read/799731/harga-emas-antam-naik-rp10000-per-gram-pada-selasa-27-oktober-2026' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-near-4000-fed-week-opens-antam-flat',
    category: 'market',
    title: {
      id: 'Emas Bertahan di Dekat $4.000 Saat Pekan Fed Dibuka, Antam Tetap Rp2.540.000',
      en: 'Gold Holds Near $4,000 as Fed Week Opens, Antam Steady at Rp2,540,000',
    },
    excerpt: {
      id: 'Emas membuka Senin di sekitar $3.986–3.994, dekat level terendah lebih dari tiga bulan, sementara Brent turun ke $114,54. Pasar memperkirakan Fed menahan suku bunga Rabu, tetapi peluang kenaikan Desember sekitar 80%. Harga Antam 1 gram tidak berubah di Rp2.540.000, turun Rp34.000 dalam sepekan.',
      en: 'Gold opened Monday around $3,986–3,994, near its lowest in more than three months, while Brent slipped to $114.54. Markets expect the Fed to hold on Wednesday, but put the odds of a December hike at about 80%. Antam’s 1-gram price is unchanged at Rp2,540,000, down Rp34,000 on the week.',
    },
    sections: [
      {
        heading: { id: 'Senin Pagi: Tidak Ada Pemulihan', en: 'Monday Morning: No Rebound' },
        paragraphs: [
          {
            id: 'Pasar emas dibuka kembali tanpa perubahan arah. Reuters mencatat emas spot di $3.986,16 di awal sesi Asia, sedikit lebih rendah, dan Trading Economics menunjukkan sekitar $3.993,79. Emas masih di dekat level terendah lebih dari tiga bulan yang dicapai Jumat lalu.',
            en: 'The gold market reopened without a change in direction. Reuters had spot gold at $3,986.16 early in the Asian session, slightly lower, and Trading Economics shows about $3,993.79. Gold is still near the more-than-three-month low it hit last Friday.',
          },
          {
            id: 'CNBC Indonesia mencatat spot di $3.999,16 pada pagi hari, naik tipis 0,1%, jadi harga bergerak di kisaran sempit tepat di bawah $4.000. Dalam sebulan emas turun 2,95%. Pergerakan sempit seperti ini wajar menjelang pekan dengan keputusan bank sentral dan data inflasi besar.',
            en: 'CNBC Indonesia had spot at $3,999.16 in the morning, up a slight 0.1%, so the price is moving in a narrow range just below $4,000. Gold is down 2.95% on the month. A narrow range like this is normal ahead of a week with a central bank decision and major inflation data.',
          },
        ],
      },
      {
        heading: { id: 'Minyak Mereda, Suku Bunga Belum', en: 'Oil Eases, Rates Don’t' },
        paragraphs: [
          {
            id: 'Minyak, pendorong utama penurunan pekan lalu, sedikit mereda. Brent turun 1,87% ke $114,54 dan WTI turun 2,13% ke $101,07. Namun yield Treasury 10 tahun masih di 4,967% dan indeks dolar di 101,60, jadi biaya memegang emas yang tidak berbunga tetap tinggi.',
            en: 'Oil, the main driver of last week’s decline, eased a little. Brent fell 1.87% to $114.54 and WTI fell 2.13% to $101.07. But the 10-year Treasury yield is still at 4.967% and the dollar index at 101.60, so the cost of holding non-yielding gold remains high.',
          },
          {
            id: 'Pasar memperkirakan Fed menahan suku bunga di 3,75–4,00% pada Rabu dengan peluang sekitar 90%, tetapi peluang kenaikan pada Desember sekitar 80%. Pekan ini lima bank sentral besar memutuskan suku bunga. Fed, ECB, dan Bank of Japan diperkirakan menahan, sementara Bank of Canada dan RBNZ diperkirakan bisa menaikkan.',
            en: 'Markets expect the Fed to hold at 3.75–4.00% on Wednesday with about 90% odds, but put the odds of a December hike at about 80%. Five major central banks set rates this week. The Fed, the ECB and the Bank of Japan are expected to hold, while the Bank of Canada and the RBNZ are priced for a possible hike.',
          },
        ],
      },
      {
        heading: { id: 'Jadwal dan Level Kunci', en: 'Schedule and Key Levels' },
        paragraphs: [
          {
            id: 'Keputusan Fed diumumkan Rabu 28 Oktober pukul 14.00 waktu AS, atau Kamis 01.00 WIB. Kamis 29 Oktober pukul 08.30 waktu AS (19.30 WIB) menyusul PCE September dan PDB kuartal III. Harga Antam baru bisa mencerminkan kedua peristiwa itu pada pembaruan Kamis dan Jumat pagi.',
            en: 'The Fed decision is announced on Wednesday, October 28 at 2 pm US time, or 01:00 WIB on Thursday. September PCE and third-quarter GDP follow on Thursday, October 29 at 8:30 am US time (19:30 WIB). Antam’s price can only reflect the two events in its Thursday and Friday morning updates.',
          },
          {
            id: 'Level yang dipantau: resistance intraday $4.021–4.039, lalu $4.075; support $3.963 dan $3.946, dengan target turun $3.890. Dalam skenario lunak (PCE dingin, peluang Desember turun), $4.150 terbuka. Dalam skenario keras, $3.890 menjadi sasaran. Emas kini sekitar 28,8% di bawah rekor $5.608,35 dari Januari.',
            en: 'Levels watched: intraday resistance at $4,021–4,039, then $4,075; support at $3,963 and $3,946, with a downside target of $3,890. In a soft scenario (cool PCE, lower December odds), $4,150 opens up. In a hawkish one, $3,890 is the target. Gold is now about 28.8% below its $5,608.35 January record.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Merek Lain', en: 'Antam and Other Brands' },
        paragraphs: [
          {
            id: 'Logam Mulia membuka pekan tanpa perubahan: Antam 1 gram tetap Rp2.540.000 dan buyback Rp2.335.000, sama dengan Jumat. Spread Rp205.000, atau sekitar 8,1%. Dalam sepekan, harga 1 gram turun Rp34.000 dari Rp2.574.000 pada 19 Oktober.',
            en: 'Logam Mulia opened the week unchanged: Antam’s 1-gram bar stays at Rp2,540,000 with a Rp2,335,000 buyback, the same as Friday. The spread is Rp205,000, or about 8.1%. On the week, the 1-gram price is down Rp34,000 from Rp2,574,000 on October 19.',
          },
          {
            id: 'Galeri24 di Rp2.467.000 dengan buyback Rp2.326.000 (spread Rp141.000, sekitar 5,7%), dan UBS di Rp2.491.000 dengan buyback Rp2.301.000 (spread Rp190.000, sekitar 7,6%). Galeri24 Rp73.000 per gram lebih murah dari Antam, dan UBS Rp49.000 lebih murah. Ketiganya belum bergerak sejak akhir pekan.',
            en: 'Galeri24 is at Rp2,467,000 with a Rp2,326,000 buyback (a Rp141,000 spread, about 5.7%), and UBS at Rp2,491,000 with a Rp2,301,000 buyback (a Rp190,000 spread, about 7.6%). Galeri24 is Rp73,000 a gram cheaper than Antam, and UBS Rp49,000 cheaper. None of the three has moved since the weekend.',
          },
        ],
      },
      {
        heading: { id: 'Cara Menyikapi Pekan Ini', en: 'How to Approach This Week' },
        paragraphs: [
          {
            id: 'Harga Antam yang stagnan bukan berarti risikonya hilang. Emas global masih bisa bergerak tajam setelah keputusan Fed dan data PCE, dan perubahan itu akan masuk ke harga Antam sekaligus. Spread sekitar 8,1% juga berarti harga perlu naik cukup jauh sebelum posisi baru impas.',
            en: 'A flat Antam price does not mean the risk is gone. Global gold can still move sharply after the Fed decision and the PCE data, and that move will hit Antam’s price all at once. A spread of about 8.1% also means the price has to rise a fair way before a new position breaks even.',
          },
          {
            id: 'Bagi penabung rutin, membeli bertahap (DCA) mengurangi risiko masuk tepat sebelum hari yang bergejolak, dan membandingkan spread antarmerek bisa menghemat puluhan ribu rupiah per gram. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For regular savers, buying in steps (DCA) reduces the risk of entering just before a volatile day, and comparing spreads between brands can save tens of thousands of rupiah per gram. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Minyak sedikit mereda, tetapi yield dekat 5% dan peluang kenaikan Desember sekitar 80% tetap menahan emas di bawah $4.000.',
      en: 'Oil eased a little, but yields near 5% and roughly 80% odds of a December hike keep gold pinned below $4,000.',
    },
    callout: 'rates',
    image: withBase('/article-gold-near-4000-fed-week-opens.png'),
    publishedAt: Date.parse('2026-10-26T03:20:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Investing.com (Reuters): Currency markets subdued ahead of pivotal central bank week', url: 'https://www.investing.com/news/economy-news/currency-markets-subdued-ahead-of-pivotal-central-bank-week-4971353' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'FinanceFeeds: Gold Price Today: $3,996 Into the Fed, Bull $4,150, Bear $3,890', url: 'https://financefeeds.com/gold-price-today-3996-saturday-week-ahead-fed-28-october-silver-year-low-bull-4150-bear-3890/' },
      { title: 'CNBC Indonesia: Harga Emas Antam Logam Mulia Hari Ini Tak Bergerak', url: 'https://www.cnbcindonesia.com/research/20261026090029-128-779344/harga-emas-antam-logam-mulia-hari-ini-tak-bergerak-buback-berapa' },
      { title: 'ANTARA: Harga emas Antam Senin stabil Rp2,540 juta/gr', url: 'https://kalsel.antaranews.com/berita/541059/harga-emas-antam-senin-stabil-rp2540-juta-gr' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-below-4000-fed-pce-week-ahead',
    category: 'macro',
    title: {
      id: 'Emas di $3.994 Jelang Pekan Fed: Rabu Keputusan, Kamis PCE',
      en: 'Gold at $3,994 Into Fed Week: Decision Wednesday, PCE Thursday',
    },
    excerpt: {
      id: 'Emas menutup pekan di $3.993,96, hampir 4% lebih rendah dalam sepekan, dengan Brent di $116,72 dan yield 10 tahun di sekitar 5%. Pekan ini pasar menunggu keputusan Fed pada 28 Oktober dan data PCE pada 29 Oktober. Harga Antam tidak berubah pada Minggu, sementara Galeri24 dan UBS turun sekitar Rp10.000.',
      en: 'Gold ended the week at $3,993.96, almost 4% lower on the week, with Brent at $116.72 and the 10-year yield near 5%. This week the market waits for the Fed decision on October 28 and PCE data on October 29. Antam’s price did not change on Sunday, while Galeri24 and UBS fell about Rp10,000.',
    },
    sections: [
      {
        heading: { id: 'Titik Awal: Di Bawah $4.000', en: 'The Starting Point: Below $4,000' },
        paragraphs: [
          {
            id: 'Pasar emas tutup pada akhir pekan, jadi harga Jumat menjadi titik awal pekan depan. Trading Economics mencatat emas di $3.993,96, turun 0,77% pada hari itu, hampir 4% sepekan dan 6,57% sebulan. Itu level terendah sejak pertengahan Juli, dengan low intraday sekitar $3.975.',
            en: 'The gold market is closed for the weekend, so Friday’s price is the starting point for the week ahead. Trading Economics shows gold at $3,993.96, down 0.77% on the day, almost 4% on the week and 6.57% on the month. That is the lowest since mid-July, with an intraday low of about $3,975.',
          },
          {
            id: 'Perak lebih lemah lagi. Di sekitar $53,90, perak turun di bawah $54 untuk pertama kalinya pada 2026 dan berada sekitar 55% di bawah puncak Januari di dekat $121. Penurunan Kamis saja sekitar 2,8% untuk emas, atau sekitar $120.',
            en: 'Silver is weaker still. At about $53.90, it fell below $54 for the first time in 2026 and sits about 55% below its January peak near $121. Thursday’s drop alone was about 2.8% for gold, or roughly $120.',
          },
        ],
      },
      {
        heading: { id: 'Minyak, Yield dan Dolar Masih Menekan', en: 'Oil, Yields and the Dollar Still Weigh' },
        paragraphs: [
          {
            id: 'Brent ditutup di $116,72 pada Jumat, naik 3,14% dan penutupan tertinggi sejak 29 April. Minyak yang mahal membuat pasar khawatir inflasi AS bertahan tinggi, sehingga suku bunga juga tinggi lebih lama. Yield Treasury 10 tahun berada di sekitar 5,0% dan 2 tahun di sekitar 4,77%.',
            en: 'Brent settled at $116.72 on Friday, up 3.14% and its highest settlement since April 29. Expensive oil makes the market worry that US inflation stays high, and so do rates. The 10-year Treasury yield is near 5.0% and the 2-year near 4.77%.',
          },
          {
            id: 'Indeks dolar di sekitar 101,8. Bagi emas, yang tidak memberi bunga, yield 5% dan dolar kuat adalah kombinasi berat: memegang obligasi AS jadi lebih menarik, dan emas lebih mahal bagi pembeli di luar AS.',
            en: 'The dollar index is about 101.8. For gold, which pays no interest, a 5% yield and a strong dollar are a heavy mix: holding US bonds becomes more attractive, and gold costs more for buyers outside the US.',
          },
        ],
      },
      {
        heading: { id: 'Dua Hari yang Menentukan', en: 'Two Days That Decide It' },
        paragraphs: [
          {
            id: 'Rabu 28 Oktober pukul 14.00 waktu AS, Fed mengumumkan keputusan dengan kisaran saat ini 3,75–4,00%, diikuti konferensi pers Ketua Kevin Warsh. CME FedWatch memberi peluang tahan sekitar 90% dan kenaikan sekitar 10%. Yang lebih penting adalah Desember: Trading Economics mencatat peluang kenaikan hingga Desember sekitar 80%.',
            en: 'On Wednesday, October 28 at 2 pm US time, the Fed announces its decision with the range at 3.75–4.00%, followed by Chair Kevin Warsh’s press conference. CME FedWatch puts a hold at about 90% and a hike at about 10%. December matters more: Trading Economics puts the odds of a hike by December at about 80%.',
          },
          {
            id: 'Kamis 29 Oktober pukul 08.30 waktu AS, PCE September dan PDB kuartal III rilis bersamaan. Data PMI awal Oktober sudah kuat: manufaktur 56,0 (perkiraan 55,6) dan komposit 57,6. Jika PCE juga panas, pasar bisa makin yakin pada kenaikan Desember.',
            en: 'On Thursday, October 29 at 8:30 am US time, September PCE and third-quarter GDP come out together. The preliminary October PMIs were already firm: manufacturing at 56.0 (55.6 expected) and the composite at 57.6. If PCE is also hot, the market could grow more confident in a December hike.',
          },
        ],
      },
      {
        heading: { id: 'Level dan Skenario', en: 'Levels and Scenarios' },
        paragraphs: [
          {
            id: 'Kitco mencatat resistance di $4.075 serta support di $3.963 dan $3.946, dengan target turun $3.890. Skenario dasar adalah emas bergerak di kisaran $3.946–$4.075 menjelang data. Skenario lunak, yaitu PCE dingin dan peluang kenaikan Desember turun, membuka jalan ke $4.150. Skenario keras, yaitu Fed memberi sinyal kenaikan Desember, PCE panas dan minyak di atas $115, mengarah ke $3.890.',
            en: 'Kitco has resistance at $4,075 and support at $3,963 and $3,946, with a downside target of $3,890. The base case is gold churning in a $3,946–$4,075 range into the data. A soft scenario, with cool PCE and lower December hike odds, opens the way to $4,150. A hawkish one, with the Fed signaling a December hike, hot PCE and oil above $115, points to $3,890.',
          },
          {
            id: 'Gambaran besarnya: emas sekitar 28,8% di bawah rekor $5.608,35 dari Januari. Namun produsen masih untung besar. Newmont melaporkan biaya all-in sustaining $1.454/oz pada kuartal III, jauh di bawah harga saat ini.',
            en: 'The bigger picture: gold is about 28.8% below its $5,608.35 January record. Producers still earn a lot, though. Newmont reported all-in sustaining costs of $1,454/oz in the third quarter, far below the current price.',
          },
        ],
      },
      {
        heading: { id: 'Antam, Galeri24 dan UBS', en: 'Antam, Galeri24 and UBS' },
        paragraphs: [
          {
            id: 'Logam Mulia tidak memperbarui harga pada Minggu. Data terakhir Antam 1 gram Rp2.540.000 dengan buyback Rp2.335.000, sehingga spread Rp205.000 atau sekitar 8,1%. Pembaruan berikutnya dijadwalkan Senin 26 Oktober pukul 08.30 WIB, jadi itulah saat pertama penurunan emas global di bawah $4.000 bisa terlihat di harga Antam.',
            en: 'Logam Mulia did not update its prices on Sunday. Antam’s latest 1-gram price is Rp2,540,000 with a Rp2,335,000 buyback, a spread of Rp205,000, or about 8.1%. The next update is due Monday, October 26 at 08:30 WIB, the first chance for gold’s drop below $4,000 to show up in Antam’s price.',
          },
          {
            id: 'Galeri24 turun Rp11.000 ke Rp2.467.000 dengan buyback Rp2.326.000 (spread Rp141.000, sekitar 5,7%). UBS turun Rp10.000 ke Rp2.491.000 dengan buyback Rp2.301.000 (spread Rp190.000, sekitar 7,6%). Galeri24 kini Rp73.000 lebih murah dari Antam per gram, dan UBS Rp49.000 lebih murah.',
            en: 'Galeri24 fell Rp11,000 to Rp2,467,000 with a Rp2,326,000 buyback (a Rp141,000 spread, about 5.7%). UBS fell Rp10,000 to Rp2,491,000 with a Rp2,301,000 buyback (a Rp190,000 spread, about 7.6%). Galeri24 is now Rp73,000 a gram cheaper than Antam, and UBS Rp49,000 cheaper.',
          },
        ],
      },
      {
        heading: { id: 'Cara Menyikapi Pekan Ini', en: 'How to Approach This Week' },
        paragraphs: [
          {
            id: 'Permintaan struktural belum hilang: bank sentral membeli 289 ton emas pada kuartal II 2026, naik 62% secara tahunan, meski ETF Amerika Utara mencatat arus keluar 61 ton pada semester I. Pekan dengan dua data besar biasanya bergejolak, dan harga Antam baru bereaksi sehari setelahnya.',
            en: 'Structural demand has not gone away: central banks bought 289 tonnes of gold in the second quarter of 2026, up 62% year on year, even as North American ETFs saw 61 tonnes of outflows in the first half. A week with two major releases is usually volatile, and Antam’s price reacts only a day later.',
          },
          {
            id: 'Bagi penabung rutin, membeli bertahap (DCA) mengurangi risiko masuk di hari yang salah, dan selisih spread antarmerek layak dibandingkan sebelum membeli. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan keputusan dengan tujuan dan profil risiko Anda.',
            en: 'For regular savers, buying in steps (DCA) reduces the risk of entering on the wrong day, and the spread gap between brands is worth comparing before buying. This article is educational analysis, not personal financial advice. Match decisions to your own goals and risk profile.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pasar sudah memperkirakan Fed menahan suku bunga pada Rabu. Yang dinilai emas adalah sinyal untuk Desember dan angka PCE pada Kamis.',
      en: 'The market already expects the Fed to hold on Wednesday. What gold is pricing is the signal for December and Thursday’s PCE number.',
    },
    callout: 'rates',
    image: withBase('/article-gold-fed-pce-week-ahead.png'),
    publishedAt: Date.parse('2026-10-25T02:50:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'FinanceFeeds: Gold Price Today: $3,996 Into the Fed, Bull $4,150, Bear $3,890', url: 'https://financefeeds.com/gold-price-today-3996-saturday-week-ahead-fed-28-october-silver-year-low-bull-4150-bear-3890/' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Crux Investor: Central banks bought 289 tonnes of gold while Western ETFs sold 61 tonnes', url: 'https://www.cruxinvestor.com/posts/central-banks-bought-289-tonnes-of-gold-while-western-etfs-sold-61-tonnes-supporting-long-term-gold-demand' },
      { title: 'Surabaya Inside: Harga Emas Hari Ini, 25 Oktober 2026: Antam Bertahan di Rp 2,54 Juta per Gram', url: 'https://www.surabayainside.com/39096/harga-emas-hari-ini-25-oktober-2026-antam-bertahan-di-rp-254-juta-per-gram' },
      { title: 'Industry.co.id: Harga Emas Hari Ini 25 Oktober 2026: Antam, UBS, dan Galeri 24 Lengkap', url: 'https://www.industry.co.id/read/157924/harga-emas-hari-ini-25-oktober-2026-antam-ubs-dan-galeri-24-lengkap' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-breaks-4000-weekly-loss-brent-117',
    category: 'market',
    title: {
      id: 'Emas Jebol $4.000, Turun 3,87% Sepekan; Brent Tembus $117',
      en: 'Gold Breaks $4,000 and Loses 3.87% on the Week as Brent Tops $117',
    },
    excerpt: {
      id: 'Emas turun 0,70% ke sekitar $3.995,81 pada Jumat dan ditutup sepekan turun 3,87%, karena Brent naik di atas $117 dan ekspektasi inflasi AS naik. Harga resmi Antam belum diperbarui karena situs Logam Mulia sedang pemeliharaan, sementara Galeri24 dan UBS turun lebih dari Rp20.000.',
      en: 'Gold fell 0.70% to about $3,995.81 on Friday and finished the week down 3.87% as Brent rose above $117 and US inflation expectations climbed. Antam’s official price has not been updated because the Logam Mulia site is under maintenance, while Galeri24 and UBS fell more than Rp20,000.',
    },
    sections: [
      {
        heading: { id: 'Batas $4.000 Akhirnya Tembus', en: 'The $4,000 Line Finally Gives Way' },
        paragraphs: [
          {
            id: 'Sehari setelah anjlok 2,88%, emas melanjutkan penurunan pada Jumat. Kitco mencatat emas di sekitar $3.995,81, turun 0,70%, dan perak turun 1,26% ke sekitar $53,90. Trading Economics mencatat emas di $3.993,96, turun $30,86, di bawah $4.000 untuk pertama kalinya sejak pertengahan Juli.',
            en: 'A day after its 2.88% slump, gold kept falling on Friday. Kitco had gold near $3,995.81, down 0.70%, and silver down 1.26% at about $53.90. Trading Economics shows gold at $3,993.96, down $30.86, below $4,000 for the first time since mid-July.',
          },
          {
            id: 'Secara mingguan, kerugiannya besar. Tabel penutupan New York dari PMI mencatat emas di $4.000,14 pada Jumat, dari $4.161,10 sepekan sebelumnya: turun $160,96 atau 3,87%. Perak turun 5,42% ke $54,05 dan platinum turun 4,48% ke $1.557,25 dalam periode yang sama.',
            en: 'On the week, the loss was large. PMI’s New York closing table has gold at $4,000.14 on Friday, from $4,161.10 a week earlier: down $160.96, or 3.87%. Silver fell 5.42% to $54.05 and platinum 4.48% to $1,557.25 over the same period.',
          },
        ],
      },
      {
        heading: { id: 'Minyak dan Ekspektasi Inflasi', en: 'Oil and Inflation Expectations' },
        paragraphs: [
          {
            id: 'Minyak tetap menjadi pemicu utama. Kitco mencatat Brent naik di atas $117 per barel, tertinggi dalam lebih dari empat tahun, dan WTI di atas $103 karena ketegangan di Selat Hormuz. Minyak mahal menjaga kekhawatiran inflasi tetap hidup, sehingga pasar memperkirakan suku bunga tinggi lebih lama.',
            en: 'Oil remained the main trigger. Kitco reports Brent rose above $117 a barrel, its highest in more than four years, and WTI above $103 on Strait of Hormuz tension. Expensive oil keeps inflation worries alive, so markets expect rates to stay higher for longer.',
          },
          {
            id: 'Data AS menambah tekanan. PMI komposit awal Oktober turun ke 57,6 dari 58,4, tetapi manufaktur naik ke 56,0, di atas perkiraan 55,5. Ekspektasi inflasi setahun University of Michigan naik ke 4,7% dan jangka panjang ke 3,5%, keduanya tertinggi sejak Mei. Yield Treasury 10 tahun di sekitar 5,0%, dan CME FedWatch memberi peluang kenaikan Fed sekitar 80% untuk Desember.',
            en: 'US data added pressure. The preliminary October composite PMI fell to 57.6 from 58.4, but manufacturing rose to 56.0, above the 55.5 forecast. University of Michigan year-ahead inflation expectations rose to 4.7% and longer-term ones to 3.5%, both the highest since May. The 10-year Treasury yield is near 5.0%, and CME FedWatch puts the odds of a December Fed hike at about 80%.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Teknikal', en: 'The Big Picture and Technical Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun 6,57% sebulan. Di $3.995,81, emas berada sekitar 28,8% di bawah rekor Januari $5.608,35. Indeks dolar di sekitar 101,75, relatif stabil, sehingga tekanan pada emas lebih banyak datang dari ekspektasi suku bunga daripada dari dolar.',
            en: 'Trading Economics shows gold down 6.57% on the month. At $3,995.81, gold sits about 28.8% below its January record of $5,608.35. The dollar index is near 101.75 and fairly steady, so the pressure on gold comes more from rate expectations than from the dollar.',
          },
          {
            id: 'Level dari Kitco: resistance $4.075; support $3.963, lalu $3.946, dengan target turun lebih dalam $3.890. PMI melihat support pekan depan di $4.008 dan $3.942. Agenda: rapat Fed 27–28 Oktober dengan keputusan pada Rabu 28 Oktober, lalu data inflasi PCE September pada Kamis 29 Oktober.',
            en: 'Kitco’s levels: resistance at $4,075; support at $3,963, then $3,946, with a deeper downside target of $3,890. PMI sees next week’s support at $4,008 and $3,942. Agenda: the October 27–28 Fed meeting with the decision on Wednesday, October 28, then September PCE inflation data on Thursday, October 29.',
          },
        ],
      },
      {
        heading: { id: 'Antam Menunggu Update, Galeri24 dan UBS Turun', en: 'Antam Awaits an Update as Galeri24 and UBS Fall' },
        paragraphs: [
          {
            id: 'Harga resmi Antam terakhir Rp2.540.000 per gram dengan buyback Rp2.335.000, per 23 Oktober, sehingga spread Rp205.000 atau sekitar 8,1%. Investor.id melaporkan harga stabil pada Sabtu, tetapi Surabaya Inside mencatat situs Logam Mulia sedang pemeliharaan dan update resmi belum keluar. Karena itu panel Antam EmasKuy tetap memakai harga 23 Oktober.',
            en: 'Antam’s last official price is Rp2,540,000 per gram with a Rp2,335,000 buyback, as of October 23, a spread of Rp205,000 or about 8.1%. Investor.id reports the price unchanged on Saturday, but Surabaya Inside notes the Logam Mulia site is under maintenance and the official update is not out. EmasKuy’s Antam panel therefore keeps the October 23 prices.',
          },
          {
            id: 'Galeri24 turun Rp21.000 ke Rp2.478.000 dengan buyback Rp2.335.000: Rp62.000 lebih murah dari harga Antam terakhir, dengan spread Rp143.000 atau sekitar 5,8%. UBS turun Rp23.000 ke Rp2.501.000 dengan buyback Rp2.310.000: Rp39.000 lebih murah dari Antam, dengan spread Rp191.000 atau sekitar 7,6%. Buyback Galeri24 kini sama dengan buyback Antam terakhir.',
            en: 'Galeri24 fell Rp21,000 to Rp2,478,000 with a Rp2,335,000 buyback: Rp62,000 cheaper than Antam’s last price, with a Rp143,000 spread, about 5.8%. UBS fell Rp23,000 to Rp2,501,000 with a Rp2,310,000 buyback: Rp39,000 cheaper than Antam, with a Rp191,000 spread, about 7.6%. Galeri24’s buyback now equals Antam’s last buyback.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Pekan Fed dan PCE', en: 'Playbook: Fed Week and PCE' },
        paragraphs: [
          {
            id: 'Skenario dekat: kembali ke atas $4.008 dan $4.075 bisa meredakan tekanan; tembus di bawah $3.963 dan $3.946 membuka $3.890. Minyak tetap variabel kunci. Kitco mencatat inflasi yang lebih lunak bisa mengurangi ekspektasi kenaikan Desember, sementara minyak yang terus naik bisa memperkuatnya.',
            en: 'Near-term scenarios: regaining $4,008 and $4,075 could ease the pressure; a break below $3,963 and $3,946 opens $3,890. Oil remains the key variable. Kitco notes that softer inflation could reduce expectations of a December hike, while oil that keeps rising could strengthen them.',
          },
          {
            id: 'Bagi investor rupiah, harga Antam sudah turun Rp34.000 sejak 19 Oktober, dan spread sekitar 8,1% berarti harga perlu naik cukup jauh sebelum posisi baru impas. DCA dengan nominal tetap meratakan harga beli di kedua skenario. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam has fallen Rp34,000 since October 19, and a spread of about 8.1% means prices must rise a fair way before a new position breaks even. Fixed-amount DCA averages the purchase price in either scenario. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Selama minyak terus naik, pasar membaca setiap data sebagai alasan suku bunga tinggi lebih lama.',
      en: 'As long as oil keeps rising, the market reads every data point as a reason for higher rates for longer.',
    },
    callout: 'rates',
    image: withBase('/article-gold-breaks-4000-weekly-loss-brent-117.png'),
    publishedAt: Date.parse('2026-10-24T02:50:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold, silver extend weekly losses as Hormuz tensions push crude above $116 - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-23/gold-silver-extend-weekly-losses-hormuz-tensions-push-crude-above-116-kitco' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'PMI: The Precious Metals Week in Review – October 23rd, 2026', url: 'https://blog.pmi.ky/2026/10/23/the-precious-metals-week-in-review-october-23srd-2026/' },
      { title: 'Investor.id: Harga Emas Antam (ANTM) Hari Ini, Sabtu 24 Oktober 2026: Tak Goyah', url: 'https://investor.id/market/459272/harga-emas-antam-antm-hari-ini-sabtu-24-oktober-2026-tak-goyah' },
      { title: 'Surabaya Inside: Harga Emas Hari Ini, 24 Oktober 2026: Update Resmi Belum Keluar', url: 'https://www.surabayainside.com/38980/harga-emas-hari-ini-24-oktober-2026-update-resmi-belum-keluar-ini-harga-terakhir-antam-rp-2540000-per-gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-plunges-4021-lowest-since-august-hormuz',
    category: 'market',
    title: {
      id: 'Emas Anjlok 2,88% ke $4.021, Terendah Sejak Agustus; Antam Rp2.540.000',
      en: 'Gold Plunges 2.88% to $4,021, the Lowest Since August; Antam at Rp2,540,000',
    },
    excerpt: {
      id: 'Emas jatuh $119,10 ke sekitar $4.021,20 pada Kamis karena ketegangan di Selat Hormuz mendorong Brent di atas $113 dan saham AI dijual. Penurunan ini menghapus seluruh kenaikan sejak musim panas. Antam turun Rp10.000 ke Rp2.540.000, sementara buyback anjlok Rp30.000.',
      en: 'Gold fell $119.10 to about $4,021.20 on Thursday as Strait of Hormuz tension pushed Brent above $113 and AI stocks were sold. The drop erased all of the gains since the summer. Antam fell Rp10,000 to Rp2,540,000, while buyback dropped Rp30,000.',
    },
    sections: [
      {
        heading: { id: 'Penurunan Terdalam dalam Berbulan-bulan', en: 'The Deepest Drop in Months' },
        paragraphs: [
          {
            id: 'Emas mengalami hari yang berat pada Kamis. Kitco mencatat emas di sekitar $4.021,20 pada sore hari, turun $119,10 atau 2,88%, dan perak anjlok 5,90% ke sekitar $54,44. Vibiznews mencatat emas spot ditutup di $4.024,44, terendah sejak Agustus, dan futures Desember turun sekitar 2,16% ke $4.060.',
            en: 'Gold had a heavy day on Thursday. Kitco had gold near $4,021.20 in the afternoon, down $119.10 or 2.88%, and silver down 5.90% at about $54.44. Vibiznews says spot gold closed at $4,024.44, the lowest since August, and December futures fell about 2.16% to $4,060.',
          },
          {
            id: 'Harga menembus $4.100 dan support $4.073 yang bertahan sejak awal Oktober, menurut Vibiznews. Kitco mengutip analis Jesse Colombo yang menyebut pergerakan ini "sangat aneh": emas menghapus seluruh kenaikan sejak musim panas dan kini menguji area $4.000–$3.900, tempat harga memantul pada musim panas lalu.',
            en: 'Prices broke $4,100 and the $4,073 support that had held since early October, according to Vibiznews. Kitco quotes analyst Jesse Colombo calling the move "very bizarre": gold erased all of its gains since the summer and is now testing the $4,000–$3,900 area where it bounced last summer.',
          },
        ],
      },
      {
        heading: { id: 'Minyak, Saham AI, dan Yield yang Tak Menolong', en: 'Oil, AI Stocks, and Yields That Did Not Help' },
        paragraphs: [
          {
            id: 'Kitco mengaitkan penurunan dengan ketegangan baru di Selat Hormuz antara AS dan Iran, yang mendorong Brent di atas $113 per barel dan WTI mendekati $100. Minyak mahal menghidupkan lagi kekhawatiran inflasi: CPI September 3,7% dan PPI 6,3% secara tahunan. Pasar memperkirakan peluang kenaikan suku bunga Fed pada Desember sekitar 89–94%.',
            en: 'Kitco links the drop to renewed US–Iran tension in the Strait of Hormuz, which pushed Brent above $113 a barrel and WTI toward $100. Expensive oil revived inflation worries: September CPI was 3.7% and PPI 6.3% year on year. Markets put the odds of a December Fed rate hike at about 89–94%.',
          },
          {
            id: 'Saham teknologi juga dijual: Nasdaq turun 2,60% dan S&P 500 turun 1,21%, penurunan harian terbesar sejak Juli. Biasanya yield yang turun membantu emas, tetapi kali ini tidak. Kitco membaca ini sebagai tekanan likuidasi, ketika investor menjual logam mulia untuk menutup kerugian di tempat lain. Colombo juga menduga ada intervensi yen.',
            en: 'Tech stocks were sold too: the Nasdaq fell 2.60% and the S&P 500 1.21%, its largest daily drop since July. Falling yields usually help gold, but not this time. Kitco reads this as liquidation pressure, with investors selling precious metals to cover losses elsewhere. Colombo also suspects yen intervention.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Teknikal', en: 'The Big Picture and Technical Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 5,9% sebulan. Di $4.021,20, emas berada sekitar 28% di bawah rekor Januari $5.608,35. Data tenaga kerja tetap kuat: Kitco mencatat klaim pengangguran turun ke 194.000, di bawah perkiraan 200.000, yang ikut menjaga ekspektasi Fed tetap ketat.',
            en: 'Trading Economics shows gold down about 5.9% on the month. At $4,021.20, gold sits about 28% below its January record of $5,608.35. Labor data stay firm: Kitco reports jobless claims fell to 194,000, below the 200,000 forecast, which also keeps Fed expectations tight.',
          },
          {
            id: 'Level dari Kitco: resistance $4.068 dan $4.079, lalu $4.124,25 dan $4.142; support $4.038, lalu area $4.000. Vibiznews melihat support spot $3.983–$3.942 dan resistance $4.103–$4.182. Agenda: PMI awal Oktober dan sentimen konsumen final University of Michigan (Jumat), rapat Fed 27–28 Oktober, lalu PCE September pada 29 Oktober.',
            en: 'Kitco’s levels: resistance at $4,068 and $4,079, then $4,124.25 and $4,142; support at $4,038, then the $4,000 area. Vibiznews sees spot support at $3,983–$3,942 and resistance at $4,103–$4,182. Agenda: preliminary October PMIs and final University of Michigan consumer sentiment (Friday), the October 27–28 Fed meeting, then September PCE on October 29.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Buyback Anjlok Lebih Dalam', en: 'Antam Falls, Buyback Drops Further' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp10.000 ke Rp2.540.000, penurunan hari keempat, menurut detikFinance. Buyback turun lebih dalam, Rp30.000 ke Rp2.335.000 per gram, sehingga spread melebar dari Rp185.000 ke Rp205.000, sekitar 8,1%. Batangan 10 gram kini Rp24.895.000 dan 100 gram Rp248.212.000.',
            en: 'Antam’s 1-gram price fell Rp10,000 to Rp2,540,000, a fourth daily decline, according to detikFinance. Buyback fell further, by Rp30,000 to Rp2,335,000 per gram, widening the spread from Rp185,000 to Rp205,000, about 8.1%. The 10-gram bar now costs Rp24,895,000 and the 100-gram bar Rp248,212,000.',
          },
          {
            id: 'Galeri24 turun Rp5.000 ke Rp2.499.000 dengan buyback Rp2.354.000: Rp41.000 lebih murah dari Antam dengan spread Rp145.000, sekitar 5,8%. UBS turun Rp4.000 ke Rp2.524.000 dengan buyback Rp2.328.000: Rp16.000 lebih murah dari Antam dengan spread Rp196.000, sekitar 7,8%. Buyback Galeri24 kini Rp19.000 di atas Antam.',
            en: 'Galeri24 fell Rp5,000 to Rp2,499,000 with a Rp2,354,000 buyback: Rp41,000 cheaper than Antam with a Rp145,000 spread, about 5.8%. UBS fell Rp4,000 to Rp2,524,000 with a Rp2,328,000 buyback: Rp16,000 cheaper than Antam with a Rp196,000 spread, about 7.8%. Galeri24’s buyback is now Rp19,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: $4.000 Jadi Ujian', en: 'Playbook: $4,000 Is the Test' },
        paragraphs: [
          {
            id: 'Skenario dekat: bertahan di atas $4.038 dan $4.000 lalu kembali ke atas $4.079 bisa membuka $4.124,25; tembus di bawah $4.000 membuka $3.983–$3.942. Vibiznews mencatat rebound teknikal mungkin terjadi jika minyak terkoreksi, tetapi tekanan bisa berlanjut jika minyak naik dan yield tetap tinggi menjelang rapat Fed.',
            en: 'Near-term scenarios: holding above $4,038 and $4,000 and then regaining $4,079 could open $4,124.25; a break below $4,000 opens $3,983–$3,942. Vibiznews notes that a technical rebound is possible if oil corrects, but pressure could continue if oil rises and yields stay high ahead of the Fed meeting.',
          },
          {
            id: 'Bagi investor rupiah, Antam sudah turun Rp34.000 dalam empat hari, dari Rp2.574.000 pada 19 Oktober, dan buyback turun Rp54.000 dari Rp2.389.000. Spread yang melebar membuat harga jual kembali makin jauh dari harga beli. DCA dengan nominal tetap meratakan harga beli di kedua skenario. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam has fallen Rp34,000 in four days, from Rp2,574,000 on October 19, and buyback has fallen Rp54,000 from Rp2,389,000. The wider spread pushes the sell-back price further from the purchase price. Fixed-amount DCA averages the purchase price in either scenario. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Saat yield turun tetapi emas tetap anjlok, pasar sedang menjual apa saja untuk menutup kerugian di tempat lain.',
      en: 'When yields fall and gold still slumps, the market is selling whatever it can to cover losses elsewhere.',
    },
    callout: 'rates',
    image: withBase('/article-gold-plunges-4021-lowest-since-august-hormuz.png'),
    publishedAt: Date.parse('2026-10-23T03:10:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Precious metals tumble despite falling yields as Hormuz tensions intensify - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-22/precious-metals-tumble-despite-falling-yields-hormuz-tensions-intensify' },
      { title: 'Kitco: ‘Very bizarre action’ as gold retraces entire summer rally to test $4,000/oz', url: 'https://www.kitco.com/news/article/2026-10-22/very-bizarre-action-gold-retraces-entire-summer-rally-test-4000oz-ai' },
      { title: 'Kitco: Gold prices struggling as U.S. weekly jobless claims fall to three-month low', url: 'https://www.kitco.com/news/article/2026-10-22/gold-prices-struggling-us-weekly-jobless-claims-fall-three-month-low' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Vibiznews: Harga Beli Emas Antam Hari ini Jumat 23 Oktober 2026 Turun Rp10.000; Harga Buyback Merosot Rp30.000', url: 'https://vibiznews.com/index.php/2026/10/23/harga-beli-emas-antam-hari-ini-jumat-23-oktober-2026-turun-rp10-000-harga-buyback-merosot-rp30-000/' },
      { title: 'detikFinance: Harga Emas Antam Ambles Rp 10.000, Buyback Anjlok Rp 30.000!', url: 'https://finance.detik.com/berita-ekonomi-bisnis/d-8720100/harga-emas-antam-ambles-rp-10-000-buyback-anjlok-rp-30-000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebound-erased-4118-oil-december-hike',
    category: 'market',
    title: {
      id: 'Rebound Emas ke $4.141 Terhapus, Kembali ke $4.118; Antam Rp2.550.000',
      en: 'Gold’s Rebound to $4,141 Is Erased, Back to $4,118; Antam at Rp2,550,000',
    },
    excerpt: {
      id: 'Emas sempat naik 0,66% ke sekitar $4.141 pada Rabu setelah empat sesi turun, tetapi Kamis pagi turun 0,55% ke $4.118,53 karena minyak kembali naik. Peluang kenaikan Fed Desember tetap sekitar 89–94%. Antam turun Rp4.000 ke Rp2.550.000, penurunan hari ketiga.',
      en: 'Gold rose 0.66% to about $4,141 on Wednesday after four losing sessions, but on Thursday morning fell 0.55% to $4,118.53 as oil rose again. The odds of a December Fed hike remain about 89–94%. Antam fell Rp4,000 to Rp2,550,000, a third daily decline.',
    },
    sections: [
      {
        heading: { id: 'Rebound Rabu, Turun Lagi Kamis', en: 'A Wednesday Rebound, a Thursday Slide' },
        paragraphs: [
          {
            id: 'Emas memutus empat sesi penurunan pada Rabu. Vibiznews mencatat emas spot sempat jatuh ke $4.116, terendah sejak 15 Oktober, sebelum aksi beli saat harga turun mengangkatnya pada sesi AS. Kitco mencatat emas di sekitar $4.141,01 pada sore hari, naik 0,66%, dan perak di sekitar $57,976, naik 0,34%.',
            en: 'Gold broke a four-session losing streak on Wednesday. Vibiznews reports that spot gold dipped to $4,116, the lowest since October 15, before dip buying lifted it in the US session. Kitco had gold near $4,141.01 in the afternoon, up 0.66%, and silver near $57.976, up 0.34%.',
          },
          {
            id: 'Kenaikan itu tidak bertahan. Kamis pagi Trading Economics mencatat emas turun 0,55% ke $4.118,53 dan bergerak ke arah $4.100, menghapus kenaikan sesi sebelumnya. Penyebabnya ketegangan baru di Timur Tengah yang kembali mendorong harga minyak dan kekhawatiran inflasi.',
            en: 'The gain did not last. On Thursday morning Trading Economics had gold down 0.55% at $4,118.53 and heading toward $4,100, erasing the previous session’s gain. The cause was renewed Middle East tension, which again pushed up oil prices and inflation worries.',
          },
        ],
      },
      {
        heading: { id: 'Minyak dan Peluang Kenaikan Fed', en: 'Oil and the Odds of a Fed Hike' },
        paragraphs: [
          {
            id: 'Pada Rabu minyak sempat melunak: Kitco mencatat WTI Desember ditutup di $97,15, turun 0,7%, dan Brent di sekitar $108,82, meski stok minyak mentah AS turun 3,1 juta barel, jauh di atas perkiraan penurunan sekitar 300.000 barel. Kamis, Trading Economics mencatat minyak kembali naik.',
            en: 'Oil eased on Wednesday: Kitco had December WTI settling at $97.15, down 0.7%, and Brent near $108.82, even though US crude stocks fell 3.1 million barrels, far more than the expected draw of about 300,000 barrels. On Thursday, Trading Economics shows oil rising again.',
          },
          {
            id: 'Minyak mahal menjaga ekspektasi Fed tetap ketat. Vibiznews mencatat pasar memperkirakan peluang kenaikan suku bunga pada Desember sekitar 89–94%, dan sekitar 17% untuk rapat 27–28 Oktober. Pejabat Fed sedang dalam masa tenang sebelum rapat. Yield 10 tahun di sekitar 5,09% dan indeks dolar sekitar 101,64.',
            en: 'Expensive oil keeps Fed expectations tight. Vibiznews says markets put the odds of a December rate hike at about 89–94%, and about 17% for the October 27–28 meeting. Fed officials are in their pre-meeting blackout. The 10-year yield is near 5.09% and the dollar index near 101.64.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Teknikal', en: 'The Big Picture and Technical Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 4% sebulan. Di $4.118,53, emas berada sekitar 26,6% di bawah rekor Januari $5.608,35. Data AS tetap lemah: Kitco mencatat pending home sales September turun 7,3%, setelah housing starts turun 5,2% ke 1,221 juta, tetapi data lemah belum cukup mengimbangi tekanan minyak dan yield.',
            en: 'Trading Economics shows gold down about 4% on the month. At $4,118.53, gold sits about 26.6% below its January record of $5,608.35. US data remain weak: Kitco reports that September pending home sales fell 7.3%, after housing starts fell 5.2% to 1.221 million, but weak data have not been enough to offset the pressure from oil and yields.',
          },
          {
            id: 'Level dari Kitco: resistance $4.142,52 dan $4.162, lalu $4.180 dan $4.217; support $4.127,10 dan $4.098,63, lalu $4.066 dan $3.942. Agenda: klaim pengangguran mingguan (Kamis), PMI manufaktur dan jasa awal Oktober serta sentimen konsumen final University of Michigan (Jumat), lalu keputusan Fed pekan depan.',
            en: 'Kitco’s levels: resistance at $4,142.52 and $4,162, then $4,180 and $4,217; support at $4,127.10 and $4,098.63, then $4,066 and $3,942. Agenda: weekly jobless claims (Thursday), preliminary October manufacturing and services PMIs and final University of Michigan consumer sentiment (Friday), then the Fed decision next week.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Hari Ketiga', en: 'Antam Falls for a Third Day' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp4.000 ke Rp2.550.000 pada pembaruan pukul 08.50 WIB, penurunan hari ketiga, dengan buyback turun Rp4.000 ke Rp2.365.000 per gram. Spread-nya tetap Rp185.000, sekitar 7,3%. Batangan 10 gram kini Rp24.995.000 dan 100 gram Rp249.212.000.',
            en: 'Antam’s 1-gram price fell Rp4,000 to Rp2,550,000 in the 08:50 WIB update, a third daily decline, with buyback down Rp4,000 to Rp2,365,000 per gram. The spread stays at Rp185,000, about 7.3%. The 10-gram bar now costs Rp24,995,000 and the 100-gram bar Rp249,212,000.',
          },
          {
            id: 'Galeri24 turun Rp6.000 ke Rp2.504.000 dengan buyback turun Rp5.000 ke Rp2.358.000: Rp46.000 lebih murah dari Antam dengan spread Rp146.000, sekitar 5,8%. UBS turun Rp6.000 ke Rp2.528.000 dengan buyback Rp2.332.000: Rp22.000 lebih murah dari Antam dengan spread Rp196.000, sekitar 7,8%. Buyback Antam Rp7.000 di atas Galeri24.',
            en: 'Galeri24 fell Rp6,000 to Rp2,504,000, with buyback down Rp5,000 to Rp2,358,000: Rp46,000 cheaper than Antam with a Rp146,000 spread, about 5.8%. UBS fell Rp6,000 to Rp2,528,000 with a Rp2,332,000 buyback: Rp22,000 cheaper than Antam with a Rp196,000 spread, about 7.8%. Antam’s buyback is Rp7,000 above Galeri24’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: $4.098 Jadi Garis Penentu', en: 'Playbook: $4,098 Is the Deciding Line' },
        paragraphs: [
          {
            id: 'Skenario dekat: kembali di atas $4.142,52 dan $4.162 membuka jalan ke $4.180; turun di bawah $4.098,63 bisa membuka $4.066 lalu $3.942. Penggeraknya tetap minyak, yield dan dolar. Di sisi fisik, Vibiznews mencatat permintaan tetap kuat, termasuk penjualan perak dan platinum yang mencetak rekor dan permintaan yang kembali di Royal Mint.',
            en: 'Near-term scenarios: regaining $4,142.52 and $4,162 opens the way to $4,180; a break below $4,098.63 could open $4,066, then $3,942. Oil, yields and the dollar remain the drivers. On the physical side, Vibiznews notes that demand stays strong, including record silver and platinum sales and renewed demand at the Royal Mint.',
          },
          {
            id: 'Bagi investor rupiah, Antam sudah turun Rp24.000 dalam tiga hari, dari Rp2.574.000 pada 19 Oktober. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan perbedaan spread, dari sekitar 5,8% hingga 7,8%, layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam has fallen Rp24,000 in three days, from Rp2,574,000 on October 19. Fixed-amount DCA averages the purchase price in either scenario, and the different spreads, from about 5.8% to 7.8%, are worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Satu hari rebound tidak mengubah arah selama minyak mahal menjaga peluang kenaikan Fed Desember di atas 89%.',
      en: 'One day of rebound does not change the direction while expensive oil keeps the odds of a December Fed hike above 89%.',
    },
    callout: 'rates',
    image: withBase('/article-gold-rebound-erased-4118-oil-december-hike.png'),
    publishedAt: Date.parse('2026-10-22T02:52:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold gains as Treasury yields stabilize, Nasdaq surges despite Fed tightening concerns - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-21/gold-gains-treasury-yields-stabilize-nasdaq-surges-despite-fed-tightening' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Vibiznews: Harga Beli dan Buyback Emas Antam Hari ini Kamis 22 Oktober 2026, Kompak Turun Rp4.000', url: 'https://vibiznews.com/index.php/2026/10/22/harga-beli-dan-buyback-emas-antam-hari-ini-kamis-22-oktober-2026-kompak-turun-rp4-000/' },
      { title: 'Periskop: Harga Emas Antam Hari Ini Turun Rp4.000 Jadi Rp2,550 Juta per Gram', url: 'https://periskop.id/investasi/20261022/harga-emas-antam-turun-rp2-550-juta-per-gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-fourth-decline-4119-oil-111-cibc-cut',
    category: 'market',
    title: {
      id: 'Emas Turun Hari Keempat ke $4.119; Brent $111 dan CIBC Pangkas Proyeksi',
      en: 'Gold Falls a Fourth Day to $4,119; Brent at $111 and CIBC Cuts Its Forecast',
    },
    excerpt: {
      id: 'Emas turun 0,48% ke sekitar $4.120 pada Selasa meski data perumahan AS lemah, dan bertahan di sekitar $4.119 pada Rabu pagi, penurunan sesi keempat. Brent naik ke sekitar $111,30, tertinggi sejak Mei, dan CIBC memangkas proyeksi kuartal IV ke $4.500. Antam turun Rp10.000 ke Rp2.554.000.',
      en: 'Gold fell 0.48% to about $4,120 on Tuesday despite weak US housing data and held near $4,119 on Wednesday morning, a fourth losing session. Brent rose to about $111.30, its highest since May, and CIBC cut its Q4 forecast to $4,500. Antam fell Rp10,000 to Rp2,554,000.',
    },
    sections: [
      {
        heading: { id: 'Data Perumahan Lemah, Emas Tetap Turun', en: 'Weak Housing Data, Gold Still Falls' },
        paragraphs: [
          {
            id: 'Data perumahan AS pada Selasa jelas lemah. Kitco mencatat housing starts September turun 5,2% ke laju tahunan 1,221 juta, 7,4% di bawah setahun lalu, dan izin bangunan turun tipis ke 1,400 juta. Sehari sebelumnya indeks pasar perumahan NAHB jatuh ke 29, terendah sejak Juni 2012.',
            en: 'US housing data on Tuesday were clearly weak. Kitco reported that September housing starts fell 5.2% to a 1.221 million annual rate, 7.4% below a year earlier, and building permits slipped to 1.400 million. A day earlier the NAHB housing market index dropped to 29, the lowest since June 2012.',
          },
          {
            id: 'Data lemah biasanya membantu emas, tetapi kali ini tidak cukup. Emas spot turun 0,48% ke sekitar $4.120,10 menurut Kitco, dan Rabu pagi Trading Economics mencatat emas di sekitar $4.118,90, turun 0,14%, penurunan sesi keempat beruntun. Perak justru menguat: futures ditutup $58,14, naik 1,59%, dan rasio emas-perak turun hampir 2% ke 71,11.',
            en: 'Weak data usually help gold, but not enough this time. Spot gold fell 0.48% to about $4,120.10 according to Kitco, and on Wednesday morning Trading Economics had gold near $4,118.90, down 0.14%, a fourth straight losing session. Silver instead firmed: futures closed at $58.14, up 1.59%, and the gold-silver ratio fell nearly 2% to 71.11.',
          },
        ],
      },
      {
        heading: { id: 'Minyak $111 Menjaga Kekhawatiran Inflasi', en: 'Oil at $111 Keeps Inflation Worries Alive' },
        paragraphs: [
          {
            id: 'Penekannya ada di minyak. Kitco mencatat Brent di sekitar $111,30, tertinggi sejak Mei, dan WTI sekitar $100,64. Trading Economics menyebut minyak naik setelah seorang diplomat meredam laporan kesepakatan cepat untuk mengakhiri konflik AS-Iran, sementara serangan terhadap tanker di Selat Hormuz menambah kekhawatiran pasokan.',
            en: 'The pressure comes from oil. Kitco had Brent near $111.30, its highest since May, and WTI near $100.64. Trading Economics says oil rose after a diplomat played down reports of an imminent deal to end the US-Iran conflict, while attacks on tankers in the Strait of Hormuz add to supply worries.',
          },
          {
            id: 'Minyak mahal menjaga inflasi tetap panas: CPI September naik 3,7% setahun dan PPI 6,3%. Pasar memperkirakan Fed menahan suku bunga pada 27–28 Oktober dengan peluang sekitar 83%, tetapi peluang suku bunga lebih tinggi pada 9 Desember sekitar 93,6%. Yield 10 tahun di sekitar 5,13% dan indeks dolar sekitar 101,77.',
            en: 'Expensive oil keeps inflation hot: September CPI rose 3.7% y/y and PPI 6.3%. Markets expect the Fed to hold on October 27–28 with about 83% odds, but put the chance of higher rates by December 9 at about 93.6%. The 10-year yield is near 5.13% and the dollar index near 101.77.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Teknikal', en: 'The Big Picture and Technical Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 5,6% sebulan tetapi masih naik sekitar 0,45% setahun. Di sekitar $4.119, emas berada sekitar 26,6% di bawah rekor Januari $5.608,35. CIBC memangkas proyeksi rata-rata kuartal IV ke $4.500 dari $6.500 dan proyeksi 2027 ke $5.200, tetapi masih melihat pemulihan ke level itu tahun depan.',
            en: 'Trading Economics shows gold down about 5.6% on the month but still up about 0.45% on the year. Near $4,119, gold sits about 26.6% below its January record of $5,608.35. CIBC cut its Q4 average forecast to $4,500 from $6,500 and its 2027 forecast to $5,200, but still sees a recovery to that level next year.',
          },
          {
            id: 'Level dari Kitco: resistance $4.141,97 dan $4.145,47, lalu $4.199,08 dan $4.217,40; support $4.073,55 dan $4.066,54, lalu $3.942,10. Agenda: pending home sales, klaim pengangguran (Kamis), PMI manufaktur dan jasa awal Oktober serta sentimen konsumen final University of Michigan (Jumat).',
            en: 'Kitco’s levels: resistance at $4,141.97 and $4,145.47, then $4,199.08 and $4,217.40; support at $4,073.55 and $4,066.54, then $3,942.10. Agenda: pending home sales, jobless claims (Thursday), preliminary October manufacturing and services PMIs and final University of Michigan consumer sentiment (Friday).',
          },
        ],
      },
      {
        heading: { id: 'Antam, Galeri24 dan UBS Kompak Turun', en: 'Antam, Galeri24 and UBS All Fall' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp10.000 ke Rp2.554.000, penurunan hari kedua, dengan buyback turun Rp10.000 ke Rp2.369.000 per gram. Spread-nya tetap Rp185.000, sekitar 7,2%. Batangan 10 gram kini Rp25.035.000 dan 100 gram Rp249.612.000.',
            en: 'Antam’s 1-gram price fell Rp10,000 to Rp2,554,000, a second daily decline, with buyback down Rp10,000 to Rp2,369,000 per gram. The spread stays at Rp185,000, about 7.2%. The 10-gram bar now costs Rp25,035,000 and the 100-gram bar Rp249,612,000.',
          },
          {
            id: 'Galeri24 turun Rp16.000 ke Rp2.510.000 dengan buyback turun Rp17.000 ke Rp2.363.000: Rp44.000 lebih murah dari Antam dengan spread Rp147.000, sekitar 5,9%. UBS turun Rp17.000 ke Rp2.534.000 dengan buyback Rp2.338.000: Rp20.000 lebih murah dari Antam dengan spread Rp196.000, sekitar 7,7%. Buyback Antam kini kembali Rp6.000 di atas Galeri24.',
            en: 'Galeri24 fell Rp16,000 to Rp2,510,000, with buyback down Rp17,000 to Rp2,363,000: Rp44,000 cheaper than Antam with a Rp147,000 spread, about 5.9%. UBS fell Rp17,000 to Rp2,534,000 with a Rp2,338,000 buyback: Rp20,000 cheaper than Antam with a Rp196,000 spread, about 7.7%. Antam’s buyback is back Rp6,000 above Galeri24’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: $4.073 Jadi Garis Berikutnya', en: 'Playbook: $4,073 Is the Next Line' },
        paragraphs: [
          {
            id: 'Skenario dekat: kembali di atas $4.141,97 dan $4.145,47 membuka jalan ke $4.199,08; gagal bertahan bisa menguji $4.073,55 lalu $4.066,54. Penggeraknya tetap minyak, yield dan dolar. Di sisi struktural, CIBC mencatat bank sentral membeli 345 ton emas pada semester I 2026, dengan 289 ton di kuartal II, dan menilai emas tetap aset cadangan strategis.',
            en: 'Near-term scenarios: regaining $4,141.97 and $4,145.47 opens the way to $4,199.08; failing to hold could test $4,073.55, then $4,066.54. Oil, yields and the dollar remain the drivers. Structurally, CIBC notes that central banks bought 345 tonnes of gold in the first half of 2026, 289 tonnes of it in Q2, and sees gold as a strategic reserve asset.',
          },
          {
            id: 'Bagi investor rupiah, Antam sudah turun Rp20.000 dalam dua hari. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan perbedaan spread, dari sekitar 5,9% hingga 7,7%, layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam has fallen Rp20,000 in two days. Fixed-amount DCA averages the purchase price in either scenario, and the different spreads, from about 5.9% to 7.7%, are worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Data perumahan yang lemah tidak cukup menolong emas selama minyak di atas $110 menjaga inflasi dan peluang kenaikan Fed Desember tetap tinggi.',
      en: 'Weak housing data cannot rescue gold while oil above $110 keeps inflation, and the odds of a December Fed hike, high.',
    },
    callout: 'rates',
    image: withBase('/article-gold-fourth-decline-4119-oil-111-cibc-cut.png'),
    publishedAt: Date.parse('2026-10-21T03:10:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold weaker, silver mixed as weak housing data offsets rising oil prices - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-20/gold-weaker-silver-mixed-weak-housing-data-offsets-rising-oil-prices-kitco' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kitco: Gold falls for a third straight session as silver extends gains and the gold-silver ratio slips', url: 'https://www.kitco.com/opinion/2026-10-20/gold-falls-third-straight-session-silver-extends-gains-and-gold-silver-ratio' },
      { title: 'Kitco: CIBC slashes gold price forecasts but sees recovery to $5,200 in 2027 as central bank demand offsets Fed headwinds', url: 'https://www.kitco.com/news/article/2026-10-20/cibc-slashes-gold-price-forecasts-sees-recovery-5200-2027-central-bank' },
      { title: 'Kontan: Harga Emas Antam Hari Ini (21/10) Turun ke Rp 2.554.000 per Gram, Buyback Merosot', url: 'https://momsmoney.kontan.co.id/news/harga-emas-antam-hari-ini-2110-turun-ke-rp-2554000-per-gram-buyback-merosot' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-third-decline-4139-yields-december-hike',
    category: 'market',
    title: {
      id: 'Emas Turun Hari Ketiga ke $4.139; Yield 5,14% dan Peluang Kenaikan Desember 94%',
      en: 'Gold Falls a Third Day to $4,139; 5.14% Yields and 94% December Hike Odds',
    },
    excerpt: {
      id: 'Emas ditutup Senin turun 0,63% ke sekitar $4.137,80 dan bertahan di sekitar $4.139 pada Selasa pagi, menembus support $4.142. Dolar menguat, yield 10 tahun naik ke sekitar 5,14%, dan pasar memperkirakan peluang kenaikan Fed Desember sekitar 94%. Antam turun Rp10.000 ke Rp2.564.000.',
      en: 'Gold closed Monday down 0.63% near $4,137.80 and held near $4,139 on Tuesday morning, breaking $4,142 support. The dollar firmed, the 10-year yield rose to about 5.14%, and markets price about a 94% chance of a December Fed hike. Antam fell Rp10,000 to Rp2,564,000.',
    },
    sections: [
      {
        heading: { id: 'Senin: Kenaikan Pagi Hilang, Ditutup Turun 0,63%', en: 'Monday: Morning Gains Fade, a 0.63% Loss at the Close' },
        paragraphs: [
          {
            id: 'Emas sempat bertahan pada Senin pagi waktu AS. Kitco mencatat emas spot di sekitar $4.159,70, turun hanya $4,40 atau 0,11%, saat harga minyak dan yield Treasury melandai. Namun laporan sore Kitco yang dikutip Rio Times menunjukkan emas ditutup di sekitar $4.137,80, turun 0,63%, tertekan dolar yang lebih kuat dan yield yang naik.',
            en: 'Gold held up on Monday morning in the US. Kitco had spot gold near $4,159.70, down just $4.40, or 0.11%, as oil prices and Treasury yields eased. But Kitco’s evening report, cited by the Rio Times, showed gold closing near $4,137.80, down 0.63%, pressured by a firmer dollar and rising yields.',
          },
          {
            id: 'Selasa pagi tekanannya berlanjut tipis. Trading Economics mencatat emas di sekitar $4.139,17, turun 0,04%, dan menyebutnya penurunan hari ketiga beruntun dengan harga bergerak ke arah $4.100. ETF emas GLD turun 0,61% dan saham tambang GDX turun 1,41% pada Senin, sementara perak justru naik 0,12% ke sekitar $56,93.',
            en: 'On Tuesday morning the pressure continued, if only slightly. Trading Economics had gold near $4,139.17, down 0.04%, and called it a third straight daily decline, with prices moving toward $4,100. The GLD gold ETF fell 0.61% and the GDX miners ETF 1.41% on Monday, while silver bucked the move, rising 0.12% to about $56.93.',
          },
        ],
      },
      {
        heading: { id: 'Fed Jeda Oktober, tetapi Desember Makin Pasti', en: 'A Fed Pause in October, but December Looks Ever More Certain' },
        paragraphs: [
          {
            id: 'Fed diperkirakan menahan suku bunga pada rapat 27–28 Oktober: Kitco mencatat peluang kenaikan Oktober hanya sekitar 15%. Masalahnya ada di rapat berikutnya. Peluang kenaikan 25 bp pada Desember sekitar 89% menurut Kitco pada Senin pagi, dan Trading Economics kini mencatat sekitar 94%. Inflasi masih panas: CPI September naik 3,7% setahun dan PPI 6,3%.',
            en: 'The Fed is expected to hold at its October 27–28 meeting: Kitco puts the odds of an October hike at only about 15%. The problem is the next meeting. The odds of a 25 bp hike in December were about 89% according to Kitco on Monday morning, and Trading Economics now puts them at about 94%. Inflation is still hot: September CPI rose 3.7% y/y and PPI 6.3%.',
          },
          {
            id: 'Yield Treasury 10 tahun berbalik naik ke sekitar 5,14% dari sekitar 5,08% pada Senin pagi, yang saat itu dekat level terendah empat pekan. Indeks dolar di sekitar 101,9. Minyak tetap mahal: Kitco mencatat Brent sekitar $107,55 dan WTI $97,19 pada Senin pagi, dan Trading Economics menyebut harga minyak yang lebih tinggi menambah kekhawatiran inflasi.',
            en: 'The 10-year Treasury yield turned higher to about 5.14% from about 5.08% on Monday morning, when it had been near a four-week low. The dollar index is near 101.9. Oil remains expensive: Kitco had Brent near $107.55 and WTI at $97.19 on Monday morning, and Trading Economics says higher oil prices are adding to inflation worries.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Teknikal', en: 'The Big Picture and Technical Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 4,7% sebulan tetapi masih naik sekitar 0,4% setahun. Di sekitar $4.139, emas berada sekitar 26,2% di bawah rekor Januari $5.608,35. Selama sepekan terakhir emas tertahan di rentang $4.100–$4.200, dan kini kembali ke paruh bawahnya.',
            en: 'Trading Economics shows gold down about 4.7% on the month but still up about 0.4% on the year. Near $4,139, gold sits about 26.2% below its January record of $5,608.35. Over the past week gold has been stuck in a $4,100–$4,200 range, and it is now back in the lower half.',
          },
          {
            id: 'Level dari Kitco: emas sudah di bawah support $4.150,72 dan $4.142,03, sehingga target turun berikutnya $4.118,63 lalu $4.066,71. Resistance pertama $4.170,55, lalu $4.193,95 dan zona $4.193,95–$4.202,64. Agenda pekan ini: housing starts (Selasa), klaim pengangguran (Kamis), survei aktivitas bisnis awal dan sentimen konsumen final Oktober (Jumat).',
            en: 'Kitco’s levels: gold is already below the $4,150.72 and $4,142.03 supports, so the next downside targets are $4,118.63, then $4,066.71. First resistance is $4,170.55, then $4,193.95 and the $4,193.95–$4,202.64 zone. This week’s agenda: housing starts (Tuesday), jobless claims (Thursday), preliminary business activity surveys and final October consumer sentiment (Friday).',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Rp10.000, Galeri24 dan UBS Naik Tipis', en: 'Antam Falls Rp10,000, Galeri24 and UBS Edge Up' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram turun Rp10.000 ke Rp2.564.000, memutus kenaikan tiga hari beruntun, dengan buyback turun Rp10.000 ke Rp2.379.000 per gram. Spread-nya tetap Rp185.000, sekitar 7,2%. Batangan 10 gram kini Rp25.135.000 dan 100 gram Rp250.612.000.',
            en: 'Antam’s 1-gram price fell Rp10,000 to Rp2,564,000, ending a three-day winning streak, with buyback down Rp10,000 to Rp2,379,000 per gram. The spread stays at Rp185,000, about 7.2%. The 10-gram bar now costs Rp25,135,000 and the 100-gram bar Rp250,612,000.',
          },
          {
            id: 'Galeri24 justru naik Rp3.000 ke Rp2.526.000 dengan buyback naik Rp5.000 ke Rp2.380.000: Rp38.000 lebih murah dari Antam dengan spread Rp146.000, sekitar 5,8%. UBS naik Rp3.000 ke Rp2.551.000 dengan buyback Rp2.354.000: Rp13.000 lebih murah dari Antam dengan spread Rp197.000, sekitar 7,7%. Buyback Galeri24 kini Rp1.000 di atas Antam.',
            en: 'Galeri24 instead rose Rp3,000 to Rp2,526,000, with buyback up Rp5,000 to Rp2,380,000: Rp38,000 cheaper than Antam with a Rp146,000 spread, about 5.8%. UBS rose Rp3,000 to Rp2,551,000 with a Rp2,354,000 buyback: Rp13,000 cheaper than Antam with a Rp197,000 spread, about 7.7%. Galeri24’s buyback is now Rp1,000 above Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Menguji $4.100 Jelang Fed', en: 'Playbook: Testing $4,100 Ahead of the Fed' },
        paragraphs: [
          {
            id: 'Skenario dekat: kembali di atas $4.150,72 lalu $4.170,55 membuka jalan ke $4.193,95; gagal bertahan bisa menguji $4.118,63 lalu $4.066,71. Penggeraknya tetap yield, dolar dan minyak. Di sisi struktural, Kitco mencatat kepemilikan ETF emas yang dilacak Bloomberg mencapai puncak tahun ini 101,3 juta ons pada 8 Oktober dan bertahan di atas 101 juta ons sejak itu.',
            en: 'Near-term scenarios: regaining $4,150.72, then $4,170.55, opens the way to $4,193.95; failing to hold could test $4,118.63, then $4,066.71. Yields, the dollar and oil remain the drivers. Structurally, Kitco notes that Bloomberg-tracked gold ETF holdings hit a 2026 peak of 101.3 million ounces on October 8 and have stayed above 101 million ounces since.',
          },
          {
            id: 'Bagi investor rupiah, penurunan Rp10.000 sehari tidak mengubah gambaran besar. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan perbedaan spread, dari sekitar 5,8% hingga 7,7%, layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, a Rp10,000 daily drop does not change the big picture. Fixed-amount DCA averages the purchase price in either scenario, and the different spreads, from about 5.8% to 7.7%, are worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pasar sudah menerima jeda Fed Oktober; yang kini menekan emas adalah peluang kenaikan Desember yang mendekati pasti.',
      en: 'Markets have accepted an October Fed pause; what now weighs on gold is a December hike that looks close to certain.',
    },
    callout: 'rates',
    image: withBase('/article-gold-third-decline-4139-yields-december-hike.png'),
    publishedAt: Date.parse('2026-10-20T03:10:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Kitco: Gold slips, silver gains as oil retreats and Fed-pause expectations hold - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-19/gold-slips-silver-gains-oil-retreats-and-fed-pause-expectations-hold-kitco' },
      { title: 'Rio Times: Gold Fund Slips 0.61% as Silver Fund Edges Up', url: 'https://riotimesonline.com/gold-silver-precious-metals-monday-october-19-2026' },
      { title: 'Kitco: Gold and silver prices pressured by hot inflation, but gold ETF holdings buck trend to hit 2026 highs', url: 'https://www.kitco.com/news/article/2026-10-19/gold-and-silver-prices-pressured-hot-inflation-gold-etf-holdings-buck-trend' },
      { title: 'Kontan: Harga Emas Antam Hari Ini 20 Oktober 2026 Turun Rp10.000', url: 'https://finansial.kontan.co.id/news/harga-emas-antam-hari-ini-20-oktober-2026-turun-rp10000-jadi-segini-per-gram' },
      { title: 'Riau Realita: Harga Emas Antam Turun Rp10 Ribu Jadi Rp2.564.000 per Gram', url: 'https://riaurealita.com/detail/34953/harga-emas-antam-turun-rp10-ribu-jadi-rp2564000-per-gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-opens-week-4175-fed-pause-oil-100',
    category: 'market',
    title: {
      id: 'Emas Buka Pekan Naik Tipis ke $4.175; Peluang Jeda Fed 84%, Minyak Tetap di Atas $100',
      en: 'Gold Opens the Week Slightly Higher at $4,175; Fed Pause Odds at 84%, Oil Stays Above $100',
    },
    excerpt: {
      id: 'Emas naik 0,20% ke sekitar $4.175 pada Senin pagi setelah ditutup di $4.164 pada Jumat. Peluang Fed menahan suku bunga naik ke sekitar 84%, tetapi Brent di $109,86 menjaga kekhawatiran inflasi. Antam naik Rp2.000 ke Rp2.574.000, kenaikan hari ketiga.',
      en: 'Gold rose 0.20% to about $4,175 on Monday morning after closing at $4,164 on Friday. The odds of a Fed hold rose to about 84%, but Brent at $109.86 keeps inflation worries alive. Antam rose Rp2,000 to Rp2,574,000, a third daily gain.',
    },
    sections: [
      {
        heading: { id: 'Senin Pagi: Naik Tipis dari $4.164', en: 'Monday Morning: A Small Gain from $4,164' },
        paragraphs: [
          {
            id: 'Emas spot dibuka menguat pada awal pekan. Trading Economics mencatat sekitar $4.174,77, naik $8,38 atau 0,20% sehari, dan analisis Mitrade menyebut emas di sekitar $4.183 pada Senin pagi. Kenaikan ini melanjutkan pantulan dari zona support $4.064–$4.074 yang tersentuh pekan lalu.',
            en: 'Spot gold opened the week firmer. Trading Economics put it at about $4,174.77, up $8.38, or 0.20%, on the day, and Mitrade’s analysis had gold near $4,183 on Monday morning. The gain extends the rebound from the $4,064–$4,074 support zone touched last week.',
          },
          {
            id: 'Jumat lalu ceritanya berbeda. Emas spot sempat ke $4.199,50 lalu ditutup di $4.164,10 di New York, turun $5,70 atau 0,14%, saat aksi jual saham teknologi meluas: Nasdaq turun 2,1% hari itu dan 4,5% sepekan, terburuk sejak Juni. Kontrak emas Desember ditutup di $4.181,10, naik 0,26%.',
            en: 'Last Friday was a different story. Spot gold reached $4,199.50, then closed at $4,164.10 in New York, down $5.70, or 0.14%, as a tech selloff deepened: the Nasdaq fell 2.1% on the day and 4.5% on the week, its worst week since June. December gold futures settled at $4,181.10, up 0.26%.',
          },
        ],
      },
      {
        heading: { id: 'Fed Diperkirakan Jeda, tetapi Minyak Menahan', en: 'The Fed Is Expected to Pause, but Oil Holds Gold Back' },
        paragraphs: [
          {
            id: 'Ketua Fed Kevin Warsh tidak memberi sinyal kenaikan suku bunga Oktober. Peluang Fed menahan suku bunga pada rapat 27–28 Oktober naik ke sekitar 83% dari 72% menurut Mitrade, dan sekitar 84% menurut Trading Economics. Yield Treasury 10 tahun ditutup di 5,097%, Treasury mencatat pekan terbaik sejak pertengahan Februari, dan dolar menuju penurunan mingguan pertama dalam lima pekan.',
            en: 'Fed Chair Kevin Warsh gave no signal of an October rate hike. The odds of a Fed hold at the October 27–28 meeting rose to about 83% from 72% according to Mitrade, and about 84% according to Trading Economics. The 10-year Treasury yield closed at 5.097%, Treasuries had their best week since mid-February, and the dollar was headed for its first weekly decline in five weeks.',
          },
          {
            id: 'Penahannya tetap minyak. Brent ditutup di $109,86 dan WTI Desember naik 2,61% ke $99,02, sementara kontrak terdekat WTI menembus $100 untuk pertama kali sejak September, karena serangan terhadap kapal di sekitar Selat Hormuz meningkat. Harga impor AS September naik 8,1% setahun, terbesar sejak Juli 2022. Minyak mahal memperkuat alasan Fed tetap ketat, dan pasar masih condong ke pengetatan lanjutan pada Desember.',
            en: 'Oil is still the brake. Brent settled at $109.86 and December WTI rose 2.61% to $99.02, while front-month WTI broke above $100 for the first time since September as attacks on shipping around the Strait of Hormuz intensified. US import prices rose 8.1% y/y in September, the most since July 2022. Expensive oil strengthens the case for a restrictive Fed, and markets still lean toward further tightening in December.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Level Teknikal', en: 'The Big Picture and Technical Levels' },
        paragraphs: [
          {
            id: 'Trading Economics mencatat emas turun sekitar 3,9% sebulan dan sekitar 4,2% setahun. Di sekitar $4.175, emas berada sekitar 25,6% di bawah rekor Januari $5.608,35. Pekan lalu rentangnya lebar, dari terendah $4.073,35 pada Rabu hingga mendekati $4.200 pada Jumat.',
            en: 'Trading Economics shows gold down about 3.9% on the month and about 4.2% on the year. Near $4,175, gold sits about 25.6% below its January record of $5,608.35. Last week’s range was wide, from a $4,073.35 low on Wednesday to near $4,200 on Friday.',
          },
          {
            id: 'Level dari Mitrade: resistance pertama $4.185–$4.195, lalu $4.215–$4.227 dan $4.276–$4.289. Support pertama $4.141–$4.150, lalu $4.104–$4.113 dan $4.064–$4.074. Agenda pekan ini: housing starts (Selasa), klaim pengangguran (Kamis), PMI flash Oktober (Jumat), lalu rapat Fed 27–28 Oktober.',
            en: 'Mitrade’s levels: first resistance at $4,185–$4,195, then $4,215–$4,227 and $4,276–$4,289. First support at $4,141–$4,150, then $4,104–$4,113 and $4,064–$4,074. This week’s agenda: housing starts (Tuesday), jobless claims (Thursday), October flash PMIs (Friday), then the October 27–28 Fed meeting.',
          },
        ],
      },
      {
        heading: { id: 'Antam Naik Hari Ketiga, Galeri24 dan UBS Tetap', en: 'Antam Rises a Third Day, Galeri24 and UBS Hold' },
        paragraphs: [
          {
            id: 'Harga Antam 1 gram naik Rp2.000 ke Rp2.574.000, kenaikan hari ketiga beruntun, dengan buyback naik Rp2.000 ke Rp2.389.000 per gram. Spread-nya tetap Rp185.000, sekitar 7,2%. Batangan 10 gram kini Rp25.235.000 dan 100 gram Rp251.612.000.',
            en: 'Antam’s 1-gram price rose Rp2,000 to Rp2,574,000, a third straight daily gain, with buyback up Rp2,000 to Rp2,389,000 per gram. The spread stays at Rp185,000, about 7.2%. The 10-gram bar now costs Rp25,235,000 and the 100-gram bar Rp251,612,000.',
          },
          {
            id: 'Galeri24 tetap di Rp2.523.000 dengan buyback Rp2.375.000: Rp51.000 lebih murah dari Antam dengan spread Rp148.000, sekitar 5,9%. UBS tetap di Rp2.548.000 dengan buyback Rp2.349.000: Rp26.000 lebih murah dari Antam dengan spread Rp199.000, sekitar 7,8%. Buyback Antam kini Rp14.000 di atas Galeri24 dan Rp40.000 di atas UBS.',
            en: 'Galeri24 held at Rp2,523,000 with a Rp2,375,000 buyback: Rp51,000 cheaper than Antam with a Rp148,000 spread, about 5.9%. UBS held at Rp2,548,000 with a Rp2,349,000 buyback: Rp26,000 cheaper than Antam with a Rp199,000 spread, about 7.8%. Antam’s buyback is now Rp14,000 above Galeri24’s and Rp40,000 above UBS’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Menunggu Fed di Bawah $4.200', en: 'Playbook: Waiting for the Fed Below $4,200' },
        paragraphs: [
          {
            id: 'Skenario dekat: menembus $4.195 lalu $4.227 membuka jalan kembali ke atas $4.200; gagal di $4.141 bisa menguji $4.104 lalu $4.064. Penggeraknya jelas: harga minyak dan arah yield menjelang rapat Fed. Peluang jeda yang tinggi membantu, tetapi minyak di atas $100 membuat pengetatan Desember tetap terbuka.',
            en: 'Near-term scenarios: breaking $4,195, then $4,227, opens the way back above $4,200; losing $4,141 could test $4,104, then $4,064. The drivers are clear: oil prices and the direction of yields ahead of the Fed meeting. High pause odds help, but oil above $100 keeps a December tightening on the table.',
          },
          {
            id: 'Bagi investor rupiah, kenaikan Rp2.000 sehari tidak mengubah gambaran besar. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan spread yang berbeda, dari sekitar 5,9% hingga 7,8%, layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, a Rp2,000 daily gain does not change the big picture. Fixed-amount DCA averages the purchase price in either scenario, and the different spreads, from about 5.9% to 7.8%, are worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pasar yakin Fed akan jeda Oktober, tetapi minyak di atas $100 membuat emas tetap tertahan di bawah $4.200.',
      en: 'Markets are confident the Fed will pause in October, but oil above $100 keeps gold capped below $4,200.',
    },
    callout: 'rates',
    image: withBase('/article-gold-opens-week-4175-fed-pause-oil-100.png'),
    publishedAt: Date.parse('2026-10-19T03:10:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Guardian Gold: Overnight Summary - Precious Metals Prices 19/10/2026', url: 'https://guardian-gold.com.au/market-updates/overnight-summary-precious-metals-prices-19-10-2026/' },
      { title: 'Mitrade: Gold price analysis today - Fed pause odds and crude rally', url: 'https://www.mitrade.com/insights/commodity-analysis/gold/gold-fed-pause-odds-crude-rally' },
      { title: 'Kitco: Wall Street undecided on gold’s near-term trajectory, Main Street flirts with bearish bias after gold hits $4,200/oz ceiling', url: 'https://www.kitco.com/news/article/2026-10-16/wall-street-undecided-golds-near-term-trajectory-main-street-flirts-bearish' },
      { title: 'Suara.com: Harga Emas Antam Naik Tipis Jadi Rp2.574.000/Gram', url: 'https://www.suara.com/bisnis/2026/10/19/094121/harga-emas-antam-naik-tipis-jadi-rp2574000gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-weekly-survey-neutral-4165',
    category: 'market',
    title: {
      id: 'Emas Turun 0,58% Sepekan ke $4.165; Survei Kitco: Wall Street Netral, Main Street Condong Bearish',
      en: 'Gold Slips 0.58% on the Week to $4,165; Kitco Survey: Wall Street Neutral, Main Street Leans Bearish',
    },
    excerpt: {
      id: 'Emas mengakhiri pekan volatil di sekitar $4.165 setelah jatuh ke $4.073 karena CPI panas lalu gagal menembus $4.200. Separuh analis Wall Street kini netral, sementara Main Street sedikit condong bearish. Galeri24 dan UBS naik pada Minggu, Antam bertahan di Rp2.572.000.',
      en: 'Gold ended a volatile week near $4,165 after falling to $4,073 on hot CPI and then failing to break $4,200. Half of Wall Street analysts are now neutral, while Main Street leans slightly bearish. Galeri24 and UBS rose on Sunday, while Antam held at Rp2,572,000.',
    },
    sections: [
      {
        heading: { id: 'Pekan Ini: Dari $4.217 ke $4.073, Lalu Kembali', en: 'This Week: From $4,217 to $4,073, Then Back' },
        paragraphs: [
          {
            id: 'Emas spot membuka pekan di $4.193,59 pada Minggu malam dan naik ke puncak mingguan $4.216,91 pada Senin. Lalu CPI September naik 3,7% yoy, di atas perkiraan, disusul PPI yang juga lebih panas. Emas jatuh ke terendah mingguan $4.073,35 pada Rabu siang.',
            en: 'Spot gold opened the week at $4,193.59 on Sunday evening and rose to a weekly high of $4,216.91 on Monday. Then September CPI rose 3.7% y/y, above expectations, followed by a hotter-than-expected PPI. Gold fell to a weekly low of $4,073.35 at midday Wednesday.',
          },
          {
            id: 'Pemulihannya cepat, tetapi tidak cukup. Menurut Kitco, emas terakhir diperdagangkan di sekitar $4.165,42, turun 0,58% sepekan dan 0,13% pada Jumat. Trading Economics mencatat $4.166,39, turun 0,11% sehari. Di kedua kasus, $4.200 kembali menjadi atap.',
            en: 'The recovery was quick, but not enough. According to Kitco, gold last traded near $4,165.42, down 0.58% on the week and 0.13% on Friday. Trading Economics put it at $4,166.39, down 0.11% on the day. Either way, $4,200 again acted as a ceiling.',
          },
        ],
      },
      {
        heading: { id: 'Survei Kitco: Analis Terbelah, Ritel Ragu', en: 'Kitco Survey: Analysts Split, Retail Doubtful' },
        paragraphs: [
          {
            id: 'Dari 12 analis Wall Street, 6 (50%) memperkirakan emas bergerak datar pekan depan, 4 (33%) memperkirakan naik dan 2 (17%) turun. Di Main Street, dari 139 responden, 63 (45%) bearish, 60 (43%) bullish dan 16 (12%) memperkirakan konsolidasi. Selisih tiga suara itu menunjukkan ritel nyaris terbelah dua.',
            en: 'Of 12 Wall Street analysts, 6 (50%) expect gold to trade sideways next week, 4 (33%) expect it to rise and 2 (17%) expect a fall. On Main Street, of 139 respondents, 63 (45%) are bearish, 60 (43%) bullish and 16 (12%) expect consolidation. The three-vote gap shows retail is split almost evenly.',
          },
          {
            id: 'Pandangannya beragam. Stanley dari Forex.com melihat kenaikan selama $4.000 bertahan, dan Kuptsikevich dari FxPro melihat peluang ke $4.400–$4.500 sebelum pemilu sela. Sebaliknya, Razaqzada dari StoneX Bullion sedikit bearish sampai resistance tembus, dan Massabni dari XS.com bearish karena konflik Timur Tengah belum ada jalan keluarnya.',
            en: 'Views vary. Stanley of Forex.com sees upside as long as $4,000 holds, and Kuptsikevich of FxPro sees room toward $4,400–$4,500 before the midterms. On the other side, Razaqzada of StoneX Bullion is modestly bearish until resistance breaks, and Massabni of XS.com is bearish because the Middle East conflict has no resolution in sight.',
          },
        ],
      },
      {
        heading: { id: 'Yield, Dolar dan Fed', en: 'Yields, the Dollar and the Fed' },
        paragraphs: [
          {
            id: 'Yield Treasury 10 tahun sempat ke 5,299%, tepat di bawah puncak sebelumnya di sekitar 5,32%, lalu turun tajam pada Kamis. Dolar menguat di awal pekan, tetapi melemah pada Kamis dan Jumat, pelemahan pertama dalam lima pekan. Bagi emas, keduanya membantu meredam tekanan setelah CPI.',
            en: 'The 10-year Treasury yield peaked at 5.299%, just below its prior high of about 5.32%, then fell sharply on Thursday. The dollar strengthened early in the week but weakened on Thursday and Friday, the first time it weakened in five weeks. For gold, both helped ease the pressure after CPI.',
          },
          {
            id: 'Namun ekspektasi pengetatan belum hilang. Ketua Fed Kevin Warsh tidak memberi sinyal kenaikan Oktober, tetapi kurva suku bunga masih memperhitungkan kenaikan sekitar 70 bps, dan Trading Economics mencatat peluang kenaikan Desember sekitar 92%. Pavilonis menilai emas diuntungkan jika yield 10 tahun turun di bawah 5%, tetapi bisa jatuh ke setidaknya $3.500 jika yield naik ke 8%.',
            en: 'Tightening expectations have not gone away, though. Fed Chair Kevin Warsh did not signal an October hike, but the rate curve still prices about 70 bps of hikes, and Trading Economics puts the odds of a December hike at about 92%. Pavilonis says gold would benefit if the 10-year yield falls below 5%, but could drop to at least $3,500 if yields rise to 8%.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Agenda Pekan Depan', en: 'The Big Picture and Next Week’s Agenda' },
        paragraphs: [
          {
            id: 'Emas turun sekitar 4% dalam sebulan dan berada sekitar 25,7% di bawah rekor $5.608,35 pada Januari. Level yang disebut analis: support $4.154 dan resistance $4.179, lalu support yang lebih dalam di dekat $4.100. Di atas, puncak mingguan $4.216,91 menjadi ujian berikutnya; di bawah, terendah $4.073,35.',
            en: 'Gold is down about 4% on the month and sits about 25.7% below the $5,608.35 record set in January. Levels analysts cite: support at $4,154 and resistance at $4,179, then deeper support near $4,100. Above, the weekly high of $4,216.91 is the next test; below, the $4,073.35 low.',
          },
          {
            id: 'Kalender pekan depan relatif sepi: housing starts, izin bangunan dan pending home sales September (Selasa), klaim pengangguran mingguan (Kamis), lalu PMI flash S&P Global dan sentimen konsumen final Oktober dari University of Michigan (Jumat). Sesudahnya, fokus beralih ke rapat Fed 27–28 Oktober.',
            en: 'Next week’s calendar is light: September housing starts, building permits and pending home sales (Tuesday), weekly jobless claims (Thursday), then the S&P Global flash PMIs and the University of Michigan’s final October consumer sentiment (Friday). After that, focus shifts to the October 27–28 Fed meeting.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Minggu', en: 'Antam and Other Brands on Sunday' },
        paragraphs: [
          {
            id: 'Harga Antam terakhir yang terkonfirmasi tetap Rp2.572.000 per gram dengan buyback Rp2.387.000, sehingga spread Rp185.000 atau sekitar 7,2%. Belum ada pembaruan Logam Mulia yang terkonfirmasi untuk Minggu, jadi angka ini masih harga Sabtu.',
            en: 'Antam’s latest confirmed price stays at Rp2,572,000 per gram with a Rp2,387,000 buyback, a Rp185,000 spread, or about 7.2%. There is no confirmed Logam Mulia update for Sunday yet, so this is still Saturday’s price.',
          },
          {
            id: 'Galeri24 naik Rp6.000 ke Rp2.523.000 dengan buyback Rp2.375.000: Rp49.000 lebih murah dari Antam dengan spread Rp148.000, sekitar 5,9%. UBS naik Rp7.000 ke Rp2.548.000 dengan buyback Rp2.349.000: Rp24.000 lebih murah dari Antam dengan spread Rp199.000, sekitar 7,8%. Buyback Galeri24 kini hanya Rp12.000 di bawah Antam.',
            en: 'Galeri24 rose Rp6,000 to Rp2,523,000 with a Rp2,375,000 buyback: Rp49,000 cheaper than Antam with a Rp148,000 spread, about 5.9%. UBS rose Rp7,000 to Rp2,548,000 with a Rp2,349,000 buyback: Rp24,000 cheaper than Antam with a Rp199,000 spread, about 7.8%. Galeri24’s buyback is now only Rp12,000 below Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Pekan Sepi, Arah Belum Jelas', en: 'Playbook: A Quiet Week, No Clear Direction' },
        paragraphs: [
          {
            id: 'Survei yang terbelah cocok dengan grafiknya: emas terjebak antara $4.073 dan $4.217. Skenario dekat: menembus $4.179 lalu $4.217 membuka jalan kembali ke atas $4.200; gagal di $4.154 bisa menguji $4.100 lalu $4.073. Secara struktural, Trading Economics mencatat cadangan emas China naik ke 2.346,43 ton per Juni 2026 dari 2.313,46 ton.',
            en: 'The split survey matches the chart: gold is trapped between $4,073 and $4,217. Near-term scenarios: breaking $4,179, then $4,217, opens the way back above $4,200; losing $4,154 could test $4,100, then $4,073. Structurally, Trading Economics shows China’s gold reserves rising to 2,346.43 tonnes as of June 2026 from 2,313.46 tonnes.',
          },
          {
            id: 'Bagi investor rupiah, pekan dengan data sepi bukan alasan untuk menebak arah. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan perbedaan spread antarbrand, dari sekitar 5,9% hingga 7,8%, layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, a quiet data week is no reason to guess the direction. Fixed-amount DCA averages the purchase price in either scenario, and the difference in spreads across brands, from about 5.9% to 7.8%, is worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Separuh analis Wall Street netral, dan Main Street terbelah hanya tiga suara: emas menunggu katalis berikutnya.',
      en: 'Half of Wall Street analysts are neutral, and Main Street is split by just three votes: gold is waiting for its next catalyst.',
    },
    callout: 'rates',
    image: withBase('/article-gold-weekly-survey-neutral-4165.png'),
    publishedAt: Date.parse('2026-10-18T02:55:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Wall Street undecided on gold’s near-term trajectory, Main Street flirts with bearish bias after gold hits $4,200/oz ceiling', url: 'https://www.kitco.com/news/article/2026-10-16/wall-street-undecided-golds-near-term-trajectory-main-street-flirts-bearish' },
      { title: 'Kitco: Gold, silver diverge as Fed-pause expectations collide with rising crude prices - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-16/gold-silver-diverge-fed-pause-expectations-collide-rising-crude-prices' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Industry.co.id: Harga Emas Hari Ini 18 Oktober 2026: Antam, UBS, dan Galeri 24 Lengkap', url: 'https://www.industry.co.id/read/157568/harga-emas-hari-ini-18-oktober-2026-antam-ubs-dan-galeri-24-lengkap' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-flat-4168-warsh-neutral-oil-110',
    category: 'macro',
    title: {
      id: 'Emas Datar di $4.168 Usai Warsh Netral, Brent Dekati $110; Antam Naik ke Rp2.572.000',
      en: 'Gold Flat at $4,168 After a Neutral Warsh as Brent Nears $110; Antam Rises to Rp2,572,000',
    },
    excerpt: {
      id: 'Emas sempat mendekati $4.200 setelah Ketua Fed Kevin Warsh menolak memberi sinyal kebijakan, tetapi ditutup nyaris datar di sekitar $4.167,90 karena yield pulih dan minyak melonjak. Antam naik Rp7.000 ke Rp2.572.000, kenaikan hari kedua.',
      en: 'Gold neared $4,200 after Fed Chair Kevin Warsh declined to signal policy, but settled nearly flat around $4,167.90 as yields recovered and oil jumped. Antam rose Rp7,000 to Rp2,572,000, a second daily gain.',
    },
    sections: [
      {
        heading: { id: 'Jumat: Mendekati $4.200, Lalu Kembali', en: 'Friday: Near $4,200, Then Back' },
        paragraphs: [
          {
            id: 'Di sesi Asia, emas spot naik ke sekitar $4.178,50 dari sekitar $4.148 pada Kamis sore, dengan puncak harian sekitar $4.186. Pemicunya Ketua Fed Kevin Warsh. Dalam diskusi bersama Direktur Pelaksana IMF Kristalina Georgieva di Bangkok, ia berkata, "Saya tidak percaya pada pre-judging rapat," dan tidak memberi petunjuk soal suku bunga.',
            en: 'In the Asian session, spot gold rose to about $4,178.50 from about $4,148 on Thursday afternoon, with a daily high near $4,186. The trigger was Fed Chair Kevin Warsh. In a fireside chat with IMF Managing Director Kristalina Georgieva in Bangkok, he said, "I don’t believe in pre-judging meetings," and gave no hint on rates.',
          },
          {
            id: 'Kenaikan itu tidak bertahan. Pada akhir sesi AS, Kitco mencatat spot di sekitar $4.167,90, turun $1,90 atau 0,05%. Perak turun 0,78% ke sekitar $56,85. Emas gagal menembus zona $4.185–$4.201, yang menjadi target berikutnya bagi pembeli.',
            en: 'The gain did not hold. By the end of the US session, Kitco put spot near $4,167.90, down $1.90, or 0.05%. Silver fell 0.78% to about $56.85. Gold failed to break the $4,185–$4,201 zone, which is buyers’ next target.',
          },
        ],
      },
      {
        heading: { id: 'Peluang Jeda Naik, Tetapi Minyak Menahan', en: 'Pause Odds Rise, but Oil Holds Gold Back' },
        paragraphs: [
          {
            id: 'Sikap netral Warsh menurunkan taruhan kenaikan Oktober. Peluang Fed menahan suku bunga pada rapat 27–28 Oktober naik ke sekitar 83% dari sekitar 72% pada Kamis. Namun pasar masih melihat peluang tinggi kenaikan pada Desember, dan suku bunga saat ini berada di 3,75–4,00%.',
            en: 'Warsh’s neutral stance lowered October hike bets. The odds of a Fed hold at the October 27–28 meeting rose to about 83% from about 72% on Thursday. But markets still see a high chance of a December hike, and the policy rate currently sits at 3.75–4.00%.',
          },
          {
            id: 'Penahannya adalah minyak dan yield. Brent ditutup di $109,86 dan WTI naik ke sekitar $101,41, di atas $100 untuk pertama kali sejak September, setelah Iran memberi sinyal serangan lanjutan menyusul blokade AS atas pelabuhannya. Yield Treasury 10 tahun pulih ke sekitar 5,12% dari terendah beberapa pekan pada Kamis. Harga impor September naik 1,1% sebulan dan 8,1% setahun, terbesar sejak Juli 2022, sementara produksi industri naik 0,7%, di atas perkiraan.',
            en: 'The drag was oil and yields. Brent settled at $109.86 and WTI rose to about $101.41, above $100 for the first time since September, after Iran signaled further strikes following a US blockade of its ports. The 10-year Treasury yield recovered to about 5.12% from Thursday’s multi-week low. September import prices rose 1.1% on the month and 8.1% on the year, the largest since July 2022, while industrial production rose 0.7%, above expectations.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Pekan ini emas sempat jatuh ke sekitar $4.073 setelah CPI panas, lalu bangkit lebih dari $90. Meski begitu, emas masih turun sekitar 4% dalam sebulan dan berada sekitar $1.440 atau 26% di bawah rekor $5.608 pada Januari. Nasdaq turun 2,1% pada Jumat dan 4,5% sepekan, tetapi aksi jual saham kali ini tidak lagi mengangkat emas.',
            en: 'This week gold fell to about $4,073 after the hot CPI, then bounced more than $90. Even so, gold is still down about 4% on the month and sits about $1,440, or 26%, below the $5,608 record set in January. The Nasdaq fell 2.1% on Friday and 4.5% on the week, but this time the stock selloff did not lift gold.',
          },
          {
            id: 'Kitco menandai resistance di $4.176, lalu zona $4.185–$4.201, dengan target $4.218 dan $4.240 jika tembus. Support ada di $4.148, $4.132 dan $4.111. Pekan depan: housing starts September (Selasa), klaim pengangguran mingguan (Kamis) dan sentimen konsumen final Oktober (Jumat), lalu keputusan Fed 27–28 Oktober dan PCE September pada 29 Oktober.',
            en: 'Kitco marks resistance at $4,176, then the $4,185–$4,201 zone, with targets of $4,218 and $4,240 on a break. Support sits at $4,148, $4,132 and $4,111. Next week: September housing starts (Tuesday), weekly jobless claims (Thursday) and final October consumer sentiment (Friday), then the Fed decision on October 27–28 and September PCE on October 29.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp7.000 ke Rp2.572.000, kenaikan hari kedua setelah naik Rp4.000 pada Jumat. Buyback naik Rp12.000 ke Rp2.387.000, sehingga spread menyempit ke Rp185.000, sekitar 7,2% dari harga jual. Dibanding Rabu di Rp2.574.000, harga jual kini hanya Rp2.000 lebih rendah.',
            en: 'Antam’s 1-gram bar rose Rp7,000 to Rp2,572,000, a second daily gain after a Rp4,000 rise on Friday. Buyback rose Rp12,000 to Rp2,387,000, narrowing the spread to Rp185,000, about 7.2% of the selling price. Compared with Wednesday’s Rp2,574,000, the selling price is now just Rp2,000 lower.',
          },
          {
            id: 'Galeri24 naik Rp8.000 ke Rp2.517.000 dengan buyback Rp2.369.000: Rp55.000 lebih murah dari Antam dengan spread Rp148.000, sekitar 5,9%. UBS naik Rp8.000 ke Rp2.541.000 dengan buyback Rp2.343.000: Rp31.000 lebih murah dari Antam dengan spread Rp198.000, sekitar 7,8%. Buyback Galeri24 hanya Rp18.000 di bawah Antam, sehingga Galeri24 tetap yang paling efisien untuk beli lalu jual kembali.',
            en: 'Galeri24 rose Rp8,000 to Rp2,517,000 with a Rp2,369,000 buyback: Rp55,000 cheaper than Antam with a Rp148,000 spread, about 5.9%. UBS rose Rp8,000 to Rp2,541,000 with a Rp2,343,000 buyback: Rp31,000 cheaper than Antam with a Rp198,000 spread, about 7.8%. Galeri24’s buyback is only Rp18,000 below Antam’s, so Galeri24 remains the most efficient for a buy-then-sell round trip.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Menunggu Arah dari Fed dan Minyak', en: 'Playbook: Waiting for Direction from the Fed and Oil' },
        paragraphs: [
          {
            id: 'Emas kini terjepit dua kekuatan. Peluang jeda Fed di Oktober mendukung, tetapi minyak di dekat $110 menjaga inflasi dan yield tetap tinggi, sehingga kenaikan Desember masih terbuka. Skenario dekat: bertahan di atas $4.201 membuka $4.218 lalu $4.240; gagal di $4.148 bisa menguji $4.132 lalu $4.111.',
            en: 'Gold is now squeezed between two forces. Fed pause odds for October are supportive, but oil near $110 keeps inflation and yields high, so a December hike remains on the table. Near-term scenarios: holding above $4,201 opens $4,218, then $4,240; losing $4,148 could test $4,132, then $4,111.',
          },
          {
            id: 'Bagi investor rupiah, Antam yang bergerak beberapa ribu rupiah sehari memberi ruang untuk tetap disiplin. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan selisih spread antarbrand hingga Rp50.000 layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, an Antam price that moves a few thousand rupiah a day leaves room to stay disciplined. Fixed-amount DCA averages the purchase price in either scenario, and the gap in spreads across brands, up to Rp50,000, is worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Warsh membuka ruang jeda di Oktober, tetapi minyak di dekat $110 membuat emas belum bisa menembus $4.200.',
      en: 'Warsh left room for an October pause, but oil near $110 kept gold from breaking $4,200.',
    },
    callout: 'rates',
    image: withBase('/article-gold-flat-4168-warsh-neutral-oil-110.png'),
    publishedAt: Date.parse('2026-10-17T02:55:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold, silver diverge as Fed-pause expectations collide with rising crude prices - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-16/gold-silver-diverge-fed-pause-expectations-collide-rising-crude-prices' },
      { title: 'FinanceFeeds: Gold Price $4,178: Warsh Won’t Pre-Judge, $4,200 in Sight', url: 'https://financefeeds.com/gold-price-4178-warsh-bangkok-fed-hike-odds-bull-4330-bear-4000/' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Periskop.id: Harga Emas Antam Hari Ini Naik Rp7.000 Jadi Rp2,572 Juta per Gram', url: 'https://periskop.id/investasi/20261017/harga-emas-antam-naik-rp2-572-juta-per-gram-2' },
      { title: 'kumparan: Harga Emas Antam Naik Rp 7.000 ke Rp 2,57 Juta/Gram, Galeri24 Jadi Rp 2,51 Juta', url: 'https://kumparan.com/kumparanbisnis/harga-emas-antam-naik-rp-7-000-ke-rp-2-57-juta-gram-galeri24-jadi-rp-2-51-juta-28OJSQtT79S' },
      { title: 'Ngopibareng: Harga Emas Sabtu 17 Oktober 2026: Antam, Galeri24 dan UBS Kompak Naik', url: 'https://www.ngopibareng.id/read/harga-emas-sabtu-17-oktober-2026-antam-galeri24-dan-ubs-kompak-naik-cek-tabel-terbaru' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebounds-4171-hot-ppi-safe-haven',
    category: 'macro',
    title: {
      id: 'Emas Bangkit ke $4.171 Meski CPI dan PPI Panas; Antam Naik Tipis ke Rp2.565.000',
      en: 'Gold Rebounds to $4,171 Despite Hot CPI and PPI; Antam Edges Up to Rp2,565,000',
    },
    excerpt: {
      id: 'CPI September yang panas sempat menjatuhkan emas ke terendah sepekan pada Rabu, tetapi pada Kamis spot ditutup naik 1,59% di $4.171 karena yield dan dolar mundur di tengah aksi jual saham global. Antam turun Rp13.000 lalu naik Rp4.000 ke Rp2.565.000.',
      en: 'A hot September CPI briefly knocked gold to a one-week low on Wednesday, but on Thursday spot settled up 1.59% at $4,171 as yields and the dollar retreated amid a global equity selloff. Antam fell Rp13,000, then rose Rp4,000 to Rp2,565,000.',
    },
    sections: [
      {
        heading: { id: 'Dua Hari, Dua Arah', en: 'Two Days, Two Directions' },
        paragraphs: [
          {
            id: 'Rabu malam, CPI September AS keluar lebih panas dari perkiraan: inflasi tahunan 3,7% dibanding perkiraan 3,6%, dan inflasi inti naik 0,3% sebulan, di atas perkiraan 0,2%. Kontrak emas Desember turun sekitar $69, dari $4.177,30 ke $4.107,90, dan spot jatuh ke level terendah sepekan.',
            en: 'On Wednesday night, the US September CPI came in hotter than expected: annual inflation of 3.7% versus a 3.6% forecast, and core inflation up 0.3% on the month, above the 0.2% forecast. December gold futures fell about $69, from $4,177.30 to $4,107.90, and spot dropped to a one-week low.',
          },
          {
            id: 'Kamis justru berbalik. PPI September melonjak 1,3% sebulan dan 6,3% setahun, jauh di atas perkiraan 5,5% dan kenaikan tahunan terbesar sejak Desember 2022. Namun emas tetap naik. Spot ditutup menguat 1,59% di $4.171 dan kontrak Desember naik 1,5% ke $4.170, menghapus seluruh penurunan Rabu.',
            en: 'Thursday turned the other way. September PPI jumped 1.3% on the month and 6.3% on the year, far above the 5.5% forecast and the largest annual gain since December 2022. Yet gold still rose. Spot settled up 1.59% at $4,171 and December futures rose 1.5% to $4,170, erasing all of Wednesday’s drop.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Data Panas Tidak Menjatuhkan Emas', en: 'Why Hot Data Did Not Sink Gold' },
        paragraphs: [
          {
            id: 'Kuncinya ada di yield dan dolar. Yield Treasury 10 tahun turun ke sekitar 5,08%, terendah dalam sekitar tiga pekan, dan indeks dolar mundur ke sekitar 102,1 dari puncak 18 bulan pada Rabu. Aksi jual saham global ikut mendorong dana ke aset aman: Kospi Korea Selatan anjlok 7,6% dan Nikkei Jepang 4,9%.',
            en: 'The key was yields and the dollar. The 10-year Treasury yield fell to about 5.08%, its lowest in about three weeks, and the dollar index eased to about 102.1 from Wednesday’s 18-month high. A global equity selloff also pushed money into safe havens: South Korea’s Kospi plunged 7.6% and Japan’s Nikkei 4.9%.',
          },
          {
            id: 'Lonjakan PPI sebagian besar berasal dari energi, yang naik 10,8% dan menyumbang lebih dari 80% kenaikan bulanan, sehingga emas kembali dilirik sebagai lindung nilai inflasi. Penjualan ritel naik 0,8%, tetapi kelompok kontrol hanya naik 0,1%, tanda belanja di luar BBM melemah. Pasar memberi peluang sekitar 29–32% kenaikan suku bunga pada rapat 27–28 Oktober dan sekitar 90% hingga Desember.',
            en: 'Most of the PPI jump came from energy, which rose 10.8% and accounted for more than 80% of the monthly gain, so gold drew interest again as an inflation hedge. Retail sales rose 0.8%, but the control group rose just 0.1%, a sign of weaker spending outside fuel. Markets price about a 29–32% chance of a rate hike at the October 27–28 meeting and about 90% by December.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Rebound ini belum mengubah gambaran besar. Emas masih turun sekitar 4% dalam sebulan dan berada sekitar $1.437 atau 26% di bawah rekor $5.608 pada Januari. Brent bertahan di sekitar $104, sehingga tekanan inflasi dari energi belum reda dan peluang kenaikan suku bunga tetap tinggi.',
            en: 'This rebound has not changed the big picture. Gold is still down about 4% on the month and sits about $1,437, or 26%, below the $5,608 record set in January. Brent held near $104, so energy-driven inflation pressure has not eased and rate-hike odds remain high.',
          },
          {
            id: 'Kitco menandai resistance di $4.181, lalu $4.217 dan $4.267. Support ada di $4.128 dan $4.107, lalu $4.088, dengan zona $4.000–$4.075 sebagai lantai yang lebih dalam. Jumat ini pasar menyimak pidato Ketua Fed Kevin Warsh dan data produksi industri AS September.',
            en: 'Kitco marks resistance at $4,181, then $4,217 and $4,267. Support sits at $4,128 and $4,107, then $4,088, with the $4,000–$4,075 zone as a deeper floor. On Friday the market watches a speech by Fed Chair Kevin Warsh and US September industrial production data.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram turun Rp13.000 ke Rp2.561.000 pada Kamis, lalu naik Rp4.000 ke Rp2.565.000 pada Jumat. Buyback naik Rp5.000 ke Rp2.375.000, sehingga spread menjadi Rp190.000, sekitar 7,4% dari harga jual. Dibanding Rabu di Rp2.574.000, harga jual masih Rp9.000 lebih rendah.',
            en: 'Antam’s 1-gram bar fell Rp13,000 to Rp2,561,000 on Thursday, then rose Rp4,000 to Rp2,565,000 on Friday. Buyback rose Rp5,000 to Rp2,375,000, leaving a Rp190,000 spread, about 7.4% of the selling price. Compared with Wednesday’s Rp2,574,000, the selling price is still Rp9,000 lower.',
          },
          {
            id: 'Galeri24 di Rp2.509.000 dengan buyback Rp2.362.000: Rp56.000 lebih murah dari Antam dengan spread Rp147.000, sekitar 5,9%. UBS di Rp2.533.000 dengan buyback Rp2.337.000: Rp32.000 lebih murah dari Antam dengan spread Rp196.000, sekitar 7,7%. Buyback Galeri24 hanya Rp13.000 di bawah Antam, sehingga Galeri24 tetap yang paling efisien untuk beli lalu jual kembali.',
            en: 'Galeri24 is at Rp2,509,000 with a Rp2,362,000 buyback: Rp56,000 cheaper than Antam with a Rp147,000 spread, about 5.9%. UBS is at Rp2,533,000 with a Rp2,337,000 buyback: Rp32,000 cheaper than Antam with a Rp196,000 spread, about 7.7%. Galeri24’s buyback is only Rp13,000 below Antam’s, so Galeri24 remains the most efficient for a buy-then-sell round trip.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Dua Wajah Inflasi', en: 'Playbook: Inflation’s Two Faces' },
        paragraphs: [
          {
            id: 'Pekan ini menunjukkan dua wajah inflasi bagi emas. Inflasi panas menaikkan taruhan kenaikan suku bunga dan menekan emas, tetapi jika disertai yield dan dolar yang mundur serta pasar saham yang goyah, emas justru dicari sebagai pelindung. Skenario dekat: bertahan di atas $4.181 membuka $4.217; gagal di sana bisa menguji $4.128 lalu $4.107.',
            en: 'This week showed inflation’s two faces for gold. Hot inflation raises rate-hike bets and pressures gold, but when it comes with falling yields, a weaker dollar and shaky stocks, gold is sought as protection instead. Near-term scenarios: holding above $4,181 opens $4,217; failing there could test $4,128, then $4,107.',
          },
          {
            id: 'Bagi investor rupiah, Antam yang hanya bergerak beberapa ribu rupiah sehari memberi ruang untuk tetap disiplin. DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan selisih spread antarbrand hingga Rp49.000 layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, an Antam price that moves only a few thousand rupiah a day leaves room to stay disciplined. Fixed-amount DCA averages the purchase price in either scenario, and the gap in spreads across brands, up to Rp49,000, is worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'CPI dan PPI sama-sama panas, tetapi yield dan dolar yang mundur di tengah aksi jual saham membuat emas tetap naik.',
      en: 'CPI and PPI both ran hot, but falling yields and a weaker dollar amid a stock selloff kept gold rising.',
    },
    callout: 'rates',
    image: withBase('/article-gold-rebounds-4171-hot-ppi-safe-haven.png'),
    publishedAt: Date.parse('2026-10-16T02:55:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold, silver rebound as Treasury yields tumble despite hot PPI - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-15/gold-silver-rebound-treasury-yields-tumble-despite-hot-ppi-kitco-am-report' },
      { title: 'FinanceFeeds: Gold Price at $4,148 After Hot PPI: Bull $4,320, Bear $3,980', url: 'https://financefeeds.com/gold-price-4148-hot-ppi-cpi-retail-sales-bull-4320-bear-3980/' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Vibiznews: Harga Beli Emas Antam Hari ini Jumat 16 Oktober 2026 Naik Rp4.000; Harga Buyback Naik Rp5.000', url: 'https://vibiznews.com/index.php/2026/10/16/harga-beli-emas-antam-hari-ini-jumat-16-oktober-2026-naik-rp4-000-harga-buyback-naik-rp5-000/' },
      { title: 'Medcom.id: Emas Antam Hari Ini Naik Tipis, Berapa Harga Buyback?', url: 'https://www.medcom.id/ekonomi/bisnis/JKR2aQxK-emas-antam-hari-ini-naik-tipis-berapa-harga-buyback' },
      { title: 'Journalarta: Harga Emas Antam Hari Ini Turun Rp 13.000', url: 'https://journalarta.com/news/2026/10/16/harga-emas-antam-hari-ini-turun/' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-holds-4160-dollar-high-cpi-test',
    category: 'macro',
    title: {
      id: 'Emas Tertahan di $4.161 Jelang CPI, Dolar di Puncak 18 Bulan; Antam Stagnan Rp2.574.000',
      en: 'Gold Stalls at $4,161 Ahead of CPI as the Dollar Sits at an 18-Month High; Antam Flat at Rp2,574,000',
    },
    excerpt: {
      id: 'Emas spot turun 0,3% pada Selasa karena dolar bertahan dekat level tertinggi sejak April 2025, meski yield mundur. Malam ini CPI September AS menjadi ujian: inflasi tahunan diperkirakan naik ke sekitar 3,7%. Antam stagnan di Rp2.574.000 setelah turun Rp20.000 sehari sebelumnya.',
      en: 'Spot gold fell 0.3% on Tuesday as the dollar held near its highest level since April 2025, even as yields eased. Tonight the US September CPI is the test: annual inflation is expected to rise to about 3.7%. Antam is flat at Rp2,574,000 after a Rp20,000 drop the day before.',
    },
    sections: [
      {
        heading: { id: 'Selasa: Naik di Pagi, Turun di Sore', en: 'Tuesday: Up in the Morning, Down by the Close' },
        paragraphs: [
          {
            id: 'Emas sempat menguat di awal sesi AS. Laporan pagi Kitco mencatat spot di sekitar $4.186,90, naik 0,39%, karena dolar, yield dan minyak sama-sama mundur. Namun kenaikan itu tidak bertahan. Spot ditutup turun 0,3% di $4.161,20, sementara kontrak berjangka Desember naik tipis 0,2% ke $4.184,30.',
            en: 'Gold firmed early in the US session. Kitco’s morning report put spot near $4,186.90, up 0.39%, as the dollar, yields and oil all retreated. But the gain did not hold. Spot settled down 0.3% at $4,161.20, while December futures edged up 0.2% to $4,184.30.',
          },
          {
            id: 'Penekannya adalah dolar. Indeks dolar sempat menyentuh level tertinggi sejak April 2025 sebelum mundur ke sekitar 102,4. Dolar yang kuat membuat emas lebih mahal bagi pembeli di luar AS, dan pelaku pasar enggan mengambil posisi besar sebelum data inflasi keluar.',
            en: 'The drag was the dollar. The dollar index touched its highest level since April 2025 before easing to about 102.4. A strong dollar makes gold dearer for buyers outside the US, and traders were reluctant to take big positions before the inflation data.',
          },
        ],
      },
      {
        heading: { id: 'Yield Mundur, Tetapi Taruhan Kenaikan Belum Hilang', en: 'Yields Ease, but Hike Bets Have Not Gone Away' },
        paragraphs: [
          {
            id: 'Yield Treasury 10 tahun turun 3,9 basis poin ke 5,209%, melanjutkan mundurnya dari puncak pekan lalu. Data tenaga kerja September juga lemah: hanya 29.000 pekerjaan baru, pengangguran 4,2%, dan data Juli serta Agustus direvisi turun total 60.000. Biasanya, kombinasi ini mendukung emas.',
            en: 'The 10-year Treasury yield fell 3.9 basis points to 5.209%, extending its retreat from last week’s peak. September jobs data was also weak: just 29,000 new jobs, 4.2% unemployment, and July and August revised down by a combined 60,000. Normally that mix supports gold.',
          },
          {
            id: 'Masalahnya, Fed belum melunak. Pasar memberi peluang sekitar 19% kenaikan suku bunga Oktober dan sekitar 85% setidaknya satu kenaikan hingga Desember. Presiden Fed New York John Williams memperkirakan satu kenaikan lagi tahun ini, meski tidak melihat perlunya kenaikan pada 2027. Brent bertahan di atas $104 setelah serangan Houthi ke bandara Arab Saudi, menjaga kekhawatiran inflasi.',
            en: 'The problem is that the Fed has not softened. Markets price about a 19% chance of an October hike and about 85% of at least one hike by December. New York Fed President John Williams expects one more hike this year, though he sees no need for further hikes in 2027. Brent held above $104 after Houthi attacks on a Saudi airport, keeping inflation worries alive.',
          },
        ],
      },
      {
        heading: { id: 'CPI Malam Ini dan Peta Level', en: 'Tonight’s CPI and the Level Map' },
        paragraphs: [
          {
            id: 'CPI September AS dirilis Rabu pukul 08.30 waktu New York, atau 19.30 WIB. Inflasi tahunan diperkirakan naik ke sekitar 3,7% karena harga energi, sementara inflasi inti diperkirakan melambat. Inti yang jinak bisa menurunkan peluang kenaikan Desember dan memberi ruang bagi emas. Inti yang panas bisa membangkitkan lagi taruhan kenaikan dan menekan emas. Kamis menyusul data PPI dan penjualan ritel.',
            en: 'The US September CPI comes out on Wednesday at 08:30 New York time, or 19:30 WIB. Annual inflation is expected to rise to about 3.7% on energy prices, while core inflation is expected to slow. A tame core reading could lower December hike odds and give gold room. A hot core reading could revive hike bets and pressure gold. PPI and retail sales follow on Thursday.',
          },
          {
            id: 'Kitco menandai resistance di $4.207, lalu zona $4.217–$4.227, kemudian $4.273 dan $4.316. Support ada di $4.181 dan $4.155, lalu $4.110 dan $4.067, dekat titik terendah pekan lalu di sekitar $4.066. Emas masih turun sekitar 3% dalam sebulan dan sekitar $1.447 atau 26% di bawah rekor $5.608 pada Januari.',
            en: 'Kitco marks resistance at $4,207, then the $4,217–$4,227 zone, then $4,273 and $4,316. Support sits at $4,181 and $4,155, then $4,110 and $4,067, near last week’s low of about $4,066. Gold is still down about 3% on the month and about $1,447, or 26%, below the $5,608 record set in January.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram stagnan di Rp2.574.000 pada Rabu (pantauan 08.48 WIB), sama dengan Selasa yang turun Rp20.000. Dibanding Sabtu di Rp2.592.000, harganya turun Rp18.000. Buyback tetap Rp2.383.000, juga Rp18.000 di bawah Sabtu, sehingga spread bertahan di Rp191.000, sekitar 7,4% dari harga jual.',
            en: 'Antam’s 1-gram bar is flat at Rp2,574,000 on Wednesday (checked at 08:48 WIB), the same as Tuesday, when it fell Rp20,000. Compared with Saturday’s Rp2,592,000, it is down Rp18,000. Buyback holds at Rp2,383,000, also Rp18,000 below Saturday, so the spread stays at Rp191,000, about 7.4% of the selling price.',
          },
          {
            id: 'Galeri24 di Rp2.521.000 dengan buyback Rp2.374.000: Rp53.000 lebih murah dari Antam dengan spread Rp147.000, sekitar 5,8%. UBS di Rp2.546.000 dengan buyback Rp2.348.000: Rp28.000 lebih murah dari Antam dengan spread Rp198.000, sekitar 7,8%. Buyback Galeri24 kini hanya Rp9.000 di bawah Antam, sehingga Galeri24 tetap yang paling efisien untuk beli lalu jual kembali.',
            en: 'Galeri24 is at Rp2,521,000 with a Rp2,374,000 buyback: Rp53,000 cheaper than Antam with a Rp147,000 spread, about 5.8%. UBS is at Rp2,546,000 with a Rp2,348,000 buyback: Rp28,000 cheaper than Antam with a Rp198,000 spread, about 7.8%. Galeri24’s buyback is now only Rp9,000 below Antam’s, so Galeri24 remains the most efficient for a buy-then-sell round trip.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Biarkan Data yang Bicara', en: 'Playbook: Let the Data Speak' },
        paragraphs: [
          {
            id: 'Di balik gejolak harian, permintaan struktural tetap kuat. ETF emas global mencatat arus masuk rekor $31 miliar pada kuartal III dengan kepemilikan bertambah 211 ton, dan bank sentral China memperpanjang pembelian emasnya menjadi 23 bulan berturut-turut. Skenario dekat: CPI inti panas menguji $4.155 lalu $4.110; CPI inti jinak membuka $4.207 lalu zona $4.217–$4.227.',
            en: 'Behind the daily swings, structural demand stays strong. Global gold ETFs posted record Q3 inflows of $31 billion, with holdings up 211 tonnes, and China’s central bank extended its gold buying to 23 straight months. Near-term scenarios: a hot core CPI tests $4,155, then $4,110; a tame core CPI opens $4,207, then the $4,217–$4,227 zone.',
          },
          {
            id: 'Bagi investor rupiah, harga Antam yang stagnan memberi jeda sebelum data besar. Tidak perlu menebak hasil CPI: DCA dengan nominal tetap meratakan harga beli di kedua skenario, dan selisih spread antarbrand yang mencapai Rp51.000 layak diperhitungkan jika Anda berencana menjual kembali. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, the flat Antam price is a pause before big data. There is no need to guess the CPI outcome: fixed-amount DCA averages the purchase price in either scenario, and the gap in spreads across brands, up to Rp51,000, is worth factoring in if you plan to sell back. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Yield mundur dan data kerja lemah, tetapi dolar yang kuat dan taruhan kenaikan Fed menahan emas. Malam ini CPI yang memutuskan.',
      en: 'Yields eased and jobs data was weak, but a strong dollar and Fed hike bets held gold back. Tonight, CPI decides.',
    },
    callout: 'rates',
    image: withBase('/article-gold-holds-4160-dollar-high-cpi-test.png'),
    publishedAt: Date.parse('2026-10-14T03:30:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Investing.com: Gold prices mixed amid weaker dollar and subdued oil, focus now on U.S. CPI data', url: 'https://www.investing.com/news/commodities-news/gold-slips-near-4160-as-middle-east-tensions-fuel-ratehike-concerns-4945298' },
      { title: 'Kitco: Gold firms as dollar, yields and oil retreat before CPI - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-13/gold-firms-dollar-yields-and-oil-retreat-cpi-kitco-am-report' },
      { title: 'FX Leaders: Gold Price Forecast: XAU/USD Eyes $4,216 Breakout Ahead of CPI', url: 'https://www.fxleaders.com/news/2026/10/13/gold-price-forecast-4216-breakout-cpi-fed-outlook/' },
      { title: 'Golden State Mint: On the Spot with GSM, precious metals market report for 10/13/2026', url: 'https://www.goldenstatemint.com/blog/on-the-spot-with-gsm-precious-metals-market-report-for-10-13-2026/' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'ANTARA Sumbar: Harga emas Antam pada Rabu ini stabil di angka Rp2,574 juta/gr', url: 'https://sumbar.antaranews.com/berita/782801/harga-emas-antam-pada-rabu-ini-stabil-di-angka-rp2574-jutagr' },
      { title: 'Bloomberg Technoz: Harga Emas Antam Hari Ini Tak Ada Perubahan, Sama dengan Kemarin', url: 'https://www.bloombergtechnoz.com/detail-news/124519/harga-emas-antam-hari-ini-tak-ada-perubahan-sama-dengan-kemarin' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebounds-weak-sentiment-cpi-ahead',
    category: 'market',
    title: {
      id: 'Emas Bangkit ke $4.194 Usai Sentimen Konsumen Lesu, Antam Naik ke Rp2.592.000',
      en: 'Gold Rebounds to $4,194 After Weak Consumer Sentiment, Antam Rises to Rp2,592,000',
    },
    excerpt: {
      id: 'Emas naik 1,5% pada Jumat dan menuju kenaikan mingguan sekitar 1,3%, dibantu sentimen konsumen AS yang lemah dan minyak yang mereda. Peluang kenaikan suku bunga Desember masih 84%, jadi data CPI pekan depan menjadi penentu. Antam naik Rp20.000 dan spreadnya menyempit.',
      en: 'Gold rose 1.5% on Friday and headed for a weekly gain of about 1.3%, helped by weak US consumer sentiment and easing oil. The odds of a December rate hike are still 84%, so next week’s CPI data is the decider. Antam rose Rp20,000 and its spread narrowed.',
    },
    sections: [
      {
        heading: { id: 'Jumat: Emas Pulih dari Terendah Dua Bulan', en: 'Friday: Gold Recovers From a Two-Month Low' },
        paragraphs: [
          {
            id: 'Dua hari setelah menyentuh level terendah dua bulan, emas bangkit. Spot naik 1,5% ke $4.194,36 pada sore waktu AS, kenaikan hari kedua berturut-turut, dan menuju kenaikan mingguan sekitar 1,3%. Kontrak berjangka Desember ditutup naik 1,4% di $4.216,3. Perak ikut naik 2,4% ke $60,77.',
            en: 'Two days after touching a two-month low, gold bounced. Spot rose 1.5% to $4,194.36 in the US afternoon, its second straight daily gain, and headed for a weekly gain of about 1.3%. December futures settled up 1.4% at $4,216.3. Silver rose 2.4% to $60.77.',
          },
          {
            id: 'Data sentimen konsumen Universitas Michigan menambah dorongan. Angka awal Oktober turun ke 46,3, di bawah perkiraan 47,6 dan angka September 48,1. Ekspektasi inflasi setahun naik ke 4,7% dari 4,6%, dan ekspektasi jangka panjang ke 3,5% dari 3,4%, keduanya tertinggi sejak Mei.',
            en: 'The University of Michigan consumer sentiment data added a push. The preliminary October reading fell to 46.3, below the 47.6 forecast and September’s 48.1. One-year inflation expectations rose to 4.7% from 4.6%, and long-run expectations to 3.5% from 3.4%, both the highest since May.',
          },
        ],
      },
      {
        heading: { id: 'Minyak Mereda, Tetapi Fed Belum Melunak', en: 'Oil Eases, but the Fed Has Not Softened' },
        paragraphs: [
          {
            id: 'Pemicu kedua datang dari geopolitik. Trump menyebut pembicaraan dengan Iran produktif dan mengatakan tidak ada serangan sebelum pemilu sela 3 November. Brent turun dari atas $104 ke sekitar $102,6, WTI di sekitar $90,4, dan yield 10 tahun mundur ke sekitar 5,25% dari puncak dua dekade yang dicapai Rabu.',
            en: 'The second trigger was geopolitics. Trump called talks with Iran productive and said there would be no attack before the November 3 midterms. Brent fell from above $104 to about $102.6, WTI was near $90.4, and the 10-year yield eased to about 5.25% from the two-decade high reached on Wednesday.',
          },
          {
            id: 'Namun ini belum mengubah arah Fed. CME FedWatch memberi peluang 19% kenaikan suku bunga Oktober dan 84% setidaknya satu kenaikan hingga Desember. Presiden Fed St. Louis Alberto Musalem mengatakan suku bunga perlu dinaikkan sekali lagi untuk membawa inflasi ke 2%. Ekspektasi inflasi yang naik justru mendukung pandangan itu.',
            en: 'But this has not changed the Fed’s course. CME FedWatch puts the odds of an October hike at 19% and of at least one hike by December at 84%. St. Louis Fed President Alberto Musalem said rates need one more hike to bring inflation to 2%. Rising inflation expectations actually support that view.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Meski pulih, emas masih turun 2,86% dalam sebulan dan berada sekitar $1.414 atau 25% di bawah rekor $5.608 pada Januari. Kitco menandai resistance di $4.225, lalu $4.271 dan $4.311. Support ada di $4.184, $4.142 dan $4.103. StoneX melihat lantai mulai terbentuk di sekitar $4.000.',
            en: 'Despite the rebound, gold is still down 2.86% on the month and sits about $1,414, or 25%, below the $5,608 record set in January. Kitco marks resistance at $4,225, then $4,271 and $4,311. Support sits at $4,184, $4,142 and $4,103. StoneX sees a floor building around $4,000.',
          },
          {
            id: 'Pekan depan, data CPI dan PPI AS bulan September menjadi pemicu utama. Inflasi yang panas bisa menguatkan taruhan kenaikan Desember dan menekan emas kembali ke zona $4.100. Inflasi yang lebih jinak bisa membuka jalan untuk menguji $4.225 dan seterusnya. StoneX sendiri menilai tanpa kejutan besar, emas sulit menembus naik dengan meyakinkan.',
            en: 'Next week, the US September CPI and PPI data are the main catalysts. Hot inflation could firm up December hike bets and push gold back toward the $4,100 zone. Tamer inflation could open the way to test $4,225 and beyond. StoneX itself thinks that without a major shock, gold will struggle to break convincingly higher.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp20.000 ke Rp2.592.000 pada Sabtu, setelah naik Rp7.000 pada Jumat. Dalam dua hari, harganya naik Rp27.000 dari Rp2.565.000. Buyback naik lebih cepat, Rp25.000 ke Rp2.401.000, sehingga spread menyempit dari Rp196.000 ke Rp191.000, sekitar 7,4% dari harga jual.',
            en: 'Antam’s 1-gram bar rose Rp20,000 to Rp2,592,000 on Saturday, after a Rp7,000 rise on Friday. Over two days it is up Rp27,000 from Rp2,565,000. Buyback rose faster, by Rp25,000 to Rp2,401,000, so the spread narrowed from Rp196,000 to Rp191,000, about 7.4% of the selling price.',
          },
          {
            id: 'Galeri24 di Rp2.516.000 dengan buyback Rp2.371.000: Rp76.000 lebih murah dari Antam dengan spread Rp145.000, sekitar 5,8%. UBS di Rp2.539.000 dengan buyback Rp2.345.000, Rp53.000 lebih murah dari Antam dengan spread Rp194.000, sekitar 7,6%. Karena buyback Antam naik, kini buyback Galeri24 Rp30.000 di bawah Antam.',
            en: 'Galeri24 is at Rp2,516,000 with a Rp2,371,000 buyback: Rp76,000 cheaper than Antam with a Rp145,000 spread, about 5.8%. UBS is at Rp2,539,000 with a Rp2,345,000 buyback, Rp53,000 cheaper than Antam with a Rp194,000 spread, about 7.6%. Because Antam’s buyback rose, Galeri24’s buyback is now Rp30,000 below Antam’s.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Lantai $4.000 dan Pembeli Bank Sentral', en: 'Playbook: The $4,000 Floor and Central Bank Buyers' },
        paragraphs: [
          {
            id: 'Permintaan struktural tetap menjadi penopang. Bank sentral China membeli 21 ton emas pada September, pembelian bulanan terbesar dalam tiga tahun, sehingga cadangannya mencapai 2.196 ton, bulan ke-23 berturut-turut. Skenario dekat: CPI panas menguji $4.142 lalu $4.103; CPI jinak membuka $4.225 lalu $4.271.',
            en: 'Structural demand remains a support. China’s central bank bought 21 tonnes of gold in September, its largest monthly purchase in three years, lifting its reserves to 2,196 tonnes in its 23rd straight month of buying. Near-term scenarios: hot CPI tests $4,142, then $4,103; tame CPI opens $4,225, then $4,271.',
          },
          {
            id: 'Bagi investor rupiah, rebound ini belum mengubah gambaran: harga masih jauh di bawah rekor dan arah jangka pendek bergantung pada data inflasi. DCA dengan nominal tetap membantu meratakan harga beli tanpa menebak arah, dan membandingkan harga serta spread antarbrand tetap layak dilakukan. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, this rebound has not changed the picture: prices are still far below the record and the short-term direction hinges on inflation data. Fixed-amount DCA helps average the purchase price without guessing the direction, and comparing prices and spreads across brands is still worth doing. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas mendapat napas dari minyak yang mereda dan konsumen yang lesu, tetapi arah berikutnya ditentukan oleh data inflasi pekan depan.',
      en: 'Gold got breathing room from easing oil and gloomy consumers, but its next move will be decided by next week’s inflation data.',
    },
    callout: 'rally',
    image: withBase('/article-gold-rebounds-weak-sentiment-cpi-ahead.png'),
    publishedAt: Date.parse('2026-10-10T02:55:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold hits one-week high, heads for weekly gain on bargain-hunting', url: 'https://www.kitco.com/news/off-the-wire/2026-10-09/gold-hits-one-week-high-heads-weekly-gain-bargain-hunting' },
      { title: 'Kitco: Gold price trades near high after preliminary Consumer Sentiment falls to 46.3, inflation expectations rise', url: 'https://www.kitco.com/news/article/2026-10-09/gold-price-trades-near-high-after-preliminary-consumer-sentiment-falls-463' },
      { title: 'Kitco: Gold, silver rebound as dollar, yields and oil ease - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-09/gold-silver-rebound-dollar-yields-and-oil-ease-kitco-am-report' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Yahoo Finance: Gold price today, Friday, October 9, 2026', url: 'https://finance.yahoo.com/personal-finance/investing/article/gold-price-today-friday-october-9-2026-gold-prices-see-modest-gains-after-productive-discussions-with-iran-105955527.html' },
      { title: 'Kitco: China’s central bank buys 21 tonnes of gold in September, largest monthly purchase in 3 years', url: 'https://www.kitco.com/news/article/2026-10-07/chinas-central-bank-buys-21-tonnes-gold-september-largest-monthly-purchase' },
      { title: 'ANTARA: Harga emas Antam naik Rp20.000 jadi Rp2,592 juta/gr di Sabtu ini', url: 'https://antaranews.com/berita/5779596/harga-emas-antam-naik-rp20000-jadi-rp2592-juta-gr-di-sabtu-ini' },
      { title: 'Industry.co.id: Harga Emas Hari Ini 10 Oktober 2026: Antam, UBS, dan Galeri 24 Lengkap', url: 'https://www.industry.co.id/read/157210/harga-emas-hari-ini-10-oktober-2026-antam-ubs-dan-galeri-24-lengkap' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-fomc-minutes-hawkish-4100-test',
    category: 'macro',
    title: {
      id: 'Risalah FOMC Hawkish: Emas Diuji di $4.100, Antam Turun ke Rp2.565.000',
      en: 'Hawkish FOMC Minutes: Gold Tested at $4,100, Antam Falls to Rp2,565,000',
    },
    excerpt: {
      id: 'Risalah Fed menunjukkan sebagian besar pejabat memperkirakan satu kenaikan suku bunga lagi tahun ini. Emas turun 1,34% ke $4.108,8, terendah sebulan, sebelum pulih ke sekitar $4.137. Antam turun Rp15.000 dan spreadnya melebar.',
      en: 'The Fed minutes showed most officials expect one more rate hike this year. Gold fell 1.34% to $4,108.8, a one-month low, before recovering to about $4,137. Antam fell Rp15,000 and its spread widened.',
    },
    sections: [
      {
        heading: { id: 'Rabu: Emas Tembus di Bawah $4.100', en: 'Wednesday: Gold Breaks Below $4,100' },
        paragraphs: [
          {
            id: 'Tekanan sudah terasa sebelum risalah terbit. Emas turun ke $4.138,10 pada pagi waktu AS, lalu sempat menembus di bawah $4.100, level terendah sejak 5 Agustus, dengan penurunan intraday lebih dari 2%. Emas ditutup turun 1,34% ke $4.108,8, terendah dalam sekitar sebulan.',
            en: 'The pressure was there before the minutes came out. Gold slid to $4,138.10 in the US morning, then briefly broke below $4,100, its lowest since August 5, with an intraday drop of more than 2%. It closed down 1.34% at $4,108.8, its lowest in about a month.',
          },
          {
            id: 'Risalah rapat 15–16 September kemudian mengonfirmasi nada keras. Seluruh pejabat mendukung kenaikan suku bunga September ke 3,75–4,00%, dan sebagian besar memperkirakan satu kenaikan lagi sebelum akhir tahun. Kamis pagi emas pulih 0,63% ke sekitar $4.137, tetapi masih dekat level terendah sejak awal Agustus.',
            en: 'The minutes of the September 15–16 meeting then confirmed the hawkish tone. Every official backed the September hike to 3.75–4.00%, and most expect one more hike before year-end. On Thursday morning gold recovered 0.63% to about $4,137, but it is still close to its lowest since early August.',
          },
        ],
      },
      {
        heading: { id: 'Yield 2002, Dolar Kuat, Minyak $100', en: '2002-Level Yields, a Strong Dollar, $100 Oil' },
        paragraphs: [
          {
            id: 'Tiga tekanan datang bersamaan. Yield 10 tahun sempat ke 5,32%, level yang terakhir terlihat pada 2002, dan yield 30 tahun sekitar 5,70%. Indeks dolar di sekitar 102,2, dekat level terkuat sejak awal 2025. Brent kembali di atas $100 dan Kamis naik ke sekitar $102 karena ketegangan AS-Iran.',
            en: 'Three pressures arrived at once. The 10-year yield touched 5.32%, a level last seen in 2002, and the 30-year yield was around 5.70%. The dollar index is near 102.2, close to its strongest since early 2025. Brent is back above $100 and rose to about $102 on Thursday on US-Iran tensions.',
          },
          {
            id: 'Bagi emas yang tidak memberi bunga, kombinasi ini berat. Yield tinggi menaikkan biaya memegang emas, dolar kuat membuat emas lebih mahal bagi pembeli di luar AS, dan minyak mahal menjaga kekhawatiran inflasi yang membuat Fed tetap keras. Pasar memperkirakan Fed menahan suku bunga pada 28 Oktober, tetapi peluang kenaikan Desember sekitar 78%.',
            en: 'For gold, which pays no interest, the combination is heavy. High yields raise the cost of holding gold, a strong dollar makes it pricier for buyers outside the US, and expensive oil keeps alive the inflation worries that keep the Fed hawkish. Markets expect the Fed to hold on October 28, but put the odds of a December hike at about 78%.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Dalam sebulan emas sudah turun hampir 6% dan berada sekitar $1.470 atau 26% di bawah rekor $5.608 pada Januari. $4.100 kini menjadi garis pertahanan utama. Jika tembus dengan meyakinkan, zona $4.000–4.020 menjadi sasaran berikutnya. Di atas, resistance ada di $4.180–4.190.',
            en: 'Over the month gold has fallen almost 6% and sits about $1,470, or 26%, below the $5,608 record set in January. $4,100 is now the main line of defense. A convincing break would put the $4,000–4,020 zone next in line. Above, resistance sits at $4,180–4,190.',
          },
          {
            id: 'Data berikutnya: klaim pengangguran AS pada Kamis malam WIB dan sentimen konsumen pada Jumat. Data tenaga kerja yang lemah sempat menurunkan peluang kenaikan suku bunga. Data yang lebih kuat bisa memperkuat skenario kenaikan Desember dan menekan emas lagi.',
            en: 'Next up: US jobless claims on Thursday evening WIB and consumer sentiment on Friday. Weak labor data had lowered the odds of a hike. Stronger data could firm up the December hike scenario and pressure gold again.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram turun Rp15.000 ke Rp2.565.000, menghapus kenaikan Rp10.000 kemarin. Buyback turun lebih dalam, Rp25.000 ke Rp2.366.000, sehingga spread melebar dari Rp189.000 ke Rp199.000, sekitar 7,8% dari harga jual. Artinya, pembeli hari ini perlu kenaikan harga lebih besar untuk impas.',
            en: 'Antam’s 1-gram bar fell Rp15,000 to Rp2,565,000, erasing yesterday’s Rp10,000 gain. Buyback fell further, by Rp25,000 to Rp2,366,000, so the spread widened from Rp189,000 to Rp199,000, about 7.8% of the selling price. That means today’s buyers need a bigger price rise to break even.',
          },
          {
            id: 'Galeri24 justru naik tipis ke Rp2.516.000 dengan buyback Rp2.368.000: Rp49.000 lebih murah dari Antam dengan spread Rp148.000, sekitar 5,9%. Buyback Galeri24 kini bahkan Rp2.000 di atas buyback Antam. UBS di Rp2.539.000 dengan buyback Rp2.343.000, Rp26.000 lebih murah dari Antam dengan spread Rp196.000, sekitar 7,7%.',
            en: 'Galeri24 actually edged up to Rp2,516,000 with a Rp2,368,000 buyback: Rp49,000 cheaper than Antam with a Rp148,000 spread, about 5.9%. Galeri24’s buyback is now even Rp2,000 above Antam’s. UBS is at Rp2,539,000 with a Rp2,343,000 buyback, Rp26,000 cheaper than Antam with a Rp196,000 spread, about 7.7%.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Pembeli Saat Turun Masih Ada', en: 'Playbook: Dip Buyers Are Still There' },
        paragraphs: [
          {
            id: 'Di balik tekanan Fed, permintaan struktural belum hilang. Kepemilikan ETF SPDR Gold naik ke 1.056,27 ton per 5 Oktober dari 1.042,36 ton di akhir Agustus. Bank sentral membeli 39 ton pada Agustus, dan bank sentral China menambah 20,2 ton, pembelian bersih 22 bulan berturut-turut. Skenario dekat: data kuat menguji $4.100 lalu $4.000–4.020; data lemah membuka jalan ke $4.180–4.190.',
            en: 'Behind the Fed pressure, structural demand has not gone away. SPDR Gold ETF holdings rose to 1,056.27 tonnes on October 5 from 1,042.36 tonnes at end-August. Central banks bought 39 tonnes in August, and the People’s Bank of China added 20.2 tonnes, its 22nd straight month of net buying. Near-term scenarios: strong data tests $4,100, then $4,000–4,020; weak data opens the way to $4,180–4,190.',
          },
          {
            id: 'Bagi investor rupiah, harga yang turun terasa menarik, tetapi spread Antam yang melebar mengurangi keuntungannya. DCA dengan nominal tetap membantu meratakan harga beli tanpa menebak dasar pasar, dan membandingkan brand tetap layak dilakukan. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, lower prices look tempting, but Antam’s wider spread eats into the benefit. Fixed-amount DCA helps average the purchase price without guessing the bottom, and comparing brands is still worth doing. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Risalah Fed tidak membawa kejutan baru, tetapi mengonfirmasi apa yang paling ditakuti emas: satu kenaikan suku bunga lagi tahun ini.',
      en: 'The Fed minutes brought no new surprise, but they confirmed what gold fears most: one more rate hike this year.',
    },
    callout: 'rates',
    image: withBase('/article-gold-fomc-minutes-hawkish-4100-test.png'),
    publishedAt: Date.parse('2026-10-08T03:00:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Bloomberg Technoz: Harga Emas Antam Hari Ini Turun Rp15.000, Buyback Lebih Dalam', url: 'https://www.bloombergtechnoz.com/detail-news/123972/harga-emas-antam-hari-ini-turun-rp15-000-buyback-lebih-dalam' },
      { title: 'BigGo Finance: Spot Gold Breaks Below $4,100 as High Treasury Yields and Strong Dollar Weigh', url: 'https://finance.biggo.com/news/c819a459-c0ad-4642-ac8a-93d30fbc1685' },
      { title: 'Yahoo Finance: Gold price today, Wednesday, October 7, 2026', url: 'https://finance.yahoo.com/personal-finance/investing/article/gold-price-today-wednesday-october-7-2026-gold-prices-losing-ground-ahead-of-fed-minutes-105600743.html' },
      { title: 'Trading Economics: US 10-year Treasury yield', url: 'https://tradingeconomics.com/united-states/government-bond-yield' },
      { title: 'Trading Economics: US Dollar Index', url: 'https://tradingeconomics.com/united-states/currency' },
      { title: 'Trading Economics: Brent crude oil', url: 'https://tradingeconomics.com/commodity/brent-crude-oil' },
      { title: 'Kitco: Metals rise as oil steadies, yields pull back from 24-year highs - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-06/metals-rise-oil-steadies-yields-pull-back-24-year-highs-kitco-pm-report' },
      { title: 'ANTARA: Harga emas Antam turun Rp15.000 ke angka Rp2,565 juta/gr pada Kamis (8/10/2026)', url: 'https://megapolitan.antaranews.com/berita/553601/harga-emas-antam-turun-rp15000-ke-angka-rp2565-juta-gr-pada-kamis-8-10-2026-hari-ini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-yields-ease-oil-rebound-fomc-minutes',
    category: 'market',
    title: {
      id: 'Yield Mundur, Minyak Naik Lagi: Emas Bolak-balik di $4.150 Jelang Risalah FOMC',
      en: 'Yields Ease, Oil Rebounds: Gold Whipsaws Around $4,150 Ahead of the FOMC Minutes',
    },
    excerpt: {
      id: 'Emas naik ke $4.165 saat yield AS mundur dari puncak 24 tahun, lalu turun lagi ke $4.146 ketika minyak naik akibat serangan tanker di Hormuz. Antam naik Rp10.000 ke Rp2.580.000 dan spreadnya menyempit.',
      en: 'Gold rose to $4,165 as US yields eased from 24-year highs, then slipped back to $4,146 as oil climbed on tanker attacks near Hormuz. Antam rose Rp10,000 to Rp2,580,000 and its spread narrowed.',
    },
    sections: [
      {
        heading: { id: 'Selasa: Yield Mundur, Emas Naik', en: 'Tuesday: Yields Ease, Gold Rises' },
        paragraphs: [
          {
            id: 'Emas mendapat ruang bernapas pada Selasa. Yield obligasi AS 10 tahun mundur ke kisaran 5,27–5,3% dari level tertinggi dalam 24 tahun, dan dolar ikut melemah dari puncak 18 bulan. Di sesi pagi AS emas sempat di $4.175,30 (naik 0,86%), lalu Kitco mencatat spot di $4.165,40, naik 0,63%, menjelang penutupan.',
            en: 'Gold got some breathing room on Tuesday. The US 10-year yield eased to the 5.27–5.3% area from a 24-year high, and the dollar slipped from an 18-month peak. Gold was at $4,175.30 (up 0.86%) in the US morning, then Kitco had spot at $4,165.40, up 0.63%, late in the session.',
          },
          {
            id: 'Latar belakangnya masih data tenaga kerja yang lemah: payroll September hanya bertambah 29.000 dengan pengangguran 4,2% dan upah naik 0,1% sebulan. Data ini menahan peluang kenaikan suku bunga bulan ini di 19–23%. Namun ISM Jasa menunjukkan indeks harga di 74,0, sehingga kekhawatiran inflasi belum hilang.',
            en: 'The backdrop is still weak jobs data: September payrolls rose just 29,000, with unemployment at 4.2% and wages up 0.1% on the month. That keeps the odds of a rate hike this month at 19–23%. But ISM Services showed a prices index of 74.0, so inflation worries have not gone away.',
          },
        ],
      },
      {
        heading: { id: 'Rabu: Minyak Menghapus Sebagian Kenaikan', en: 'Wednesday: Oil Erases Part of the Gain' },
        paragraphs: [
          {
            id: 'Rabu pagi emas turun 0,44% ke $4.146,42, kembali di bawah $4.150. Pemicunya minyak: Brent naik 0,82% ke $101,41 setelah UKMTO mencatat sembilan insiden serangan tanker Iran di Selat Hormuz bulan ini, dan koalisi Saudi mencegat rudal balistik Houthi yang menyasar Khamis Mushait.',
            en: 'On Wednesday morning gold fell 0.44% to $4,146.42, back below $4,150. Oil was the trigger: Brent rose 0.82% to $101.41 after UKMTO counted nine Iranian tanker-attack incidents in the Strait of Hormuz this month, and the Saudi-led coalition intercepted a Houthi ballistic missile aimed at Khamis Mushait.',
          },
          {
            id: 'Mengapa minyak menekan emas, padahal emas sering dianggap aset aman saat konflik? Saat ini pasar membaca minyak mahal sebagai bahan bakar inflasi, yang menjaga yield tinggi dan membuka peluang Fed menaikkan suku bunga lagi. Indeks dolar juga bertahan di sekitar 102,06. Bagi emas yang tidak memberi bunga, itu tekanan.',
            en: 'Why does oil weigh on gold, when gold is often seen as a haven in conflicts? Right now markets read expensive oil as fuel for inflation, which keeps yields high and leaves the Fed room to hike again. The dollar index also holds near 102.06. For gold, which pays no interest, that is pressure.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Dalam sebulan emas sudah turun 4,81% dan berada sekitar $1.462 atau 26% di bawah rekor $5.608 pada Januari. Kitco menandai resistance di $4.180–4.190, lalu $4.214 dan $4.238. Support terdekat di $4.142,71, lalu zona $4.000–4.020. Harga Rabu pagi berada tepat di atas support pertama itu.',
            en: 'Over the month gold has fallen 4.81% and sits about $1,462, or 26%, below the $5,608 record set in January. Kitco marks resistance at $4,180–4,190, then $4,214 and $4,238. Nearest support is $4,142.71, then the $4,000–4,020 zone. Wednesday morning’s price sits just above that first support.',
          },
          {
            id: 'Ujian utamanya adalah risalah FOMC September, Rabu pukul 14.00 ET atau Kamis dini hari WIB. Pasar memperkirakan sekitar 80% peluang Fed menahan suku bunga bulan ini, tetapi Kitco mencatat peluang kenaikan pada Desember jauh lebih besar. Setelah itu ada klaim pengangguran Kamis dan sentimen konsumen Jumat.',
            en: 'The main test is the September FOMC minutes, Wednesday at 2:00 p.m. ET, or early Thursday WIB. Markets price about an 80% chance the Fed holds rates this month, but Kitco notes the odds of a December hike are materially higher. After that come jobless claims on Thursday and consumer sentiment on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram naik Rp10.000 ke Rp2.580.000, mengikuti kenaikan emas dunia pada Selasa. Buyback naik lebih banyak, Rp15.000 ke Rp2.391.000, sehingga spread menyempit dari Rp194.000 ke Rp189.000, sekitar 7,3% dari harga jual. Antam masih sekitar 19% di bawah rekornya Rp3.168.000 pada 29 Januari.',
            en: 'Antam’s 1-gram bar rose Rp10,000 to Rp2,580,000, following global gold’s Tuesday gain. Buyback rose more, by Rp15,000 to Rp2,391,000, so the spread narrowed from Rp194,000 to Rp189,000, about 7.3% of the selling price. Antam is still about 19% below its Rp3,168,000 record of January 29.',
          },
          {
            id: 'Galeri24 justru turun tipis ke Rp2.510.000 dengan buyback Rp2.366.000: Rp70.000 lebih murah dari Antam dengan spread Rp144.000, sekitar 5,7%. UBS di Rp2.534.000 dengan buyback Rp2.340.000, Rp46.000 lebih murah dari Antam tetapi dengan spread Rp194.000, sekitar 7,7%. Selisih harga Antam dengan Galeri24 kini melebar dari Rp57.000 kemarin.',
            en: 'Galeri24 actually edged lower to Rp2,510,000 with a Rp2,366,000 buyback: Rp70,000 cheaper than Antam with a Rp144,000 spread, about 5.7%. UBS is at Rp2,534,000 with a Rp2,340,000 buyback, Rp46,000 cheaper than Antam but with a Rp194,000 spread, about 7.7%. The gap between Antam and Galeri24 has widened from Rp57,000 yesterday.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Bank Sentral Tetap Membeli', en: 'Playbook: Central Banks Keep Buying' },
        paragraphs: [
          {
            id: 'Di balik gejolak harian, permintaan struktural tetap ada. Bank sentral membeli bersih 39 ton emas pada Agustus, dipimpin China 20 ton, Polandia dan Uzbekistan masing-masing 8 ton. Sejak awal tahun Polandia sudah menambah 98 ton dan China 80 ton. Skenario dekat: risalah keras dan minyak naik menguji $4.142 lalu $4.000–4.020; risalah sabar membuka jalan ke $4.180–4.190.',
            en: 'Behind the daily swings, structural demand is still there. Central banks bought a net 39 tonnes of gold in August, led by China with 20 tonnes and Poland and Uzbekistan with 8 tonnes each. Year to date, Poland has added 98 tonnes and China 80 tonnes. Near-term scenarios: hawkish minutes and higher oil test $4,142, then $4,000–4,020; patient minutes open the way to $4,180–4,190.',
          },
          {
            id: 'Bagi investor rupiah, spread Antam yang menyempit sedikit membantu, tetapi selisih Rp70.000 dengan Galeri24 tetap layak dibandingkan sebelum membeli. DCA dengan nominal tetap lebih masuk akal daripada menebak isi risalah. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam’s slightly narrower spread helps a little, but the Rp70,000 gap with Galeri24 is still worth comparing before buying. Fixed-amount DCA makes more sense than guessing what the minutes will say. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Yield yang mundur memberi emas ruang naik, tetapi minyak di atas $100 kembali mengingatkan pasar pada inflasi dan Fed.',
      en: 'Easing yields gave gold room to rise, but oil above $100 is reminding markets of inflation and the Fed again.',
    },
    callout: 'rates',
    image: withBase('/article-gold-yields-ease-oil-rebound-fomc-minutes.png'),
    publishedAt: Date.parse('2026-10-07T03:00:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Metals rise as oil steadies, yields pull back from 24-year highs - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-06/metals-rise-oil-steadies-yields-pull-back-24-year-highs-kitco-pm-report' },
      { title: 'Kitco: Gold, silver prices rise as yields ease but December Fed risk remains - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-06/gold-silver-prices-rise-yields-ease-december-fed-risk-remains-kitco-am' },
      { title: 'Kitco: Central banks add 39 net tonnes of gold in August with China, Uzbekistan and Poland leading purchases', url: 'https://www.kitco.com/news/article/2026-10-06/central-banks-add-39-net-tonnes-gold-august-china-uzbekistan-and-poland' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Trading Economics: Brent crude oil', url: 'https://tradingeconomics.com/commodity/brent-crude-oil' },
      { title: 'Trading Economics: US Dollar Index', url: 'https://tradingeconomics.com/united-states/currency' },
      { title: 'detikFinance: Harga emas Antam naik segini', url: 'https://finance.detik.com/berita-ekonomi-bisnis/d-8695895/harga-emas-antam-naik-segini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-ism-prices-yields-4100-support',
    category: 'macro',
    title: {
      id: 'Indeks Harga ISM di 74: Yield 5,31% Menahan Emas di Bawah $4.150',
      en: 'ISM Prices at 74: A 5.31% Yield Keeps Gold Below $4,150',
    },
    excerpt: {
      id: 'Aktivitas jasa AS melambat ke 54,9, tetapi biaya naik paling cepat sejak 2022. Yield 10 tahun bertahan di 5,31% dan emas tertahan di sekitar $4.135 menjelang risalah FOMC. Antam turun Rp10.000 ke Rp2.570.000.',
      en: 'US services activity slowed to 54.9, but costs rose at the fastest pace since 2022. The 10-year yield held at 5.31% and gold stalled near $4,135 ahead of the FOMC minutes. Antam fell Rp10,000 to Rp2,570,000.',
    },
    sections: [
      {
        heading: { id: 'Data Jasa: Melambat, tapi Biaya Memanas', en: 'Services Data: Slower, but Costs Heat Up' },
        paragraphs: [
          {
            id: 'ISM Jasa September turun ke 54,9 dari 55,4, sedikit di bawah perkiraan 55,0. Pesanan baru turun 1,1 poin ke 59,8, sementara indeks tenaga kerja naik ke 50,1, kembali ke zona ekspansi untuk pertama kali dalam tiga bulan. Sekilas, ini data yang biasanya ramah bagi emas.',
            en: 'September ISM Services fell to 54.9 from 55.4, slightly below the 55.0 forecast. New orders fell 1.1 points to 59.8, while the employment index rose to 50.1, back in expansion for the first time in three months. At first glance, that is data that usually suits gold.',
          },
          {
            id: 'Masalahnya ada di indeks harga, yang naik ke 74,0, tertinggi sejak Juli 2022 dan keenam kalinya dalam tujuh bulan di atas 70. Responden menyebut tarif dan biaya bahan bakar. Emas sempat di $4.141,73 setelah rilis, lalu Kitco mencatat spot di $4.137,70 (turun 0,05%) menjelang penutupan.',
            en: 'The problem is the prices index, which rose to 74.0, the highest since July 2022 and the sixth reading above 70 in seven months. Respondents cited tariffs and fuel costs. Gold was at $4,141.73 after the release, then Kitco had spot at $4,137.70 (down 0.05%) late in the session.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Emas Tidak Bisa Naik', en: 'Why Gold Can’t Rally' },
        paragraphs: [
          {
            id: 'Biaya yang memanas menjaga yield tetap tinggi. Yield obligasi AS 10 tahun bertahan sekitar 5,31%, tertinggi sejak April 2002. Karena emas tidak memberi bunga, yield setinggi ini menaikkan biaya peluang untuk memegangnya. Indeks dolar juga naik ke 102,18, dekat level terkuat sejak April 2025, terbantu ketidakpastian politik dan fiskal di Eropa.',
            en: 'Hotter costs keep yields high. The US 10-year yield held near 5.31%, the highest since April 2002. Because gold pays no interest, yields this high raise the opportunity cost of holding it. The dollar index also rose to 102.18, near its strongest since April 2025, helped by political and fiscal uncertainty in Europe.',
          },
          {
            id: 'Ada penahan dari sisi lain. Setelah data tenaga kerja yang lemah, pasar memperkirakan sekitar 78% peluang Fed menahan suku bunga bulan ini, dan Kitco mencatat peluang kenaikan Oktober tinggal 22–24%. Minyak juga turun: Brent melemah 1,9% ke $100,32 dan WTI 1,8% ke $89,43. Hasilnya, emas bergerak datar, bukan jatuh.',
            en: 'There is support from the other side. After weak jobs data, markets price about a 78% chance the Fed holds rates this month, and Kitco notes October hike odds are down to 22–24%. Oil also fell: Brent slipped 1.9% to $100.32 and WTI 1.8% to $89.43. The result is gold moving sideways, not falling.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Selasa pagi emas di $4.134,47, turun 0,13%. Dalam sebulan emas sudah turun 6,14% dan berada sekitar $1.474 atau 26% di bawah rekor $5.608 pada Januari. Kitco menandai support di $4.101,35 dan resistance di $4.164,44 lalu $4.203,61. Selama yield bertahan di atas 5,3%, rentang ini cenderung sulit ditembus ke atas.',
            en: 'On Tuesday morning gold was at $4,134.47, down 0.13%. Over the month it has fallen 6.14% and sits about $1,474, or 26%, below the $5,608 record set in January. Kitco marks support at $4,101.35 and resistance at $4,164.44, then $4,203.61. While yields stay above 5.3%, the top of that range is hard to break.',
          },
          {
            id: 'Ujian berikutnya adalah risalah rapat FOMC September yang terbit Rabu. Lalu klaim pengangguran Kamis, sentimen konsumen Jumat, dan CPI AS 14 Oktober. Risalah yang menekankan inflasi bisa menekan emas ke $4.100; nada yang lebih sabar bisa membuka jalan ke $4.164–4.204.',
            en: 'The next test is Wednesday’s release of the September FOMC minutes. Then come jobless claims on Thursday, consumer sentiment on Friday and US CPI on October 14. Minutes that stress inflation could push gold to $4,100; a more patient tone could open the way to $4,164–4,204.',
          },
        ],
      },
      {
        heading: { id: 'Antam dan Brand Lain Hari Ini', en: 'Antam and Other Brands Today' },
        paragraphs: [
          {
            id: 'Antam 1 gram turun Rp10.000 ke Rp2.570.000 setelah sempat naik ke Rp2.580.000 kemarin. Buyback ikut turun Rp10.000 ke Rp2.376.000, jadi spreadnya tetap Rp194.000, sekitar 7,5% dari harga jual. Antam kini sekitar 19% di bawah rekornya Rp3.168.000 pada 29 Januari, koreksi yang lebih ringan daripada 26% emas dunia dalam dolar.',
            en: 'Antam’s 1-gram bar fell Rp10,000 to Rp2,570,000 after rising to Rp2,580,000 yesterday. Buyback also fell Rp10,000 to Rp2,376,000, so the spread holds at Rp194,000, about 7.5% of the selling price. Antam is now about 19% below its Rp3,168,000 record of January 29, a milder drop than global gold’s 26% in dollar terms.',
          },
          {
            id: 'Galeri24 1 gram di Rp2.513.000 dengan buyback Rp2.369.000: Rp57.000 lebih murah dari Antam dengan spread Rp144.000, sekitar 5,7%. UBS di Rp2.536.000 dengan buyback Rp2.343.000, Rp34.000 lebih murah dari Antam tetapi dengan spread Rp193.000, sekitar 7,6%. Untuk pembelian rutin, spread yang kecil berarti titik impas yang lebih cepat.',
            en: 'Galeri24’s 1-gram bar is at Rp2,513,000 with a Rp2,369,000 buyback: Rp57,000 cheaper than Antam with a Rp144,000 spread, about 5.7%. UBS is at Rp2,536,000 with a Rp2,343,000 buyback, Rp34,000 cheaper than Antam but with a Rp193,000 spread, about 7.6%. For regular buying, a smaller spread means reaching breakeven sooner.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Menunggu Risalah FOMC', en: 'Playbook: Waiting for the FOMC Minutes' },
        paragraphs: [
          {
            id: 'Skenario pertama, risalah bernada keras dan yield naik lagi: $4.101 diuji dan Antam bisa ikut turun. Skenario kedua, risalah lebih sabar dan dolar melemah: emas berpeluang ke $4.164 lalu $4.204. Skenario ketiga, pasar menunggu CPI 14 Oktober dan emas bergerak menyamping di sekitar $4.100–4.165.',
            en: 'Scenario one, hawkish minutes and higher yields: $4,101 gets tested and Antam could follow lower. Scenario two, patient minutes and a weaker dollar: gold has room toward $4,164, then $4,204. Scenario three, markets wait for October 14 CPI and gold drifts sideways around $4,100–4,165.',
          },
          {
            id: 'Bagi investor rupiah, pelemahan Antam yang lebih ringan dari emas dunia menunjukkan peran kurs sebagai bantalan. DCA dengan nominal tetap dan memperhatikan spread tetap lebih masuk akal daripada menebak hasil risalah. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam’s milder decline than global gold shows the exchange rate acting as a cushion. Fixed-amount DCA with an eye on the spread still makes more sense than guessing the minutes. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Aktivitas melambat, tetapi biaya naik paling cepat sejak 2022; selama yield bertahan di 5,31%, emas sulit naik.',
      en: 'Activity is slowing, but costs are rising at the fastest pace since 2022; while yields hold at 5.31%, gold struggles to rally.',
    },
    callout: 'rates',
    image: withBase('/article-gold-ism-prices-yields-4100-support.png'),
    publishedAt: Date.parse('2026-10-06T03:00:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold holds near $4,138 as ISM prices keep yields elevated - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-05/gold-holds-near-4138-ism-prices-keep-yields-elevated-kitco-pm-report' },
      { title: 'Kitco: Gold dips to $4,141/oz after ISM Services PMI falls to 54.9 in September', url: 'https://www.kitco.com/news/article/2026-10-05/gold-dips-4141oz-after-ism-services-pmi-falls-549-september' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Trading Economics: US Dollar Index', url: 'https://tradingeconomics.com/united-states/currency' },
      { title: 'investingLive: Week ahead: ISM services, Fed minutes and Canadian jobs lead the economic calendar', url: 'https://investinglive.com/news/week-ahead-ism-services-fed-minutes-and-canadian-jobs-lead-the-economic-calendar-be-aware/' },
      { title: 'Liputan6: Harga emas Antam 6 Oktober 2026 turun Rp10.000, cek rinciannya', url: 'https://www.liputan6.com/bisnis/read/8306794/harga-emas-antam-6-oktober-2026-turun-rp-10000-cek-rinciannya' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-week-ahead-ism-fomc-minutes-4100',
    category: 'market',
    title: {
      id: 'Pekan Penentuan Emas: ISM Jasa, Risalah FOMC, dan Ujian $4.100',
      en: 'A Deciding Week for Gold: ISM Services, FOMC Minutes and the $4,100 Test',
    },
    excerpt: {
      id: 'Emas menutup pekan di $4.140, turun 3,09%, dan survei Kitco menunjukkan analis Wall Street condong bearish. Pekan ini ISM Jasa, risalah FOMC dan dua lelang obligasi bisa menentukan apakah $4.100 bertahan. Antam tertahan di Rp2.574.000 selama akhir pekan.',
      en: 'Gold ended the week at $4,140, down 3.09%, and Kitco’s survey shows Wall Street analysts leaning bearish. This week ISM Services, the FOMC minutes and two bond auctions could decide whether $4,100 holds. Antam stays at Rp2,574,000 over the weekend.',
    },
    sections: [
      {
        heading: { id: 'Pekan Lalu dalam Angka', en: 'Last Week in Numbers' },
        paragraphs: [
          {
            id: 'Emas spot dibuka pekan lalu di $4.277,90 dan sempat menyentuh $4.280,56, tetapi ditutup Jumat di $4.140,52. Itu penurunan 3,09% dalam sepekan dan pelemahan mingguan kedua beruntun. Low pekan di $4.110,95 hanya sekitar $11 di atas $4.100, level yang banyak analis sebut sebagai garis pertahanan utama.',
            en: 'Spot gold opened last week at $4,277.90 and briefly touched $4,280.56, but closed Friday at $4,140.52. That is a 3.09% weekly drop and a second straight weekly loss. The weekly low of $4,110.95 sat only about $11 above $4,100, the level many analysts call the main line of defense.',
          },
          {
            id: 'Data tenaga kerja yang lemah, hanya 29 ribu lapangan kerja di September, sempat memangkas peluang kenaikan suku bunga Fed Oktober ke sekitar 20%. Namun Trading Economics mencatat peluang kenaikan Desember masih di atas 80%. Itulah sebabnya lonjakan Jumat tidak bertahan: pasar melihat jeda, bukan akhir dari siklus pengetatan.',
            en: 'Weak jobs data, just 29,000 jobs in September, briefly cut the odds of an October Fed hike to about 20%. But Trading Economics notes that December hike odds remain above 80%. That is why Friday’s spike did not last: markets see a pause, not the end of the tightening cycle.',
          },
        ],
      },
      {
        heading: { id: 'Sentimen Berbalik ke Arah Hati-hati', en: 'Sentiment Turns Cautious' },
        paragraphs: [
          {
            id: 'Survei mingguan Kitco menunjukkan perubahan suasana. Dari 13 analis Wall Street, 6 memperkirakan emas turun pekan ini, hanya 3 yang memperkirakan naik, dan 4 netral. Di Main Street, 85 dari 182 responden masih bullish (47%) dan 60 bearish (33%), tapi untuk pertama kali sejak akhir Juli mayoritas bullish itu hilang.',
            en: 'Kitco’s weekly survey shows a shift in mood. Of 13 Wall Street analysts, 6 expect gold to fall this week, only 3 expect a rise and 4 are neutral. On Main Street, 85 of 182 respondents are still bullish (47%) and 60 bearish (33%), but for the first time since late July that bullish majority is gone.',
          },
          {
            id: 'Pandangan analis pun terbelah. Marc Chandler dari Bannockburn melihat peluang naik ke $4.280–4.300 dan mencari kesempatan beli di Oktober sebelum musim kuat November–Januari. Sebaliknya, Kuptsikevich dari FxPro membuka peluang uji $4.000. Rentang skenario selebar ini wajar ketika pasar menunggu data.',
            en: 'Analysts are split too. Marc Chandler of Bannockburn sees room for a move to $4,280–4,300 and is looking for a buying opportunity in October before the strong November–January season. On the other side, Kuptsikevich of FxPro sees a possible test of $4,000. A scenario range this wide is normal when markets are waiting for data.',
          },
        ],
      },
      {
        heading: { id: 'Agenda Pekan Ini dan Peta Level', en: 'This Week’s Agenda and the Level Map' },
        paragraphs: [
          {
            id: 'Senin, ISM Jasa September diperkirakan 55,1 dari 55,4; komponen harga dan tenaga kerja akan lebih diperhatikan daripada angka utamanya. Rabu ada risalah rapat FOMC 15–16 September dan lelang obligasi 10 tahun, Kamis klaim pengangguran (perkiraan 200 ribu) dan lelang 30 tahun, lalu Jumat sentimen konsumen Michigan. CPI AS baru keluar 14 Oktober.',
            en: 'On Monday, September ISM Services is forecast at 55.1 from 55.4; the prices and employment components will matter more than the headline. Wednesday brings the minutes of the September 15–16 FOMC meeting and a 10-year bond auction, Thursday jobless claims (forecast 200,000) and a 30-year auction, then Friday Michigan consumer sentiment. US CPI comes on October 14.',
          },
          {
            id: 'Lelang obligasi penting karena yield 10 tahun sudah di level tertinggi sejak 2002, dan indeks dolar di 101,93 menuju kenaikan mingguan ketiga, naik 3,06% dalam sebulan. Permintaan lelang yang lemah bisa mendorong yield lebih tinggi lagi. Di grafik, $4.100 adalah support utama dengan low Juni $4.009 di bawahnya, sementara $4.200 lalu $4.280–4.300 menjadi resistance.',
            en: 'The auctions matter because the 10-year yield is already at its highest since 2002, and the dollar index at 101.93 is headed for a third weekly gain, up 3.06% over the month. Weak auction demand could push yields higher still. On the chart, $4,100 is the main support with the June low of $4,009 below it, while $4,200 and then $4,280–4,300 act as resistance.',
          },
        ],
      },
      {
        heading: { id: 'Antam Diam di Akhir Pekan, Brand Lain Bergerak', en: 'Antam Holds Over the Weekend, Other Brands Move' },
        paragraphs: [
          {
            id: 'Logam Mulia tidak memperbarui harga pada Sabtu–Minggu, jadi acuan Antam tetap Rp2.574.000 per gram dengan buyback Rp2.380.000. Spreadnya Rp194.000, sekitar 7,5% dari harga jual. Sepanjang pekan lalu, Antam turun Rp23.000 dari Rp2.597.000 pada Senin, atau sekitar 0,9%, jauh lebih kecil dari penurunan 3,09% emas dunia dalam dolar.',
            en: 'Logam Mulia does not update prices on Saturday and Sunday, so the Antam reference stays at Rp2,574,000 per gram with a Rp2,380,000 buyback. The spread is Rp194,000, about 7.5% of the selling price. Over last week, Antam fell Rp23,000 from Rp2,597,000 on Monday, about 0.9%, far less than global gold’s 3.09% drop in dollar terms.',
          },
          {
            id: 'Galeri24 justru bergerak hari ini: 1 gram turun Rp5.000 ke Rp2.506.000 dengan buyback Rp2.364.000, sehingga Rp68.000 lebih murah dari Antam dengan spread Rp142.000 atau sekitar 5,7%. UBS turun Rp5.000 ke Rp2.530.000 dengan buyback Rp2.338.000, spread Rp192.000 atau sekitar 7,6%. Di Pegadaian, Antam 1 gram dijual Rp2.613.000.',
            en: 'Galeri24 did move today: its 1-gram bar fell Rp5,000 to Rp2,506,000 with a Rp2,364,000 buyback, making it Rp68,000 cheaper than Antam with a spread of Rp142,000, about 5.7%. UBS fell Rp5,000 to Rp2,530,000 with a Rp2,338,000 buyback, a spread of Rp192,000, about 7.6%. At Pegadaian, a 1-gram Antam bar sells for Rp2,613,000.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Tiga Skenario untuk Pekan Ini', en: 'Playbook: Three Scenarios for the Week' },
        paragraphs: [
          {
            id: 'Skenario pertama, data jasa dan risalah FOMC bernada keras serta yield naik: $4.100 diuji dan $4.009 menjadi acuan berikutnya. Skenario kedua, data melunak dan lelang berjalan lancar: emas berpeluang kembali ke $4.200. Skenario ketiga, data campuran: emas bergerak menyamping menunggu CPI. Fondasi permintaan tetap ada, dengan pembelian bank sentral 289 ton di Q2 2026.',
            en: 'Scenario one, hawkish services data and FOMC minutes with rising yields: $4,100 gets tested and $4,009 becomes the next reference. Scenario two, softer data and smooth auctions: gold has room to return to $4,200. Scenario three, mixed data: gold drifts sideways ahead of CPI. The demand base remains, with central banks buying 289 tonnes in Q2 2026.',
          },
          {
            id: 'Bagi investor rupiah, harga Antam yang tertahan di akhir pekan memberi waktu untuk menyusun rencana, bukan menebak arah. DCA dengan nominal tetap dan memilih brand dengan spread kecil tetap menjadi cara paling sederhana menghadapi pekan yang penuh data. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, Antam’s weekend pause gives time to build a plan rather than guess direction. Fixed-amount DCA and choosing a brand with a small spread remain the simplest way through a data-heavy week. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pasar sudah memperhitungkan jeda di Oktober; pekan ini menguji apakah kenaikan Desember juga masih layak diperhitungkan.',
      en: 'Markets have priced a pause in October; this week tests whether a December hike still deserves to be priced too.',
    },
    callout: 'rates',
    image: withBase('/article-gold-week-ahead-ism-fomc-minutes-4100.png'),
    publishedAt: Date.parse('2026-10-04T02:55:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Wall Street on the brink of bearish majority after gold’s post-payrolls slide, Main Street abandons bullish bias', url: 'https://www.kitco.com/news/article/2026-10-02/wall-street-brink-bearish-majority-after-golds-post-payrolls-slide-main' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Trading Economics: US Dollar Index', url: 'https://tradingeconomics.com/united-states/currency' },
      { title: 'Kitco: Metals give back jobs-report bounce as oil, yields stay elevated - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-02/metals-give-back-jobs-report-bounce-oil-yields-stay-elevated-kitco-pm' },
      { title: 'investingLive: Week ahead: ISM services, Fed minutes and Canadian jobs lead the economic calendar', url: 'https://investinglive.com/news/week-ahead-ism-services-fed-minutes-and-canadian-jobs-lead-the-economic-calendar-be-aware/' },
      { title: 'Investing.com: Gold’s $4,100 test could decide whether the 2026 bull market holds', url: 'https://www.investing.com/analysis/golds-4100-test-could-decide-whether-the-2026-bull-market-holds-200688549' },
      { title: 'Kliksumut: Harga emas hari ini 4 Oktober 2026, cek harga Antam, UBS dan Galeri 24', url: 'https://kliksumut.com/harga-emas-hari-ini-4-oktober-2026-antam-turun-cek-harga-antam-ubs-dan-galeri-24/' },
      { title: 'Liputan6: Harga emas Antam sepekan turun Rp23.000', url: 'https://www.liputan6.com/bisnis/read/8305479/harga-emas-antam-sepekan-turun-rp-23000' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-weak-payrolls-bounce-fades',
    category: 'market',
    title: {
      id: 'NFP Cuma 29 Ribu, Tapi Emas Malah Ditutup Turun: Mengapa Lonjakan Itu Cepat Padam',
      en: 'Payrolls Add Just 29K, Yet Gold Closes Lower: Why the Spike Faded So Fast',
    },
    excerpt: {
      id: 'Data tenaga kerja AS jauh di bawah perkiraan dan emas sempat melonjak ke $4.223. Tapi yield dan dolar tetap kuat, sehingga emas ditutup turun ke sekitar $4.141 dan mencatat pelemahan mingguan kedua. Antam turun Rp2.000 ke Rp2.574.000, sementara buyback turun lebih dalam.',
      en: 'US jobs data came in far below forecasts and gold briefly jumped to $4,223. But yields and the dollar stayed firm, so gold closed lower near $4,141 and logged a second weekly loss. Antam fell Rp2,000 to Rp2,574,000, while buyback fell further.',
    },
    sections: [
      {
        heading: { id: 'Data Lemah, Reaksi Singkat', en: 'Weak Data, Short Reaction' },
        paragraphs: [
          {
            id: 'Laporan Non-Farm Payrolls September yang dirilis Jumat malam, 2 Oktober, menunjukkan ekonomi AS hanya menambah 29 ribu lapangan kerja, jauh di bawah konsensus sekitar 89 ribu sampai 90 ribu. Tingkat pengangguran naik ke 4,2% dari perkiraan 4,1%, dan upah per jam hanya naik 0,1% dibanding perkiraan 0,3%, atau 3,0% dalam setahun.',
            en: 'The September non-farm payrolls report released on Friday evening, October 2, showed the US economy added just 29,000 jobs, far below the consensus of about 89,000 to 90,000. Unemployment rose to 4.2% against a 4.1% forecast, and hourly pay rose only 0.1% versus the expected 0.3%, or 3.0% over the year.',
          },
          {
            id: 'Data bulan sebelumnya juga direvisi turun: Agustus menjadi 133 ribu dari 162 ribu, dan Juli menjadi 21 ribu dari 31 ribu. Emas langsung merespons. Kitco mencatat emas spot naik sekitar 1% ke $4.223 sesaat setelah rilis, karena pasar menilai pasar kerja yang melemah mengurangi alasan Fed untuk menaikkan suku bunga.',
            en: 'Earlier months were revised down too: August to 133,000 from 162,000, and July to 21,000 from 31,000. Gold reacted at once. Kitco recorded spot gold up about 1% at $4,223 shortly after the release, as markets judged that a weakening labor market reduces the Fed’s case for raising rates.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Lonjakan Itu Habis', en: 'Why the Spike Ran Out' },
        paragraphs: [
          {
            id: 'Lonjakan itu tidak bertahan sampai penutupan. Emas spot berakhir di sekitar $4.142, turun 0,83% menurut Kitco, dan Trading Economics mencatat $4.140, turun 0,90%. Penyebabnya, yield obligasi AS 10 tahun yang sempat turun kembali ke kisaran 5,25%. Sehari sebelumnya, yield 10 dan 30 tahun bahkan menyentuh level tertinggi sejak 2002.',
            en: 'The spike did not last to the close. Spot gold ended near $4,142, down 0.83% according to Kitco, and Trading Economics recorded $4,140, down 0.90%. The reason: the US 10-year Treasury yield, which had dipped, climbed back to around 5.25%. A day earlier, 10- and 30-year yields had even touched their highest levels since 2002.',
          },
          {
            id: 'Peluang kenaikan suku bunga Fed di Oktober kini sekitar 22%, jauh di bawah kisaran 70% awal pekan. Tapi pasar belum menghapus risiko kenaikan Desember: sebelum data keluar, peluangnya masih sekitar 79%. Ditambah dolar yang menguat sepanjang pekan dan Brent di $101 per barel, emas tetap menghadapi biaya peluang yang tinggi untuk aset tanpa imbal hasil.',
            en: 'Odds of an October Fed hike are now about 22%, far below the roughly 70% seen early in the week. But markets have not erased December hike risk: before the data, those odds stood near 79%. Add a dollar that firmed over the week and Brent at $101 a barrel, and gold still faces a high opportunity cost as an asset with no yield.',
          },
        ],
      },
      {
        heading: { id: 'Gambaran Besar dan Peta Level', en: 'The Big Picture and the Level Map' },
        paragraphs: [
          {
            id: 'Emas mencatat pelemahan mingguan kedua beruntun, setelah turun lebih dari 3% sepanjang pekan bahkan sebelum NFP. Dalam sebulan, emas turun 7,5%, meski masih naik 6,5% dibanding setahun lalu. Di sekitar $4.141, emas berada kira-kira 26% di bawah rekor Januari $5.608.',
            en: 'Gold logged a second straight weekly loss, having fallen more than 3% over the week even before payrolls. Over the month it is down 7.5%, though still up 6.5% from a year ago. At around $4,141, gold sits roughly 26% below its January record of $5,608.',
          },
          {
            id: 'Level teknis dari Kitco: resistance di $4.204 sampai $4.231, support di $4.150 lalu $4.111. Di bawahnya, $4.100 tetap menjadi garis pertahanan utama, dengan low Juni di $4.009. Data berikutnya yang diperhatikan pasar adalah ISM Jasa pada Senin dan inflasi CPI AS pada 14 Oktober, yang bisa kembali menggeser peluang kenaikan Desember.',
            en: 'Technical levels from Kitco: resistance at $4,204 to $4,231, support at $4,150 then $4,111. Below that, $4,100 remains the main line of defense, with the June low at $4,009. The next data markets are watching are ISM Services on Monday and US CPI inflation on October 14, which could shift December hike odds again.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Tipis, Buyback Turun Lebih Dalam', en: 'Antam Edges Down, Buyback Falls Further' },
        paragraphs: [
          {
            id: 'Antam 1 gram turun Rp2.000 ke Rp2.574.000, koreksi hari ketiga beruntun, sementara buyback turun Rp6.000 ke Rp2.380.000 per gram. Karena buyback turun lebih dalam dari harga jual, spread melebar dari Rp190.000 menjadi Rp194.000, atau sekitar 7,5% dari harga jual. Artinya, pembeli hari ini butuh kenaikan harga sedikit lebih besar untuk mencapai titik impas.',
            en: 'Antam’s 1-gram bar fell Rp2,000 to Rp2,574,000, a third straight daily drop, while buyback fell Rp6,000 to Rp2,380,000 per gram. Because buyback fell more than the selling price, the spread widened from Rp190,000 to Rp194,000, about 7.5% of the selling price. That means today’s buyers need a slightly larger price rise to break even.',
          },
          {
            id: 'Galeri24 1 gram di Rp2.511.000 dengan buyback Rp2.370.000, Rp63.000 lebih murah dari Antam dengan spread Rp141.000 atau sekitar 5,6%. Buyback Galeri24 kini hanya Rp10.000 di bawah buyback Antam. UBS di Rp2.535.000 dengan buyback Rp2.344.000, Rp39.000 lebih murah dari Antam, dengan spread Rp191.000 atau sekitar 7,5%.',
            en: 'Galeri24’s 1-gram bar is at Rp2,511,000 with a Rp2,370,000 buyback, Rp63,000 cheaper than Antam with a spread of Rp141,000, about 5.6%. Galeri24’s buyback is now just Rp10,000 below Antam’s. UBS is at Rp2,535,000 with a Rp2,344,000 buyback, Rp39,000 cheaper than Antam, with a spread of Rp191,000, about 7.5%.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Data Lemah Bukan Tiket Otomatis', en: 'Playbook: Weak Data Is Not an Automatic Ticket' },
        paragraphs: [
          {
            id: 'Pelajaran dari Jumat: data yang secara teori bagus untuk emas belum cukup selama yield dan dolar bertahan tinggi. Di sisi lain, fondasi permintaan struktural tetap ada. Bank sentral membeli 289 ton emas di Q2 2026, dan kepemilikan ETF emas bertambah 50 ton sepanjang September meski harga turun. Selama $4.100 bertahan, koreksi ini masih bisa dibaca sebagai fase konsolidasi; jika tembus, $4.009 menjadi acuan berikutnya.',
            en: 'The lesson from Friday: data that is good for gold in theory is not enough while yields and the dollar stay high. On the other hand, the structural demand base remains. Central banks bought 289 tonnes of gold in Q2 2026, and gold ETF holdings grew by 50 tonnes through September even as prices fell. As long as $4,100 holds, this correction can still be read as consolidation; if it breaks, $4,009 becomes the next reference.',
          },
          {
            id: 'Bagi investor rupiah, akhir pekan adalah waktu yang baik untuk meninjau rencana, bukan bereaksi pada satu angka. DCA dengan nominal tetap membuat Anda membeli lebih banyak gram saat harga turun, dan memilih brand dengan spread kecil mempercepat titik impas. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, the weekend is a good time to review the plan rather than react to a single number. Fixed-amount DCA buys you more grams when prices fall, and choosing a brand with a small spread reaches break-even sooner. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pasar kerja melemah, tapi yield tetap di puncak 24 tahun: selama itu bertahan, kabar baik bagi emas hanya bertahan beberapa jam.',
      en: 'The labor market is weakening, but yields sit at 24-year highs: while that holds, good news for gold lasts only a few hours.',
    },
    callout: 'rates',
    image: withBase('/article-gold-weak-payrolls-bounce-fades.png'),
    publishedAt: Date.parse('2026-10-03T02:55:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Metals give back jobs-report bounce as oil, yields stay elevated - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-02/metals-give-back-jobs-report-bounce-oil-yields-stay-elevated-kitco-pm' },
      { title: 'Kitco: Gold prices see solid bid as U.S. economy created 29k jobs in September', url: 'https://www.kitco.com/news/article/2026-10-02/gold-prices-see-sold-bid-us-economy-created-29k-jobs-september' },
      { title: 'Kitco: Gold, silver rise as weak payrolls cut Fed-hike odds - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-02/gold-silver-rise-weak-payrolls-cut-fed-hike-odds-kitco-am-report' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'MyJoyOnline: Gold slips before US payrolls data, set for second weekly loss', url: 'https://www.myjoyonline.com/gold-slips-before-us-payrolls-data-set-for-second-weekly-loss/' },
      { title: 'Investing.com: Gold’s $4,100 test could decide whether the 2026 bull market holds', url: 'https://www.investing.com/analysis/golds-4100-test-could-decide-whether-the-2026-bull-market-holds-200688549' },
      { title: 'Periskop: Harga emas Antam hari ini turun Rp2.000 jadi Rp2,574 juta per gram', url: 'https://periskop.id/investasi/20261003/harga-emas-antam-turun-rp2-574-juta-per-gram' },
      { title: 'CNBC Indonesia: Harga emas Antam Logam Mulia hari ini turun jadi segini', url: 'https://www.cnbcindonesia.com/research/20261003090620-128-773026/harga-emas-antam-logam-mulia-hari-ini-turun-jadi-segini' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-input-prices-payrolls-4200-ceiling',
    category: 'market',
    title: {
      id: 'Harga Input Melonjak, Emas Tertahan di Bawah $4.200: Semua Mata ke NFP Malam Ini',
      en: 'Input Prices Jump, Gold Stalls Below $4,200: All Eyes on Tonight’s Payrolls',
    },
    excerpt: {
      id: 'Klaim pengangguran AS turun ke 197 ribu dan indeks harga input ISM melonjak ke 77,9. Emas naik tipis ke sekitar $4.186 tapi belum mampu menembus $4.200. Antam justru turun Rp5.000 ke Rp2.576.000. Inilah peta level dan skenario jelang Non-Farm Payrolls.',
      en: 'US jobless claims fell to 197K and the ISM prices-paid index jumped to 77.9. Gold edged up to about $4,186 but has yet to break $4,200. Antam instead fell Rp5,000 to Rp2,576,000. Here is the map of levels and scenarios ahead of non-farm payrolls.',
    },
    sections: [
      {
        heading: { id: 'Kamis yang Tenang di Permukaan', en: 'A Quiet Thursday on the Surface' },
        paragraphs: [
          {
            id: 'Setelah gejolak PCE hari Rabu, emas spot menutup Kamis, 1 Oktober, hanya naik 0,10% di $4.159. Di balik angka yang datar itu, harga sempat naik ke $4.181 pagi hari, lalu turun ke titik terendah $4.139 setelah rilis ISM, sebelum kembali ke kisaran awal. Pagi ini, Jumat 2 Oktober, Trading Economics mencatat emas di sekitar $4.186, naik 0,19%.',
            en: 'After Wednesday’s PCE swings, spot gold closed Thursday, October 1, up just 0.10% at $4,159. Behind that flat figure, the price climbed to $4,181 in the morning, then dropped to a $4,139 low after the ISM release before returning to where it started. This Friday, October 2, Trading Economics shows gold near $4,186, up 0.19%.',
          },
          {
            id: 'Dua data menjelaskan tarik-ulur itu. Klaim pengangguran awal turun ke 197 ribu, di bawah perkiraan 201 ribu, tanda PHK masih rendah. ISM Manufaktur September turun tipis ke 54,5 dari 54,6, di bawah konsensus 55. Tapi angka yang paling diperhatikan adalah indeks harga input, yang melonjak ke 77,9 dari 71,1.',
            en: 'Two releases explain the tug-of-war. Initial jobless claims fell to 197,000, below the 201,000 forecast, a sign layoffs remain low. September ISM Manufacturing slipped to 54.5 from 54.6, below the 55 consensus. But the number that drew the most attention was the prices-paid index, which jumped to 77.9 from 71.1.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Harga Input Penting bagi Emas', en: 'Why Input Prices Matter for Gold' },
        paragraphs: [
          {
            id: 'Indeks harga input mengukur biaya yang dibayar pabrik untuk bahan baku. Lonjakan hampir 7 poin dalam sebulan berarti tekanan biaya belum reda, dan biaya itu cepat atau lambat bisa diteruskan ke konsumen. Ini melemahkan kabar baik dari PCE inti kemarin, karena pasar kembali bertanya apakah inflasi benar-benar sudah turun.',
            en: 'The prices-paid index measures what factories pay for inputs. A jump of nearly 7 points in a month means cost pressure has not eased, and those costs can sooner or later be passed on to consumers. That undercuts the good news from Wednesday’s core PCE, because markets are again asking whether inflation is really falling.',
          },
          {
            id: 'Peluang kenaikan suku bunga Fed di Oktober kini sekitar 37%, jauh di bawah kisaran 70% awal pekan. Namun yield obligasi AS 10 tahun bertahan di kisaran 5,30%, indeks dolar sempat ditutup di 101,45, tertinggi sejak akhir Juli, dan minyak Brent bergerak di sekitar $100 per barel karena ketegangan AS-Iran. Selama tiga beban ini bertahan, ruang naik emas tetap sempit.',
            en: 'Odds of an October Fed hike are now about 37%, far below the roughly 70% seen early in the week. Yet the US 10-year Treasury yield holds around 5.30%, the dollar index closed at 101.45, its highest since late July, and Brent crude trades around $100 a barrel on US-Iran tensions. As long as these three weights stay in place, gold’s upside remains narrow.',
          },
        ],
      },
      {
        heading: { id: 'Peta Level Jelang NFP', en: 'The Level Map Ahead of Payrolls' },
        paragraphs: [
          {
            id: 'Gambaran besarnya: emas turun 6,4% dalam sebulan dan menuju pelemahan mingguan kedua beruntun, meski masih naik 7,7% dibanding setahun lalu dan sekitar 25% di bawah rekor Januari di kisaran $5.590 sampai $5.608. September sendiri ditutup dengan penurunan 6,7%, walau kuartal ketiga secara keseluruhan masih naik 3,7%.',
            en: 'The big picture: gold is down 6.4% over the month and heading for a second straight weekly loss, though it is still up 7.7% from a year ago and about 25% below its January record in the $5,590 to $5,608 range. September alone ended with a 6.7% drop, although the third quarter as a whole still rose 3.7%.',
          },
          {
            id: 'Level teknis dari Kitco: resistance di $4.190 sampai $4.211, support di $4.160 lalu $4.112. Di bawahnya, $4.100 dan $4.000 tetap menjadi garis pertahanan utama. Penentunya adalah Non-Farm Payrolls September malam ini pukul 19.30 WIB, dengan konsensus sekitar 90 ribu. Angka jauh di atas itu berisiko mendorong yield dan dolar; angka lemah bisa membuka jalan menembus $4.200.',
            en: 'Technical levels from Kitco: resistance at $4,190 to $4,211, support at $4,160 then $4,112. Below that, $4,100 and $4,000 remain the main lines of defense. The decider is September non-farm payrolls tonight at 19:30 WIB, with consensus near 90,000. A print well above that risks lifting yields and the dollar; a weak one could open the way through $4,200.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun Saat Emas Dunia Naik', en: 'Antam Falls While World Gold Rises' },
        paragraphs: [
          {
            id: 'Di dalam negeri, arah harga berlawanan dengan pasar global. Antam 1 gram turun Rp5.000 ke Rp2.576.000, koreksi hari kedua beruntun, dan buyback ikut turun Rp5.000 ke Rp2.386.000 per gram. Spread tetap Rp190.000 atau sekitar 7,4% dari harga jual. Bloomberg Technoz mencatat penurunan ini terjadi justru saat emas dunia menguat, karena harga Antam disesuaikan harian dan tidak selalu mengikuti spot secara langsung.',
            en: 'At home, prices moved against the global market. Antam’s 1-gram bar fell Rp5,000 to Rp2,576,000, a second straight daily drop, and buyback also fell Rp5,000 to Rp2,386,000 per gram. The spread held at Rp190,000, about 7.4% of the selling price. Bloomberg Technoz noted the drop came even as world gold strengthened, because Antam prices are adjusted daily and do not always track spot directly.',
          },
          {
            id: 'Brand lain turun lebih dalam. Galeri24 1 gram turun Rp16.000 ke Rp2.511.000 dengan buyback Rp2.370.000, kini Rp65.000 lebih murah dari Antam dengan spread sekitar 5,6%. UBS turun Rp17.000 ke Rp2.535.000 dengan buyback Rp2.344.000, spread sekitar 7,5%. Untuk tabungan jangka panjang, spread yang lebih kecil berarti titik impas yang lebih cepat tercapai.',
            en: 'Other brands fell further. Galeri24’s 1-gram bar dropped Rp16,000 to Rp2,511,000 with a Rp2,370,000 buyback, now Rp65,000 cheaper than Antam with a spread of about 5.6%. UBS fell Rp17,000 to Rp2,535,000 with a Rp2,344,000 buyback, a spread of about 7.5%. For long-term saving, a smaller spread means reaching break-even sooner.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Biarkan Data yang Bicara', en: 'Playbook: Let the Data Speak' },
        paragraphs: [
          {
            id: 'Fondasi permintaan struktural belum goyah. Bank sentral membeli 289 ton emas di Q2 2026, dan kepemilikan ETF emas bertambah 50 ton sepanjang September meski harga turun. Permintaan inilah yang menahan koreksi agar tidak berubah menjadi aksi jual panik saat yield dan dolar menekan.',
            en: 'The structural demand base has not wavered. Central banks bought 289 tonnes of gold in Q2 2026, and gold ETF holdings grew by 50 tonnes through September even as prices fell. This demand is what keeps the correction from turning into panic selling while yields and the dollar press down.',
          },
          {
            id: 'Bagi investor rupiah, NFP malam ini bisa menggerakkan emas beberapa puluh dolar dalam hitungan menit, dan harga Antam baru menyesuaikan besok pagi. Menebak satu angka bukan strategi. DCA dengan nominal tetap, ditambah memilih brand dengan spread terkecil, membuat hasil Anda tidak bergantung pada satu malam. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, tonight’s payrolls can move gold by tens of dollars in minutes, and Antam prices only adjust the next morning. Guessing one number is not a strategy. Fixed-amount DCA, plus choosing the brand with the smallest spread, keeps your results from hinging on a single night. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pabrik membayar lebih mahal, pasar kerja tetap kuat: selama dua hal ini bertahan, $4.200 akan tetap menjadi atap bagi emas.',
      en: 'Factories paying more, a labor market still strong: as long as both hold, $4,200 will stay a ceiling for gold.',
    },
    callout: 'compare',
    image: withBase('/article-gold-input-prices-payrolls.png'),
    publishedAt: Date.parse('2026-10-02T08:05:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold holds firm despite elevated yields as Fed bets soften - Kitco PM Report', url: 'https://www.kitco.com/news/article/2026-10-01/gold-holds-firm-despite-elevated-yields-fed-bets-soften-kitco-pm-report' },
      { title: 'Kitco: Gold price at $4,158/oz after ISM Manufacturing PMI dips to 54.5, prices shoot higher', url: 'https://www.kitco.com/news/article/2026-10-01/gold-price-4158oz-after-ism-manufacturing-pmi-dips-545-prices-shoot-higher' },
      { title: 'Kitco: Gold, silver rise as jobless claims temper PCE-driven Fed repricing - Kitco AM Report', url: 'https://www.kitco.com/news/article/2026-10-01/gold-silver-rise-jobless-claims-temper-pce-driven-fed-repricing-kitco-am' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Rio Times: Gold price slips to US$4,156 as yields erase PCE lift', url: 'https://www.riotimesonline.com/gold-silver-precious-metals-thursday-october-1-2026/' },
      { title: 'Investing.com: Gold’s $4,100 test could decide whether the 2026 bull market holds', url: 'https://www.investing.com/analysis/golds-4100-test-could-decide-whether-the-2026-bull-market-holds-200688549' },
      { title: 'Bloomberg Technoz: Harga emas Antam malah turun saat emas dunia naik', url: 'https://www.bloombergtechnoz.com/detail-news/123415/harga-emas-antam-malah-turun-saat-emas-dunia-naik' },
      { title: 'Suara.com: Harga emas Antam anjlok lagi dibanderol Rp2.386.000/gram', url: 'https://www.suara.com/bisnis/2026/10/02/102143/buruan-beli-harga-emas-antam-anjlok-lagi-dibanderol-rp2386000gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-mixed-data-4100-test',
    category: 'market',
    title: {
      id: 'PCE Lunak, Emas Tetap Loyo: Data AS Campur Aduk dan Ujian $4.100 Jelang NFP',
      en: 'Soft PCE, Sluggish Gold: Mixed US Data and the $4,100 Test Ahead of Payrolls',
    },
    excerpt: {
      id: 'Inflasi PCE inti Agustus lebih jinak dari perkiraan, tapi PDB Q2 direvisi naik ke 2,2% dan ADP mencetak 90 ribu. Emas sempat melonjak ke $4.213 lalu memudar ke $4.150-an. Antam ikut turun Rp14.000 ke Rp2.581.000. Inilah yang membuat kabar baik belum cukup bagi emas.',
      en: 'August core PCE came in softer than expected, but Q2 GDP was revised up to 2.2% and ADP printed 90K. Gold spiked to $4,213, then faded to the $4,150s. Antam fell Rp14,000 to Rp2,581,000. Here is why good news is not yet enough for gold.',
    },
    sections: [
      {
        heading: { id: 'Hari Data yang Saling Bertabrakan', en: 'A Day of Colliding Data' },
        paragraphs: [
          {
            id: 'Rabu, 30 September, pasar menerima tiga rilis besar yang menunjuk ke arah berbeda. PCE inti Agustus, ukuran inflasi favorit The Fed, hanya naik 0,2% secara bulanan dan 3,0% tahunan, di bawah konsensus 0,3% dan 3,3%. PCE utama naik 3,4% tahunan, juga di bawah perkiraan 3,7%. Dari sisi inflasi, ini kabar yang ditunggu pemegang emas.',
            en: 'On Wednesday, September 30, markets received three major releases pointing in different directions. August core PCE, the Fed’s preferred inflation gauge, rose just 0.2% month-on-month and 3.0% year-on-year, below consensus of 0.3% and 3.3%. Headline PCE rose 3.4% year-on-year, also below the 3.7% forecast. On inflation alone, this was the news gold holders were waiting for.',
          },
          {
            id: 'Namun sisi pertumbuhan justru kuat. Estimasi ketiga PDB Q2 direvisi naik ke 2,2% dari 1,5%, dan ADP mencatat sektor swasta menambah 90 ribu pekerjaan di September, di atas perkiraan 70 ribu dan jauh dari 36 ribu bulan sebelumnya. Emas spot sempat melesat ke $4.213 saat PCE keluar, lalu memudar sepanjang sore. Pagi ini, Kamis 1 Oktober, harga berada di sekitar $4.152 menurut Bloomberg Technoz.',
            en: 'The growth side, however, was strong. The third Q2 GDP estimate was revised up to 2.2% from 1.5%, and ADP reported that the private sector added 90,000 jobs in September, above the 70,000 forecast and far above the prior month’s 36,000. Spot gold briefly jumped to $4,213 when PCE hit, then faded through the afternoon. This Thursday morning, October 1, it was near $4,152 according to Bloomberg Technoz.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Kabar Baik Belum Cukup', en: 'Why Good News Is Not Enough Yet' },
        paragraphs: [
          {
            id: 'PCE yang lunak memang menurunkan peluang kenaikan suku bunga Fed di Oktober ke sekitar 38% dari 51%. Tapi pasar tidak hanya membaca inflasi. Ekonomi yang tumbuh 2,2% dan pasar kerja yang kembali menggeliat memberi The Fed alasan untuk tetap waspada. Pengamat yang dikutip Kitco menyebutnya pesan campur aduk: pertumbuhan solid, tapi inflasi masih di atas 3%.',
            en: 'The soft PCE did cut the odds of an October Fed hike to about 38% from 51%. But markets read more than inflation. An economy growing 2.2% and a labor market picking up again give the Fed reason to stay vigilant. Commentators quoted by Kitco called it a mixed message: solid growth, but inflation still above 3%.',
          },
          {
            id: 'Beban terbesar emas adalah yield. Obligasi AS 10 tahun berada di 5,22%, tertinggi sejak Juli 2007. Artinya setiap $1.000 di obligasi menghasilkan $52,20 per tahun, sementara emas tidak memberi bunga sama sekali. Ditambah harga minyak yang tetap tinggi karena negosiasi AS-Iran belum menemui titik terang, inflasi berbasis energi terus menahan harapan pelonggaran.',
            en: 'Gold’s biggest burden is yields. The US 10-year Treasury sits at 5.22%, the highest since July 2007. That means every $1,000 in bonds earns $52.20 a year, while gold pays no interest at all. Add oil prices that stay elevated because US-Iran talks have made little progress, and energy-driven inflation keeps holding back hopes of easing.',
          },
        ],
      },
      {
        heading: { id: 'Ujian $4.100 dan Garis Merah $4.000', en: 'The $4,100 Test and the $4,000 Red Line' },
        paragraphs: [
          {
            id: 'Konteks besarnya tidak boleh dilupakan. Emas mencetak rekor di kisaran $5.590 sampai $5.608 pada Januari 2026, dan kini sekitar 26% di bawahnya. Dalam sebulan terakhir harga turun lebih dari 5%, meski masih sekitar 8% lebih tinggi dibanding setahun lalu. Ini koreksi dalam di dalam tren naik jangka panjang, bukan sekadar goyangan harian.',
            en: 'The bigger context must not be forgotten. Gold set a record in the $5,590 to $5,608 range in January 2026 and now sits about 26% below it. Over the past month the price has fallen more than 5%, though it is still about 8% higher than a year ago. This is a deep correction inside a long-term uptrend, not just a daily wobble.',
          },
          {
            id: 'Level yang diawasi pasar jelas. Support pertama di $4.100, lalu $4.000 yang dekat dengan titik terendah 25 Juni di $4.009. Penembusan bertahan di bawah $4.000 akan membentuk lower low dan menandai koreksi 2026 berubah menjadi fase bearish yang lebih dalam. Di atas, $4.300 menjadi resistance. Penentunya datang cepat: ISM Manufaktur dan klaim pengangguran hari ini, lalu Non-Farm Payrolls hari Jumat.',
            en: 'The levels markets are watching are clear. First support is $4,100, then $4,000, close to the June 25 low of $4,009. A sustained break below $4,000 would form a lower low and signal that the 2026 correction is turning into a deeper bearish phase. Above, $4,300 is resistance. The deciders come quickly: ISM Manufacturing and jobless claims today, then non-farm payrolls on Friday.',
          },
        ],
      },
      {
        heading: { id: 'Antam Turun, Brand Lain Lebih Murah', en: 'Antam Slips, Other Brands Are Cheaper' },
        paragraphs: [
          {
            id: 'Di dalam negeri, Antam membuka Oktober dengan koreksi. Harga 1 gram turun Rp14.000 ke Rp2.581.000, hampir menghapus kenaikan Rp15.000 kemarin. Buyback ikut turun Rp14.000 ke Rp2.391.000 per gram, sehingga spread tetap Rp190.000 atau sekitar 7,4% dari harga jual. Membeli lalu langsung menjual kembali masih berarti rugi lebih dari 7% sebelum biaya lain.',
            en: 'At home, Antam opened October with a correction. The 1-gram price fell Rp14,000 to Rp2,581,000, nearly erasing yesterday’s Rp15,000 gain. Buyback also fell Rp14,000 to Rp2,391,000 per gram, so the spread held at Rp190,000, about 7.4% of the selling price. Buying and selling straight back still means losing more than 7% before other costs.',
          },
          {
            id: 'Perbandingan brand memberi pilihan. Galeri24 1 gram dijual Rp2.527.000 dengan buyback Rp2.374.000, atau Rp54.000 lebih murah dari Antam dengan spread sekitar 6,1%. UBS dijual Rp2.552.000 dengan buyback Rp2.348.000, spread sekitar 8,0%. Untuk tabungan jangka panjang, selisih harga beli dan spread layak dibandingkan sebelum memilih brand.',
            en: 'The brand comparison offers choices. Galeri24’s 1-gram bar sells for Rp2,527,000 with a Rp2,374,000 buyback, Rp54,000 cheaper than Antam with a spread of about 6.1%. UBS sells for Rp2,552,000 with a Rp2,348,000 buyback, a spread of about 8.0%. For long-term saving, the purchase price and spread are worth comparing before choosing a brand.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: Tunggu Data, Tetap Disiplin', en: 'Playbook: Await the Data, Stay Disciplined' },
        paragraphs: [
          {
            id: 'Fondasi struktural emas belum berubah. Bank sentral membeli rekor 289 ton di Q2 2026, dan kepemilikan ETF emas bertambah 50 ton sepanjang September meski harga turun. Permintaan inilah yang menjadi bantal ketika yield dan dolar menekan dari atas.',
            en: 'Gold’s structural foundation has not changed. Central banks bought a record 289 tonnes in Q2 2026, and gold ETF holdings grew by 50 tonnes through September even as prices fell. This demand is the cushion when yields and the dollar press from above.',
          },
          {
            id: 'Bagi investor rupiah, minggu ini bukan waktu untuk menebak arah lewat satu transaksi besar. DCA dengan nominal tetap tetap paling masuk akal: jika NFP lemah dan emas memantul, Anda sudah punya posisi; jika NFP kuat dan $4.100 jebol, pembelian berikutnya lebih murah. Artikel ini analisis edukatif, bukan nasihat keuangan personal. Sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'For rupiah investors, this week is not the time to bet on direction with one large purchase. Fixed-amount DCA still makes the most sense: if payrolls disappoint and gold bounces, you already hold a position; if payrolls are strong and $4,100 breaks, your next purchase is cheaper. This article is educational analysis, not personalized financial advice. Tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Inflasi yang melunak tidak cukup selama yield bertahan di level tertinggi sejak 2007: emas butuh data yang dingin di semua lini, bukan hanya satu.',
      en: 'Softer inflation is not enough while yields hold at their highest since 2007: gold needs cool data across the board, not just one print.',
    },
    callout: 'rates',
    image: withBase('/article-mixed-data.png'),
    publishedAt: Date.parse('2026-10-01T03:30:00Z'),
    readMinutes: 6,
    author: TEAM,
    sources: [
      { title: 'Kitco: Gold price rockets to session highs as US economy rises 2.2% in Q2, PCE inflation rises 0.2% in August', url: 'https://www.kitco.com/news/article/2026-09-30/gold-price-rockets-session-highs-us-economy-rises-22-q2-pce-inflation-rises' },
      { title: 'IndexBox: ADP private employers add 90,000 jobs in September, beating expectations', url: 'https://www.indexbox.io/blog/adp-private-employers-add-90000-jobs-in-september-beating-expectations/' },
      { title: 'Trading Economics: Gold price', url: 'https://tradingeconomics.com/commodity/gold' },
      { title: 'Investing.com: Gold’s $4,100 test could decide whether the 2026 bull market holds', url: 'https://www.investing.com/analysis/golds-4100-test-could-decide-whether-the-2026-bull-market-holds-200688549' },
      { title: 'Gold Stock Canada: Post-market summary for precious metals, September 30, 2026', url: 'https://goldstockcanada.com/news/post-market-summary-for-precious-metals-september-30-2026-3313' },
      { title: 'Bloomberg Technoz: Harga emas Antam awali Oktober dengan koreksi', url: 'https://www.bloombergtechnoz.com/detail-news/123244/harga-emas-antam-awali-oktober-dengan-koreksi' },
      { title: 'Suara.com: Harga emas Antam merosot jadi Rp2.581.000/gram', url: 'https://www.suara.com/bisnis/2026/10/01/095801/kesempatan-beli-harga-emas-antam-merosot-jadi-rp2581000gram' },
      { title: 'Galeri 24: Harga emas hari ini', url: 'https://galeri24.co.id/harga-emas/' },
    ],
  },
  {
    slug: 'gold-rebound-triple-data',
    category: 'market',
    title: {
      id: 'Emas Rebound 1,6% ke $4.180: Titik Balik atau Jebakan? Triple Data AS Hari Ini Penentunya',
      en: 'Gold Rebounds 1.6% to $4,180: Turning Point or Trap? Today\u2019s US Data Triple-Header Decides',
    },
    excerpt: {
      id: 'Setelah crash 4%, emas memantul dua hari beruntun ke $4.180,54 dengan futures di $4.212. Tapi harga masih di bawah EMA50 dan RSI sudah overbought. Triple data AS hari ini — ADP, PDB Q2, dan PCE — menentukan apakah ini titik balik atau dead cat bounce.',
      en: 'After a 4% crash, gold has bounced two days straight to $4,180.54 with futures at $4,212. But price remains below the 50-day EMA and RSI is already overbought. Today\u2019s US data triple-header — ADP, Q2 GDP, and PCE — decides whether this is a turning point or a dead cat bounce.',
    },
    sections: [
      {
        heading: { id: 'Tiga Hari yang Menguji Nyali', en: 'Three Days That Tested Nerves' },
        paragraphs: [
          {
            id: 'Kronologinya cepat dan brutal. Senin, 28 September, emas spot crash sekitar 4% hingga menyentuh $4.139,69 — kejatuhan harian terdalam dalam berbulan-bulan. Selasa, tekanan mereda dan harga rebound 0,7% ke $4.142,89. Rabu pagi ini, 30 September, pantulan berlanjut sekitar 1,6% ke $4.180,54, dengan futures naik 0,8% ke $4.212,01.',
            en: 'The sequence was fast and brutal. On Monday, September 28, spot gold crashed around 4% to touch $4,139.69 — the deepest daily drop in months. On Tuesday, pressure eased and price rebounded 0.7% to $4,142.89. This Wednesday morning, September 30, the bounce extended roughly 1.6% to $4,180.54, with futures up 0.8% at $4,212.01.',
          },
          {
            id: 'Pemicunya bukan berita emas, melainkan pasar energi: harga minyak yang turun meredakan kekhawatiran inflasi dan sedikit mengendurkan ekspektasi kenaikan suku bunga Fed. Masalahnya, bantalan ini rapuh — yield obligasi tetap tinggi, sehingga rebound berjalan di atas fondasi yang belum benar-benar membaik.',
            en: 'The trigger was not gold news but the energy market: falling oil prices eased inflation worries and slightly loosened expectations of a Fed rate hike. The problem is that this cushion is fragile — bond yields remain high, so the rebound is running on a foundation that has not truly improved.',
          },
        ],
      },
      {
        heading: { id: 'Mengapa Rebound Ini Belum Aman', en: 'Why This Rebound Is Not Safe Yet' },
        paragraphs: [
          {
            id: 'Secara teknikal, tren jangka pendek masih bearish. Harga masih berada di bawah EMA50, dan RSI intraday justru sudah overbought setelah dua hari memantul — kombinasi yang membuat rebound rawan kehilangan momentum tepat saat ritel mulai berani masuk. Level yang perlu diawasi: support $4.157, lalu $4.100, dan terakhir $4.000; resistance $4.313 lalu $4.400.',
            en: 'Technically, the short-term trend is still bearish. Price remains below the 50-day EMA, and intraday RSI is already overbought after two days of bouncing — a combination that makes the rebound prone to losing momentum just as retail traders get brave. Levels to watch: support at $4,157, then $4,100, and finally $4,000; resistance at $4,313 then $4,400.',
          },
          {
            id: 'Latar makronya juga belum berubah. DXY bertengger di sekitar 101,40 — tertinggi sejak Juli. Yield 10-tahun AS menembus di atas 5% ke 5,106%, level tertinggi sejak 2007, dan peluang kenaikan Fed Oktober sempat menyentuh 70,9% pekan lalu. Tak heran para strategis menegaskan: pandangan bearish baru batal jika emas mampu ditutup di atas $4.400 — jauh dari harga sekarang.',
            en: 'The macro backdrop has not changed either. The DXY sits around 101.40 — its highest since July. The 10-year US yield broke above 5% to 5.106%, the highest since 2007, and odds of an October Fed hike touched 70.9% last week. No wonder strategists insist: the bearish view is only invalidated on a close above $4,400 — a long way from current prices.',
          },
        ],
      },
      {
        heading: { id: 'Triple Data Hari Ini: ADP, PDB, PCE', en: 'Today\u2019s Triple-Header: ADP, GDP, PCE' },
        paragraphs: [
          {
            id: 'Rabu ini pasar menghadapi tiga rilis sekaligus. ADP September (sebelumnya hanya 38 ribu, terlemah sejak Januari) menguji seberapa cepat pasar tenaga kerja mendingin. Estimasi ketiga PDB Q2 (sebelumnya 1,5%) memastikan apakah ekonomi benar-benar melambat. Dan PCE Agustus (sebelumnya 3,7%, core 3,3%) menjadi ukuran inflasi favorit The Fed menjelang keputusan Oktober.',
            en: 'This Wednesday, markets face three releases at once. September ADP (previously just 38K, the weakest since January) tests how fast the labor market is cooling. The third Q2 GDP estimate (previously 1.5%) confirms whether the economy is truly slowing. And August PCE (previously 3.7%, core 3.3%) is the Fed\u2019s preferred inflation gauge ahead of the October decision.',
          },
          {
            id: 'Skenarionya dua arah dan tegas. Jika data panas — ADP kuat, PDB direvisi naik, PCE lengket — ekspektasi kenaikan Oktober menguat, dolar dan yield naik, dan emas berisiko menembus $4.157 menuju $4.100 lalu $4.000. Jika data dingin, rebound bisa berlanjut ke resistance $4.313, bahkan menguji $4.400. Dan ini belum final: besok ada jobless claims dan PMI, lalu Jumat NFP (sebelumnya 162 ribu, unemployment 4,1%).',
            en: 'The scenarios are two-sided and clear-cut. If data runs hot — strong ADP, an upward GDP revision, sticky PCE — October hike expectations firm up, the dollar and yields rise, and gold risks breaking $4,157 toward $4,100 then $4,000. If data runs cold, the rebound could extend to $4,313 resistance, even testing $4,400. And this is not the finale: jobless claims and PMI land tomorrow, then Friday\u2019s NFP (previously 162K, unemployment 4.1%).',
          },
        ],
      },
      {
        heading: { id: 'Antam Ikut Memantul', en: 'Antam Bounces Along' },
        paragraphs: [
          {
            id: 'Harga dasar Antam 1 gram naik Rp15.000 ke Rp2.595.000 pada Rabu pagi — rebound tepat sehari setelah mencetak Rp2.580.000, level terendah sejak 9 Januari 2026. Harga buyback ikut naik Rp30.000 ke Rp2.405.000 per gram, sehingga spread jual–buyback mengecil ke Rp190.000 dari Rp205.000 kemarin — biaya transaksi sedikit lebih bersahabat.',
            en: 'Antam\u2019s 1-gram base price rose Rp15,000 to Rp2,595,000 on Wednesday morning — a rebound just one day after printing Rp2,580,000, its lowest since January 9, 2026. The buyback price also climbed Rp30,000 to Rp2,405,000 per gram, narrowing the sell–buyback spread to Rp190,000 from Rp205,000 yesterday — transaction costs just got a bit friendlier.',
          },
          {
            id: 'Faktor kurs masih bekerja dua arah. Rupiah bertahan di kisaran Rp17.942–18.000 per dolar, menahan penurunan harga emas versi rupiah agar lebih dangkal dari versi dolar. Bagi pemegang IDR ini bantal; tapi ingat, jika rupiah menguat saat harga dunia masih tertekan, diskon domestik bisa muncul lagi.',
            en: 'The exchange-rate factor still cuts both ways. The rupiah is holding around Rp17,942–18,000 per dollar, keeping the rupiah-denominated gold decline shallower than the dollar one. For IDR holders this is a cushion; but remember, if the rupiah strengthens while world prices stay under pressure, a domestic discount can reappear.',
          },
        ],
      },
      {
        heading: { id: 'Playbook: DCA, Bukan All-In', en: 'Playbook: DCA, Not All-In' },
        paragraphs: [
          {
            id: 'Bantal struktural emas tidak hilang karena satu minggu yang buruk. Bank sentral global membeli 289 ton di Q2 2026 — rekor kuartalan, naik 62% year-on-year. Goldman Sachs mempertahankan target $4.650 untuk akhir 2026, dan proyeksi 12 bulan Trading Economics berada di $4.705. Rebound dua hari ini bisa jadi awal pemulihan, bisa jadi jebakan — pasar sendiri belum tahu sebelum data keluar.',
            en: 'Gold\u2019s structural cushion did not vanish because of one bad week. Global central banks bought 289 tonnes in Q2 2026 — a quarterly record, up 62% year-on-year. Goldman Sachs holds its $4,650 target for end-2026, and Trading Economics\u2019 12-month projection sits at $4,705. This two-day rebound could be the start of a recovery or a trap — the market itself will not know until the data lands.',
          },
          {
            id: 'Karena itu strategi paling rasional tetap sama: DCA terjadwal dengan nominal tetap, bukan all-in menebak titik balik. Jika triple data hari ini dingin, Anda sudah punya posisi; jika panas dan harga menembus $4.100, pembelian berikutnya justru lebih murah. Artikel ini analisis edukatif, bukan nasihat keuangan personal — sesuaikan dengan profil risiko dan horizon Anda.',
            en: 'That is why the most rational strategy stays the same: scheduled DCA with a fixed amount, not all-in bets on a turning point. If today\u2019s triple-header runs cold, you already hold a position; if it runs hot and price breaks $4,100, your next purchase simply gets cheaper. This article is educational analysis, not personalized financial advice — tailor it to your own risk profile and horizon.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Rebound dua hari bukan titik balik sampai data membuktikannya — pasar yang overbought di bawah EMA50 adalah pasar yang rawan jebakan.',
      en: 'A two-day rebound is not a turning point until the data proves it — an overbought market below the 50-day EMA is a market prone to traps.',
    },
    callout: 'rates',
    image: withBase('/article-rebound-data.png'),
    publishedAt: Date.parse('2026-09-30T03:30:00Z'),
    readMinutes: 6,
    author: TEAM,
  },
  {
    slug: 'antam-terendah-rupiah-18000',
    category: 'market',
    title: {
      id: 'Antam Sentuh Rp2,58 Juta — Terendah Sejak Januari. Saatnya Akumulasi?',
      en: 'Antam Hits Rp2.58M — Lowest Since January. Time to Accumulate?',
    },
    excerpt: {
      id: 'Harga Antam turun Rp17.000 ke Rp2.580.000 per gram — terendah sejak 9 Januari 2026 dan 18,6% di bawah rekor. Kabar baiknya: rupiah yang mendekati Rp18.000 menahan penurunan versi rupiah lebih dangkal. Begini cara membacanya.',
      en: 'Antam fell Rp17,000 to Rp2,580,000 per gram — the lowest since January 9, 2026 and 18.6% below its record. The silver lining: a rupiah nearing Rp18,000 keeps the rupiah-denominated decline shallower. Here is how to read it.',
    },
    sections: [
      {
        heading: { id: 'Apa yang Terjadi Hari Ini', en: 'What Happened Today' },
        paragraphs: [
          {
            id: 'Selasa pagi, 29 September 2026, harga dasar emas Antam 1 gram resmi turun Rp17.000 ke Rp2.580.000 — meneruskan penurunan dari Rp2.613.000 (26 Sep) dan Rp2.597.000 (28 Sep). Ini adalah level terendah Antam sejak 9 Januari 2026, dan berarti harga kini terpangkas 18,6% dari rekor tertinggi sepanjang masa Rp3.168.000 yang tercetak 29 Januari lalu.',
            en: 'On Tuesday morning, September 29, 2026, Antam\u2019s 1-gram base price officially fell Rp17,000 to Rp2,580,000 — extending the slide from Rp2,613,000 (Sep 26) and Rp2,597,000 (Sep 28). This is Antam\u2019s lowest level since January 9, 2026, and means the price is now 18.6% below its all-time high of Rp3,168,000 set on January 29.',
          },
          {
            id: 'Yang tak kalah penting: harga buyback ikut anjlok Rp47.000 ke Rp2.375.000. Galeri24 bernasib serupa — turun Rp22.000 ke Rp2.527.000 per gram dengan buyback Rp2.379.000. Koreksi ini bukan fenomena satu merek, melainkan penyesuaian seluruh pasar emas fisik domestik terhadap jatuhnya harga dunia.',
            en: 'Just as important: the buyback price plunged Rp47,000 to Rp2,375,000. Galeri24 fared similarly — down Rp22,000 to Rp2,527,000 per gram with a buyback of Rp2,379,000. This correction is not a single-brand phenomenon but a market-wide adjustment of domestic physical gold to falling global prices.',
          },
        ],
      },
      {
        heading: { id: 'Dua Mesin Penurunan — Satu Bantal Lokal', en: 'Two Engines of Decline — One Local Cushion' },
        paragraphs: [
          {
            id: 'Mesin pertama berada di pasar global. Emas spot anjlok 2,95% ke $4.159,92 pada 28 September — total -6,65% dalam sebulan dan -18% lebih dari ATH $5.597. Penyebabnya: The Fed yang hawkish di bawah Kevin Warsh, dolar AS yang kuat, dan — seperti dicatat WSJ — reli minyak yang justru memperkuat ekspektasi kenaikan suku bunga Oktober, membuat futures emas jatuh 3% dalam sehari.',
            en: 'The first engine sits in global markets. Spot gold plunged 2.95% to $4,159.92 on September 28 — down 6.65% over the month and over 18% from its $5,597 ATH. The causes: a hawkish Fed under Kevin Warsh, a strong US dollar, and — as the WSJ noted — an oil rally that is actually strengthening expectations of an October rate hike, sending gold futures down 3% in a day.',
          },
          {
            id: 'Mesin kedua justru bekerja melawan arah di Indonesia. Rupiah melemah mendekati Rp18.000 per dolar (penutupan 28 Sep) di tengah ambruknya IHSG ke 6.147 dan net sell asing Rp1,13 triliun. Karena harga emas domestik dihitung dari harga dunia dikali kurs, rupiah yang lemah menahan penurunan versi rupiah: andai rupiah stabil di 17.500, harga Antam hari ini bisa lebih murah lagi. Bagi pembeli IDR, ini bantal — sekaligus pengingat bahwa koreksi belum tentu selesai jika rupiah menguat kembali.',
            en: 'The second engine works in the opposite direction in Indonesia. The rupiah weakened toward Rp18,000 per dollar (September 28 close) as the JCI tumbled to 6,147 on Rp1.13 trillion of foreign net selling. Because domestic gold prices are global prices times the exchange rate, a weak rupiah cushions the rupiah-denominated decline: had the rupiah held at 17,500, Antam would be even cheaper today. For IDR buyers this is a cushion — and a reminder that the correction may not be over if the rupiah strengthens again.',
          },
        ],
      },
      {
        heading: { id: 'Membaca Spread Rp205 Ribu yang Melebar', en: 'Reading the Widening Rp205K Spread' },
        paragraphs: [
          {
            id: 'Dengan harga jual Rp2.580.000 dan buyback Rp2.375.000, spread transaksi Antam kini Rp205.000 per gram — sekitar 7,9% dari harga jual. Artinya, jika Anda membeli hari ini dan langsung menjualnya kembali, Anda otomatis rugi hampir 8% sebelum biaya lain. Spread yang melebar di pasar volatile adalah cara gerai melindungi diri dari ayunan harga harian.',
            en: 'With a selling price of Rp2,580,000 and a buyback of Rp2,375,000, Antam\u2019s transaction spread is now Rp205,000 per gram — about 7.9% of the selling price. In other words, buying today and selling straight back locks in a loss of nearly 8% before any other costs. A widening spread in volatile markets is how dealers protect themselves from daily price swings.',
          },
          {
            id: 'Pelajarannya klasik namun sering dilupakan saat pasar merah: emas fisik adalah permainan jangka panjang, bukan trading harian. Investor yang panik menjual di fase seperti ini membayar dua kali — harga yang sedang turun dan spread yang sedang lebar. Sebaliknya, horizon multi-tahun membuat spread Rp205 ribu relatif kecil dibanding potensi apresiasi.',
            en: 'The lesson is classic but easily forgotten when markets are red: physical gold is a long-term game, not day trading. Investors who panic-sell in phases like this pay twice — a falling price and a wide spread. Conversely, a multi-year horizon makes a Rp205K spread relatively small against potential appreciation.',
          },
        ],
      },
      {
        heading: { id: 'Data yang Menahan Kejatuhan Lebih Dalam', en: 'The Data Holding Back a Deeper Fall' },
        paragraphs: [
          {
            id: 'Fondasi struktural emas belum runtuh. Permintaan bank sentral global tetap kuat di rata-rata sekitar 91 ton per bulan — naik drastis dari sekitar 17 ton per bulan sebelum 2022. Goldman Sachs pun tetap mematok target $4.650 untuk akhir 2026, jauh di atas harga spot hari ini.',
            en: 'Gold\u2019s structural foundation has not collapsed. Global central-bank demand remains strong at roughly 91 tonnes per month on average — up sharply from about 17 tonnes per month before 2022. Goldman Sachs also still targets $4,650 by end-2026, well above today\u2019s spot price.',
          },
          {
            id: 'Dalam jangka sangat pendek, arah ditentukan hari ini: rilis JOLTS dan CB Consumer Confidence (29 Sep) akan menguji apakah support $4.157 bertahan. Data tenaga kerja yang kuat memperbesar peluang tembus ke $4.000; data yang melemah bisa memicu pantulan menuju resistance $4.313 lalu $4.441. Besok menyusul ADP dan PDB Q2, lalu PMI pada 1 Oktober.',
            en: 'In the very short term, direction is decided today: the JOLTS and CB Consumer Confidence releases (Sep 29) will test whether $4,157 support holds. Strong labor data raises the odds of a break toward $4,000; weak data could spark a rebound toward resistance at $4,313 and then $4,441. ADP and Q2 GDP follow tomorrow, then PMI on October 1.',
          },
        ],
      },
      {
        heading: { id: 'Playbook Investor Ritel', en: 'The Retail Investor\u2019s Playbook' },
        paragraphs: [
          {
            id: 'Pertama, akumulasi bertahap (DCA) terjadwal tetap strategi paling masuk akal: alih-alih menebak titik dasar, beli dalam nominal tetap setiap periode sehingga harga rata-rata ikut turun saat pasar koreksi. Kedua, pecah ukuran gram sesuai bujet — denominasi kecil membuat jadwal DCA lebih fleksibel meski premi per gramnya sedikit lebih tinggi.',
            en: 'First, scheduled gradual accumulation (DCA) remains the most sensible strategy: rather than guessing the bottom, buy a fixed amount every period so your average cost falls as the market corrects. Second, split gram sizes to fit your budget — smaller denominations make a DCA schedule more flexible even if the per-gram premium is slightly higher.',
          },
          {
            id: 'Ketiga, bandingkan sebelum membeli: hari ini Antam Rp2.580.000 versus Galeri24 Rp2.527.000 — selisih lebih dari Rp50.000 per gram dengan kualitas 99,99% yang sama. Pantau juga harga spot IDR live di situs kami untuk melihat seberapa jauh premi fisik dari harga dunia.',
            en: 'Third, compare before you buy: today Antam is Rp2,580,000 versus Galeri24 at Rp2,527,000 — a gap of over Rp50,000 per gram for the same 99.99% purity. Also track our site\u2019s live IDR spot price to see how far the physical premium stretches above world prices.',
          },
          {
            id: 'Artikel ini adalah analisis edukatif, bukan nasihat keuangan personal. Harga emas bisa bergerak tajam dua arah — sesuaikan keputusan dengan profil risiko, horizon investasi, dan kondisi keuangan Anda masing-masing.',
            en: 'This article is educational analysis, not personalized financial advice. Gold prices can move sharply in either direction — tailor any decision to your own risk profile, investment horizon, and financial situation.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Rupiah yang mendekati Rp18.000 adalah bantal sekaligus peringatan: penurunan Antam lebih dangkal dari emas dunia, tetapi belum tentu selesai.',
      en: 'A rupiah nearing Rp18,000 is both a cushion and a warning: Antam\u2019s decline is shallower than world gold\u2019s, but it may not be over.',
    },
    callout: 'dca',
    image: withBase('/article-antam-rupiah.png'),
    publishedAt: Date.parse('2026-09-29T04:00:00Z'),
    readMinutes: 6,
    author: TEAM,
  },
  {
    slug: 'gold-pullback-data-week-ahead',
    category: 'market',
    title: {
      id: 'Emas Turun ke $4.200-an: Pekan Data AS yang Menentukan Arah Selanjutnya',
      en: 'Gold Falls to the $4,200s: The US Data Week That Will Decide What Comes Next',
    },
    excerpt: {
      id: 'Konsolidasi dua minggu di $4.300–4.400 pecah: emas turun 1,7% ke $4.211 dan -5% dalam sebulan. Pekan ini, JOLTS, ADP, PDB, dan PMI akan menentukan apakah ini koreksi sehat atau awal penurunan lebih dalam.',
      en: 'The two-week $4,300–4,400 consolidation has broken: gold fell 1.7% to $4,211 and is down 5% over the month. This week, JOLTS, ADP, GDP, and PMI will decide whether this is a healthy correction or the start of a deeper slide.',
    },
    sections: [
      {
        heading: { id: 'Konsolidasi Pecah ke Bawah', en: 'The Consolidation Breaks Lower' },
        paragraphs: [
          {
            id: 'Setelah dua minggu bergerak sideways di kisaran $4.300–4.400, emas akhirnya menyerah. Pada perdagangan Senin (28 September) pagi, spot merosot 1,71% ke $4.211,74 — kembali diperdagangkan di sekitar $4.253 setelahnya, tetapi kerusakan teknis sudah terjadi. Total penurunan sebulan kini mencapai 5,17%, meski secara year-on-year harga masih unggul 9,87%.',
            en: 'After two weeks of sideways trading in the $4,300–4,400 range, gold finally gave way. In Monday morning trade (September 28), spot fell 1.71% to $4,211.74 — it has since recovered to around $4,253, but the technical damage is done. The monthly decline now totals 5.17%, even as prices remain up 9.87% year-on-year.',
          },
          {
            id: 'Kontrak futures Desember yang dibuka di $4.309,50 pada 25 September kini tertinggal jauh di belakang harga pasar, tanda bahwa ekspektasi telah direvisi turun cepat. Level $4.200 menjadi garis pertahanan pertama yang diuji hari ini.',
            en: 'December futures, which opened at $4,309.50 on September 25, now sit far below where the market expects prices to settle — a sign that expectations have been revised down fast. The $4,200 level becomes the first line of defense being tested today.',
          },
        ],
      },
      {
        heading: { id: 'Trio Penekan Harga', en: 'A Trio of Price Pressures' },
        paragraphs: [
          {
            id: 'Ada tiga kekuatan makro yang menekan emas secara bersamaan. Pertama, dolar AS yang menguat — emas dalam denominasi dolar otomatis lebih mahal bagi pembeli global. Kedua, yield Treasury AS yang berada di level tertinggi hampir dua dekade, membuat obligasi jadi pesaing serius aset tanpa imbal hasil. Ketiga, the Fed yang ternyata lebih hawkish dari dugaan: setelah menaikkan suku bunga 25 basis poin ke 3,75–4,00% pada 16 September di bawah ketua baru Kevin Warsh, dot plot median mematok 4,1% untuk akhir 2026, dan 16 dari 18 pejabat memproyeksikan setidaknya satu kenaikan lagi.',
            en: 'Three macro forces are pressing gold at once. First, a stronger US dollar — dollar-denominated gold automatically becomes pricier for global buyers. Second, Treasury yields at near two-decade highs, making bonds a serious rival to a zero-yield asset. Third, a Fed that turned out more hawkish than expected: after raising rates 25 basis points to 3.75–4.00% on September 16 under new Chair Kevin Warsh, the median dot plot pins 4.1% for end-2026, and 16 of 18 officials project at least one more hike.',
          },
          {
            id: 'Akibatnya, CME FedWatch kini mematok sekitar 69% peluang kenaikan lagi pada FOMC 27–28 Oktober. Di saat yang sama, premi geopolitik menyusut: KTT AS–China berakhir pada 25 September, dan pembicaraan AS–Iran membuka harapan Selat Hormuz kembali normal — menggerus permintaan safe-haven meski minyak bertahan di atas $100 per barel dan diesel mencetak rekor $6,31 per galon.',
            en: 'As a result, CME FedWatch now prices roughly 69% odds of another hike at the October 27–28 FOMC. At the same time, the geopolitical premium is shrinking: the US–China summit wrapped up on September 25, and US–Iran talks have raised hopes of the Strait of Hormuz reopening — eroding safe-haven demand even as oil holds above $100 a barrel and diesel hits a record $6.31 a gallon.',
          },
        ],
      },
      {
        heading: { id: 'Kalender Pekan Ini: Empat Rilis Penentu', en: 'This Week\u2019s Calendar: Four Decisive Releases' },
        paragraphs: [
          {
            id: 'Pekan ini padat data dan setiap rilis berpotensi menggerakkan emas dua arah. Selasa 29 September: CB Consumer Confidence dan JOLTS Agustus — lowongan kerja yang masih tinggi akan memperkuat argumen Fed untuk mengetat. Rabu 30 September: laporan pekerjaan ADP September dan PDB Q2 AS, dua pengukur langsung kekuatan ekonomi. Kamis 1 Oktober: jobless claims mingguan dan PMI manufaktur September sebagai penutup.',
            en: 'This week is packed with data, and each release can move gold in either direction. Tuesday, September 29: CB Consumer Confidence and August JOLTS — still-elevated job openings would strengthen the Fed\u2019s case for tightening. Wednesday, September 30: the September ADP employment report and Q2 US GDP, two direct gauges of economic strength. Thursday, October 1: weekly jobless claims and September manufacturing PMI to close it out.',
          },
          {
            id: 'Skenarionya sederhana. Jika data ternyata kuat — pasar tenaga kerja ketat, ekonomi tangguh — pasar akan semakin yakin Fed menaikkan suku bunga Oktober, dan emas berisiko menembus support $4.200 menuju $4.157, bahkan $4.000. Sebaliknya, data yang melemah bisa memangkas odds kenaikan itu dan memicu pantulan ke resistance $4.313, lalu $4.376 dan $4.441.',
            en: 'The scenarios are simple. If the data comes in strong — a tight labor market, a resilient economy — markets will grow more convinced the Fed hikes in October, and gold risks breaking $4,200 support toward $4,157 and even $4,000. Conversely, weak data could slash those hike odds and spark a rebound toward resistance at $4,313, then $4,376 and $4,441.',
          },
          {
            id: 'Yang patut dicatat, 60-day moving average sudah membuktikan diri: pada 16 September ia menahan penurunan tepat di titik terendah $4.235. Garis itu kini kembali menjadi wasit teknikal utama pekan ini.',
            en: 'Notably, the 60-day moving average has already proven itself: on September 16 it contained the decline right at the $4,235 low. That line is once again the key technical referee this week.',
          },
        ],
      },
      {
        heading: { id: 'Yang Menahan dari Jatuh Lebih Dalam', en: 'What\u2019s Keeping the Floor Intact' },
        paragraphs: [
          {
            id: 'Di balik tekanan jangka pendek, fondasi struktural emas belum runtuh. Bank sentral global membeli rekor 288,9 ton pada Q2 2026 — diversifikasi cadangan devisa dari dolar terus berjalan apapun keputusan Fed.',
            en: 'Beneath the short-term pressure, gold\u2019s structural foundation has not collapsed. Global central banks bought a record 288.9 tonnes in Q2 2026 — reserve diversification away from the dollar continues regardless of what the Fed does.',
          },
          {
            id: 'Target institusional pun masih jauh di atas harga sekarang. Goldman Sachs memang merevisi turun proyeksi akhir 2026 ke $4.650 (dari $4.900) pasca kenaikan Fed, tetapi itu tetap menyiratkan kenaikan sekitar 10% dari level hari ini. JPMorgan mematok $4.500 untuk Q4, dan model Trading Economics memproyeksikan $4.289 di akhir kuartal ini serta $4.705 dalam 12 bulan.',
            en: 'Institutional targets also remain well above current prices. Goldman Sachs did cut its end-2026 projection to $4,650 (from $4,900) after the Fed hike, but that still implies roughly 10% upside from today\u2019s level. JPMorgan pegs Q4 at $4,500, and Trading Economics\u2019 model projects $4,289 by quarter-end and $4,705 over 12 months.',
          },
        ],
      },
      {
        heading: { id: 'Sudut Investor Indonesia', en: 'The Indonesian Investor\u2019s Angle' },
        paragraphs: [
          {
            id: 'Di pasar domestik, koreksi ikut terasa: harga dasar Antam turun dua hari beruntun dari Rp2.630.000 (23 September) ke Rp2.590.000 (25 September), sebelum rebound Rp23.000 ke Rp2.613.000 pada 26 September — dengan buyback di Rp2.438.000. Jarak dari rekor Rp3.168.000 (29 Januari 2026) kini sekitar 17%.',
            en: 'Domestically, the correction is being felt too: Antam\u2019s base price fell two straight days from Rp2,630,000 (September 23) to Rp2,590,000 (September 25), before rebounding Rp23,000 to Rp2,613,000 on September 26 — with buyback at Rp2,438,000. It now sits roughly 17% below the Rp3,168,000 record (January 29, 2026).',
          },
          {
            id: 'Bagi investor jangka panjang, koreksi 5% dalam sebulan lebih tepat dibaca sebagai window akumulasi bertahap (dollar-cost averaging), bukan alasan panik — terutama selama support $4.200 dan $4.157 bertahan. Namun pekan ini volatilitas akan tinggi, jadi disiplin porsi lebih penting dari timing. Konten ini bersifat edukatif dan bukan saran keuangan.',
            en: 'For long-term investors, a 5% monthly correction is better read as a window for gradual accumulation (dollar-cost averaging), not a reason to panic — especially while $4,200 and $4,157 support holds. That said, this week\u2019s volatility will be high, so position discipline matters more than timing. This content is educational and not financial advice.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Data kuat bisa menyeret emas ke $4.000; data lemah bisa memantulkannya ke $4.441. Pekan ini, kalender ekonomi-lah wasitnya.',
      en: 'Strong data could drag gold toward $4,000; weak data could rebound it to $4,441. This week, the economic calendar is the referee.',
    },
    callout: 'rates',
    image: withBase('/article-data-week.png'),
    publishedAt: Date.parse('2026-09-28T02:30:00Z'),
    readMinutes: 6,
    author: TEAM,
  },
  {
    slug: 'gold-futures-curve-after-fed-hike',
    category: 'market',
    title: {
      id: 'Seminggu Pasca Kenaikan Fed: Apa yang Dikatakan Kurva Futures Emas?',
      en: "One Week After the Fed Hike: What Gold's Futures Curve Is Saying",
    },
    excerpt: {
      id: 'Debu pasca kenaikan suku bunga mulai turun dan pasar berjangka memberi sinyal langka: kurva menanjak rapi hingga 2027. Kami bedah artinya — plus mengapa JPMorgan dan Goldman tidak sepakat.',
      en: 'The dust from the rate hike is settling and the futures market is sending a rare signal: a clean upward slope into 2027. We break down what it means — plus why JPMorgan and Goldman disagree.',
    },
    sections: [
      {
        heading: { id: 'Debu Pasca-Keputusan Mulai Turun', en: 'The Post-Decision Dust Is Settling' },
        paragraphs: [
          {
            id: 'Seminggu setelah FOMC menaikkan suku bunga 25 basis poin ke 3,75–4,00% pada 16 September — kenaikan pertama dalam tiga tahun — emas berhenti jatuh. Spot diperdagangkan di sekitar $4.347 pada 23 September, memantul dari titik terendah mingguan $4.290. Koreksi sebulan memang masih sekitar 6%, tetapi penurunan harian sudah terhenti: pola klasik "jual rumor, beli berita".',
            en: 'One week after the FOMC raised rates by 25 basis points to 3.75–4.00% on September 16 — the first hike in three years — gold has stopped falling. Spot traded near $4,347 on September 23, rebounding from a weekly low of $4,290. The monthly correction is still around 6%, but the daily slide has halted: the classic "sell the rumor, buy the news" pattern.',
          },
          {
            id: 'Pola ini konsisten dengan sejarah. Emas biasanya tertekan menjelang keputusan Fed yang tidak pasti — posisi berjangka sempat sangat padat, sekitar 228 ribu kontrak net long, memasuki rapat lalu — lalu stabil begitu ketidakpastian hilang. Bahkan sehari setelah pengumuman, emas justru ditutup menguat 2,4% karena dolar melemah. Kejutan hawkish telah sepenuhnya tercerna harga.',
            en: 'The pattern is consistent with history. Gold typically sells off ahead of an uncertain Fed decision — futures positioning was crowded at roughly 228,000 net-long contracts going into the meeting — then stabilizes once uncertainty clears. A day after the announcement, gold actually closed up 2.4% as the dollar weakened. The hawkish surprise has been fully digested.',
          },
        ],
      },
      {
        heading: { id: 'Kurva Futures Sedang Bicara', en: 'The Futures Curve Is Talking' },
        paragraphs: [
          {
            id: 'Pasar berjangka memberikan sinyal yang jarang disorot media: kurva emas berada dalam contango yang rapi. Kontrak Desember 2026 dihargai $4.400, Januari 2027 $4.426, dan Mei 2027 $4.469 — setiap bulan berturut-turut lebih mahal. Dengan kata lain, uang institusional memproyeksikan pemulihan bertahap, bukan koreksi yang berlanjut.',
            en: 'The futures market is sending a signal the headlines rarely highlight: gold\u2019s curve sits in clean contango. December 2026 trades at $4,400, January 2027 at $4,426, and May 2027 at $4,469 — each successive month priced higher. In plain terms, institutional money projects a gradual recovery, not a continued decline.',
          },
          {
            id: 'Namun contango bukan kepastian. Perbedaan target antarbank sedang selebar-lebarnya: JPMorgan membidik $6.300 untuk akhir 2026 sementara Goldman Sachs $5.400 — selisih $900 yang menunjukkan betapa tidak pastinya lanskap makro saat ini. Yang bisa diambil dari kurva futures adalah arah, bukan jadwal; dan arahnya saat ini menanjak.',
            en: 'Contango is not certainty, though. The spread between bank targets is at its widest: JPMorgan targets $6,300 for year-end 2026 while Goldman Sachs models $5,400 — a $900 gap that shows how unsettled the macro landscape is. What the curve offers is direction, not a schedule; and right now it slopes upward.',
          },
        ],
      },
      {
        heading: { id: 'Bagi Investor Indonesia', en: 'For Indonesian Investors' },
        paragraphs: [
          {
            id: 'Dalam rupiah, harga emas bertahan di kisaran Rp2,49 juta per gram dengan kurs USD/IDR di 17.820. Fase sideways seperti ini secara historis justru fase paling produktif bagi penabung DCA: volatilitas mereda, dan setiap pembelian rutin memperbaiki harga rata-rata kepemilikan tanpa perlu menebak arah pasar.',
            en: 'In rupiah terms, gold is holding around Rp2.49 million per gram with USD/IDR at 17,820. Sideways phases like this have historically been the most productive for DCA savers: volatility cools, and every routine purchase improves average cost without needing to call market direction.',
          },
          {
            id: 'Yang patut diawasi minggu ini: data inflasi PCE AS berikutnya dan nada para pejabat Fed pasca-kenaikan. Selama harga bertahan di atas titik terendah minggu ini di $4.290, struktur pemulihan belum rusak. Gunakan kalkulator EmasKuy untuk menguji skenario Anda pada harga live hari ini — angka konkret selalu lebih berguna daripada headline.',
            en: 'What to watch this week: the next US PCE inflation print and the tone of Fed officials post-hike. As long as price holds above this week\u2019s $4,290 low, the recovery structure remains intact. Use the EmasKuy calculator to test your own scenario at today\u2019s live price — concrete numbers always beat headlines.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Kurva futures memberi arah, bukan jadwal — dan arahnya saat ini menanjak.',
      en: 'The futures curve gives direction, not a schedule — and right now it slopes upward.',
    },
    callout: 'rally',
    image: withBase('/article-gold-rally.png'),
    publishedAt: Date.parse('2026-09-23T08:00:00Z'),
    readMinutes: 6,
    author: TEAM,
  },
  {
    slug: 'fed-first-hike-gold-holds-4300',
    category: 'macro',
    title: {
      id: 'Fed Naikkan Suku Bunga Pertama Kali dalam 3 Tahun — Mengapa Emas Bertahan di $4.300?',
      en: "The Fed's First Rate Hike in 3 Years — Why Is Gold Holding $4,300?",
    },
    excerpt: {
      id: 'Kenaikan 25 bps pada 16 September seharusnya menjadi kabar buruk bagi emas. Namun koreksinya terbatas dan harga bertahan di atas $4.300. Kami bedah tiga alasan di balik ketahanan ini.',
      en: 'The 25bp hike on September 16 should have been bad news for gold. Yet the correction was contained and price holds above $4,300. We break down the three reasons behind this resilience.',
    },
    sections: [
      {
        heading: { id: 'Keputusan yang Mengejutkan — Sebentar Saja', en: 'The Decision That Shocked Markets — Briefly' },
        paragraphs: [
          {
            id: 'FOMC pada 16 September 2026 menaikkan suku bunga dana federal 25 basis poin ke kisaran 3,75–4,00% — kenaikan pertama dalam tiga tahun, disahkan secara bulat 12-0 di bawah kepemimpinan Ketua Kevin Warsh. Sinyalnya bahkan lebih hawkish dari keputusannya: 16 dari 18 pejabat memproyeksikan satu kenaikan lagi sebelum akhir tahun. Emas merespons seketika — spot turun ke sekitar $4.310 dalam hitungan jam dan melengkapi penurunan bulanan sekitar 6%.',
            en: 'The FOMC raised the federal funds rate by 25 basis points to a 3.75–4.00% range on September 16, 2026 — the first hike in three years, passed unanimously 12-0 under Chair Kevin Warsh. The signal was even more hawkish than the decision: 16 of 18 officials project one more hike before year-end. Gold reacted instantly — spot dropped toward $4,310 within hours, completing a monthly decline of roughly 6%.',
          },
          {
            id: 'Secara historis, kenaikan suku bunga adalah momok bagi emas karena memperbesar biaya peluang memegang aset tanpa kupon. Namun koreksi kali ini berhenti jauh di atas level yang dikhawatirkan banyak analis. Pada kisaran $4.330, harga masih membukukan kenaikan sekitar 16% secara tahun-ke-tahun — pasar memperlakukan kenaikan ini sebagai guncangan taktis, bukan perubahan rezim.',
            en: 'Historically, rate hikes are gold’s bogeyman because they raise the opportunity cost of holding a coupon-less asset. Yet this correction stalled well above the levels many analysts feared. Around $4,330, price is still up roughly 16% year-over-year — the market is treating this hike as a tactical shock, not a regime change.',
          },
        ],
      },
      {
        heading: { id: 'Tiga Alasan Emas Menolak Ambruk', en: 'Three Reasons Gold Refuses to Break' },
        paragraphs: [
          {
            id: 'Pertama, bank sentral. Pembelian bersih sektor resmi mencapai 288,9 ton pada kuartal kedua 2026, dan survei terbaru menunjukkan 89% bank sentral berencana menambah porsi emas dalam cadangannya. Lantai permintaan struktural ini menjelaskan mengapa setiap koreksi sejak 2022 cenderung dangkal dan singkat — ada pembeli raksasa yang tidak membaca grafik.',
            en: 'First, central banks. Official-sector net purchases reached 288.9 tonnes in Q2 2026, and the latest survey shows 89% of central banks plan to increase the gold share of their reserves. This structural demand floor explains why every correction since 2022 has been shallow and brief — a giant buyer exists that does not read charts.',
          },
          {
            id: 'Kedua, risiko inflasi belum hilang: ketegangan AS–Iran yang mengangkat harga energi menjaga permintaan safe-haven tetap hidup, setelah ETF emas mencetak rekor arus masuk $89 miliar pada 2025. Ketiga, Wall Street tidak mundur — target akhir tahun JPMorgan ($4.500), Wells Fargo ($4.900–5.100), dan UBS ($5.500) semuanya berada di atas harga spot. Konsensus institusional membaca koreksi ini sebagai jeda, bukan akhir reli.',
            en: 'Second, inflation risk is not gone: US–Iran tension lifting energy prices keeps safe-haven demand alive, after gold ETFs posted record inflows of $89 billion in 2025. Third, Wall Street is not backing off — year-end targets from JPMorgan ($4,500), Wells Fargo ($4,900–5,100), and UBS ($5,500) all sit above spot. The institutional consensus reads this correction as a pause, not the end of the rally.',
          },
        ],
      },
      {
        heading: { id: 'Artinya bagi Investor Indonesia', en: 'What It Means for Indonesian Investors' },
        paragraphs: [
          {
            id: 'Di pasar domestik, koreksi terasa lebih jinak. Harga Antam turun sekitar Rp71.000 per gram antara 1–16 September — dari Rp2.664.000 ke Rp2.593.000 — tetapi sebagian penurunan spot tertahan oleh rupiah yang berada di kisaran Rp17.800 per dolar. Bagi penabung berjangka, fase seperti ini justru memperbaiki harga rata-rata kepemilikan.',
            en: 'In the domestic market, the correction feels milder. Antam’s price fell about Rp71,000 per gram between September 1–16 — from Rp2,664,000 to Rp2,593,000 — but part of the spot decline was absorbed by the rupiah trading near 17,800 per dollar. For periodic savers, phases like this actually improve their average cost of ownership.',
          },
          {
            id: 'Strategi kami tidak berubah: jangan mencoba menebak langkah The Fed berikutnya. Selama bank sentral dunia terus menimbun dan imbal hasil riil tidak melonjak, koreksi berbasis FOMC secara historis adalah jendela akumulasi, bukan sinyal keluar. Gunakan kalkulator EmasKuy untuk menyesuaikan nominal bulanan Anda dengan harga live hari ini.',
            en: 'Our strategy is unchanged: do not try to guess the Fed’s next move. As long as global central banks keep accumulating and real yields do not spike, FOMC-driven corrections have historically been accumulation windows, not exit signals. Use the EmasKuy calculator to size your monthly allocation against today’s live price.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Pasar memperlakukan kenaikan pertama dalam tiga tahun ini sebagai guncangan taktis, bukan perubahan rezim — lantai bank sentral menahan sisanya.',
      en: 'The market is treating the first hike in three years as a tactical shock, not a regime change — the central-bank floor holds the rest.',
    },
    callout: 'rates',
    image: withBase('/article-fed-rates.png'),
    publishedAt: Date.parse('2026-09-22T08:00:00Z'),
    readMinutes: 7,
    author: TEAM,
  },
  {
    slug: 'gold-breaks-4350-rally-2026',
    category: 'market',
    title: {
      id: 'Emas Menembus $4.350: Apa yang Mendorong Reli 2026?',
      en: "Gold Breaks $4,350: What's Driving the 2026 Rally?",
    },
    excerpt: {
      id: 'Kombinasi pembelian bank sentral, ekspektasi pemangkasan suku bunga, dan permintaan safe-haven mendorong harga ke rekor baru. Kami membedah tiga mesin reli ini — dan apa yang bisa menghentikannya.',
      en: 'Central-bank buying, rate-cut expectations, and safe-haven demand push prices to new records. We break down the rally’s three engines — and what could stop them.',
    },
    sections: [
      {
        heading: { id: 'Tiga Mesin Reli', en: 'The Rally’s Three Engines' },
        paragraphs: [
          {
            id: 'Emas menembus $4.350 per troy ounce minggu ini, melengkapi kenaikan tahun-ke-tahun yang belum pernah terjadi dalam sejarah pasar bullion modern. Reli ini bukan peristiwa tunggal melainkan konvergensi tiga kekuatan: pembelian bank sentral yang tak pernah surut selama lebih dari sepuluh kuartal, ekspektasi pasar terhadap siklus pemangkasan suku bunga AS, dan aliran safe-haven yang dipicu ketegangan geopolitik serta kekhawatiran fiskal di ekonomi utama.',
            en: 'Gold pushed through $4,350 per troy ounce this week, completing a year-over-year advance unmatched in the modern bullion market. The rally is not a single event but the convergence of three forces: central-bank buying that has not paused for more than ten consecutive quarters, market expectations of a US rate-cutting cycle, and safe-haven flows triggered by geopolitical tension and fiscal anxiety across major economies.',
          },
          {
            id: 'Yang membedakan reli 2026 dari episode sebelumnya adalah lebarnya partisipasi. Bukan hanya dana lindung nilai dan bank sentral — arus masuk ETF emas tercatat positif delapan minggu berturut-turut, permintaan koin dan batangan ritel di Asia naik dua digit, dan bahkan alokasi dana pensiun institusional mulai bergeser ke logam mulia sebagai aset strategis, bukan sekadar lindung nilai taktis.',
            en: 'What distinguishes the 2026 rally from previous episodes is the breadth of participation. It is not only hedge funds and central banks — gold ETF inflows have been positive for eight straight weeks, retail coin and bar demand across Asia is up double digits, and even institutional pension allocations are beginning to treat bullion as a strategic asset rather than a tactical hedge.',
          },
        ],
      },
      {
        heading: { id: 'Peran Imbal Hasil Riil', en: 'The Real-Yield Transmission' },
        paragraphs: [
          {
            id: 'Hubungan terbalik antara emas dan imbal hasil riil Treasury 10-tahun kembali bekerja dengan rapi. Ketika imbal hasil riil turun di bawah 1%, biaya peluang memegang aset tanpa kupon menyempit, dan model valuasi berbasis regresi menempatkan nilai wajar emas di kisaran $4.100–$4.500. Harga saat ini berada tepat di tengah pita tersebut — reli ini, dengan kata lain, memiliki justifikasi makro, bukan sekadar euforia.',
            en: 'The inverse relationship between gold and 10-year real Treasury yields is working cleanly again. With real yields slipping below 1%, the opportunity cost of holding a coupon-less asset narrows, and regression-based valuation models place gold’s fair value in a $4,100–$4,500 band. Spot sits squarely in the middle of that band — this rally, in other words, has macro justification rather than pure euphoria.',
          },
          {
            id: 'Namun korelasi bukan jaminan. Jika inflasi AS kembali memanas dan memaksa The Fed menahan suku bunga lebih lama, imbal hasil riil dapat rebound dengan cepat. Skenario itu secara historis memicu koreksi emas 5–8% dalam hitungan minggu — tajam, tetapi dalam setiap episode sejak 2022 koreksi semacam itu diserap oleh pembelian resmi dalam waktu kurang dari dua bulan.',
            en: 'Correlation is no guarantee, however. If US inflation re-accelerates and forces the Fed to hold rates longer, real yields can rebound quickly. That scenario has historically triggered 5–8% gold corrections within weeks — sharp, but in every episode since 2022 such drawdowns were absorbed by official-sector buying in under two months.',
          },
        ],
      },
      {
        heading: { id: 'Implikasi untuk Investor Indonesia', en: 'What It Means for Indonesian Investors' },
        paragraphs: [
          {
            id: 'Bagi investor Indonesia, reli global diperkuat oleh faktor kurs. Pelemahan rupiah terhadap dolar berarti harga emas dalam rupiah per gram naik lebih cepat daripada harga spot USD. Pemegang emas lokal menikmati dua mesin sekaligus — apresiasi logam dan depresiasi mata uang — yang secara historis menjadikan emas salah satu pelindung daya beli paling konsisten di pasar domestik.',
            en: 'For Indonesian investors, the global rally is amplified by the exchange rate. Rupiah softness against the dollar means the IDR-per-gram price rises faster than USD spot. Local holders enjoy two engines at once — metal appreciation and currency depreciation — which has historically made gold one of the most consistent preservers of purchasing power in the domestic market.',
          },
          {
            id: 'Kesimpulan kami: tren struktural masih utuh, tetapi mengejar harga di rekor tertinggi bukanlah strategi. Pendekatan bertahap — akumulasi berkala dengan ukuran posisi tetap — tetap menjadi cara paling disiplin untuk berpartisipasi dalam reli tanpa menanggung risiko waktu masuk yang buruk.',
            en: 'Our conclusion: the structural trend remains intact, but chasing prices at record highs is not a strategy. A staged approach — periodic accumulation with fixed position sizing — remains the most disciplined way to participate in the rally without bearing the risk of poor entry timing.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Reli ini memiliki justifikasi makro, bukan sekadar euforia — tetapi rekor tertinggi bukan undangan untuk mengejar harga.',
      en: 'This rally has macro justification, not mere euphoria — but record highs are not an invitation to chase.',
    },
    callout: 'rally',
    image: withBase('/article-gold-rally.png'),
    publishedAt: Date.parse('2026-09-21T08:00:00Z'),
    readMinutes: 8,
    author: TEAM,
  },
  {
    slug: 'the-fed-and-gold-rate-signals',
    category: 'macro',
    title: {
      id: 'The Fed dan Emas: Membaca Sinyal Suku Bunga',
      en: 'The Fed and Gold: Reading Rate Signals',
    },
    excerpt: {
      id: 'Pasar memperkirakan dua pemangkasan lagi tahun ini. Dot-plot, pasar berjangka, dan bahasa Powell sering berkata hal berbeda — begini cara membacanya untuk harga emas 6 bulan ke depan.',
      en: 'Markets price in two more cuts this year. The dot-plot, futures, and Powell’s language often say different things — here is how to read them for gold over the next 6 months.',
    },
    sections: [
      {
        heading: { id: 'Apa Kata Dot-Plot Terakhir', en: 'What the Latest Dot-Plot Says' },
        paragraphs: [
          {
            id: 'FOMC mempertahankan suku bunga dana federal pada rapat terakhir, tetapi proyeksi median dot-plot mengisyaratkan dua pemangkasan tambahan sebelum akhir tahun. Pasar berjangka fed funds saat ini menghargai probabilitas sekitar 70% untuk pemangkasan pertama pada kuartal berikutnya — konsensus yang jarang selama siklus ini.',
            en: 'The FOMC held the federal funds rate at its latest meeting, but the median dot-plot projection signals two additional cuts before year-end. Fed funds futures currently price roughly a 70% probability of the first cut next quarter — a rare alignment between officials and markets this cycle.',
          },
          {
            id: 'Secara historis, emas menguat rata-rata 8% dalam enam bulan setelah pemangkasan pertama sebuah siklus pelonggaran. Polanya konsisten sejak 1984: bukan pemangkasan itu sendiri yang menggerakkan harga, melainkan penurunan imbal hasil riil dan pelemahan dolar yang biasanya menyertainya.',
            en: 'Historically, gold has gained an average of 8% in the six months following the first cut of an easing cycle. The pattern is consistent back to 1984: it is not the cut itself that moves prices, but the fall in real yields and the dollar softness that typically accompany it.',
          },
        ],
      },
      {
        heading: { id: 'Skenario Hawkish vs Dovish', en: 'Hawkish vs Dovish Scenarios' },
        paragraphs: [
          {
            id: 'Skenario dovish — inflasi terus melandai menuju 2% dan pasar tenaga kerja mendingin — membuka jalan bagi tiga hingga empat pemangkasan dalam 12 bulan. Dalam skenario itu, model kami memproyeksikan emas menguji $4.600–$4.800, dengan dolar yang lebih lemah menjadi pendorong sekunder.',
            en: 'The dovish scenario — inflation gliding toward 2% and the labor market cooling — opens the door to three or four cuts within 12 months. In that scenario, our models project gold testing $4,600–$4,800, with a weaker dollar acting as a secondary driver.',
          },
          {
            id: 'Skenario hawkish adalah risiko utamanya: inflasi jasa yang lengket memaksa The Fed menunda, pasar menghapus ekspektasi pemangkasan, dan dolar menguat. Dalam episode serupa, emas terkoreksi 3–5% sebelum menemukan dukungan — biasanya tepat di level di mana pembelian bank sentral kembali aktif.',
            en: 'The hawkish scenario is the key risk: sticky services inflation forces the Fed to delay, markets unwind cut expectations, and the dollar strengthens. In similar episodes, gold has corrected 3–5% before finding support — usually right at levels where central-bank buying re-engages.',
          },
        ],
      },
      {
        heading: { id: 'Cara Membaca Powell', en: 'How to Read Powell' },
        paragraphs: [
          {
            id: 'Yang paling penting bagi pedagang emas bukanlah keputusan suku bunga, melainkan konferensi pers. Kata-kata seperti "tergantung data" dan "belum cukup yakin" secara empiris berkorelasi dengan volatilitas emas 1,5–2% dalam 24 jam. Kami menyarankan untuk mencatat perubahan nada, bukan keputusan — nada bergerak lebih dulu daripada dot-plot.',
            en: 'What matters most for gold traders is not the rate decision but the press conference. Phrases like "data-dependent" and "not yet confident" empirically correlate with 1.5–2% gold volatility within 24 hours. Track the shift in tone, not the decision — tone moves before the dots do.',
          },
          {
            id: 'Untuk investor jangka panjang, noise rapat-ke-rapat sebaiknya diabaikan. Yang relevan adalah arah imbal hasil riil 6–12 bulan ke depan, dan saat ini arah itu menurun. Selama tren tersebut bertahan, setiap koreksi berbasis FOMC adalah peluang akumulasi, bukan sinyal keluar.',
            en: 'For long-term investors, meeting-to-meeting noise is best ignored. What matters is the direction of real yields 6–12 months out, and right now that direction is down. As long as the trend holds, every FOMC-driven dip is an accumulation opportunity, not an exit signal.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Nada Powell bergerak lebih dulu daripada dot-plot — dan emas mengetahuinya.',
      en: 'Powell’s tone moves before the dots do — and gold knows it.',
    },
    callout: 'rates',
    image: withBase('/article-fed-rates.png'),
    publishedAt: Date.parse('2026-09-19T10:30:00Z'),
    readMinutes: 6,
    author: TEAM,
  },
  {
    slug: 'gold-dca-no-panic-strategy',
    category: 'strategy',
    title: {
      id: 'DCA Emas: Strategi Menabung Emas Anti-Panik',
      en: 'Gold DCA: The No-Panic Savings Strategy',
    },
    excerpt: {
      id: 'Menabung emas dalam jumlah tetap setiap bulan menghilangkan keputusan tersulit dalam investasi: kapan harus membeli. Simulasi 10 tahun menunjukkan mengapa strategi membosankan ini justru menang.',
      en: 'Saving a fixed amount of gold every month removes the hardest decision in investing: when to buy. A 10-year simulation shows why this boring strategy wins.',
    },
    sections: [
      {
        heading: { id: 'Mengapa Waktu Pasar Gagal', en: 'Why Market Timing Fails' },
        paragraphs: [
          {
            id: 'Dollar-cost averaging (DCA) adalah strategi membeli emas dengan nominal tetap pada interval teratur — misalnya Rp 500 ribu setiap tanggal gajian — tanpa memedulikan harga. Ketika harga turun, nominal yang sama membeli lebih banyak gram; ketika naik, lebih sedikit. Hasilnya adalah harga rata-rata yang secara otomatis lebih rendah dari rata-rata aritmetika harga pada periode tersebut.',
            en: 'Dollar-cost averaging (DCA) means buying gold with a fixed amount at regular intervals — say Rp 500k every payday — regardless of price. When prices fall, the same amount buys more grams; when they rise, fewer. The result is an average cost automatically lower than the arithmetic mean of prices over the period.',
          },
          {
            id: 'Simulasi kami atas data 2016–2026 menunjukkan DCA bulanan menghasilkan IRR yang lebih stabil daripada investasi sekaligus di titik acak. Lump-sum memang menang di sekitar 60% periode karena pasar lebih sering naik — tetapi ketika kalah, kekalahannya jauh lebih menyakitkan, terutama bagi investor yang membeli tepat sebelum koreksi besar.',
            en: 'Our simulation on 2016–2026 data shows monthly DCA produced a more stable IRR than a lump sum invested at a random point. Lump-sum wins about 60% of periods because markets rise more often — but when it loses, the losses are far more painful, especially for investors who bought right before a major correction.',
          },
        ],
      },
      {
        heading: { id: 'Matematika di Balik "Membosankan"', en: 'The Math Behind "Boring"' },
        paragraphs: [
          {
            id: 'Keunggulan DCA bukan pada imbal hasil maksimum, melainkan pada rasio risiko-terhadap-hasil. Volatilitas nilai portofolio DCA dalam simulasi kami sekitar 30% lebih rendah daripada lump-sum pada periode yang sama. Bagi mayoritas penabung — yang tujuan utamanya adalah melindungi daya beli, bukan mengalahkan indeks — stabilitas itu jauh lebih berharga daripada poin persentase tambahan.',
            en: 'DCA’s edge is not maximum return but risk-adjusted return. Portfolio volatility in our DCA simulation ran about 30% lower than lump-sum over the same periods. For most savers — whose primary goal is preserving purchasing power, not beating an index — that stability is worth far more than an extra percentage point.',
          },
          {
            id: 'Ada pula manfaat perilaku yang sulit diukur tetapi nyata: DCA menghapus keputusan. Tidak ada lagi menunggu "harga turun dulu", tidak ada penyesalan setelah membeli di puncak lokal. Disiplin otomatis mengalahkan niat baik — dan dalam investasi ritel, perilaku adalah variabel yang paling menentukan hasil akhir.',
            en: 'There is also a behavioral benefit that is hard to quantify but very real: DCA removes the decision. No more waiting for "a dip first", no regret after buying a local top. Automatic discipline beats good intentions — and in retail investing, behavior is the single variable that most determines the outcome.',
          },
        ],
      },
      {
        heading: { id: 'Menjalankannya dalam Praktik', en: 'Putting It into Practice' },
        paragraphs: [
          {
            id: 'Aturan praktisnya sederhana: tentukan nominal bulanan yang nyaman (idealnya 5–10% dari penghasilan), pilih tanggal tetap, dan jangan pernah melewatkannya karena alasan pasar. Lewatkan hanya karena alasan pribadi — dana darurat selalu didahulukan. Evaluasi portofolio setahun sekali, bukan setiap hari.',
            en: 'The practical rules are simple: pick a comfortable monthly amount (ideally 5–10% of income), choose a fixed date, and never skip it for market reasons. Skip only for personal reasons — the emergency fund always comes first. Review the portfolio once a year, not every day.',
          },
          {
            id: 'Gunakan kalkulator EmasKuy untuk mensimulasikan skenario Anda sendiri dengan harga emas live hari ini, termasuk asumsi kurs USD/IDR dan horizon waktu. Angka konkret jauh lebih meyakinkan daripada artikel mana pun — termasuk artikel ini.',
            en: 'Use the EmasKuy calculator to simulate your own scenario with today’s live gold price, including USD/IDR assumptions and time horizon. Concrete numbers are far more convincing than any article — including this one.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Disiplin otomatis mengalahkan niat baik. Dalam investasi ritel, perilaku adalah variabel yang paling menentukan.',
      en: 'Automatic discipline beats good intentions. In retail investing, behavior is the variable that decides everything.',
    },
    callout: 'dca',
    image: withBase('/article-dca-strategy.png'),
    publishedAt: Date.parse('2026-09-15T07:00:00Z'),
    readMinutes: 7,
    author: TEAM,
  },
  {
    slug: 'why-central-banks-hoard-gold',
    category: 'macro',
    title: {
      id: 'Mengapa Bank Sentral Dunia Menimbun Emas?',
      en: 'Why Are Central Banks Hoarding Gold?',
    },
    excerpt: {
      id: 'Pembelian resmi melewati 1.000 ton per tahun tiga tahun berturut-turut — dorongan struktural yang jarang dibahas media arus utama, dan alasan utama koreksi emas kini dangkal.',
      en: 'Official purchases have topped 1,000 tonnes a year for three straight years — a structural tailwind mainstream coverage rarely explains, and the main reason gold dips are now shallow.',
    },
    sections: [
      {
        heading: { id: 'Diversifikasi dari Dolar', en: 'Diversifying Away from the Dollar' },
        paragraphs: [
          {
            id: 'Sejak cadangan Rusia dibekukan pada 2022, bank sentral di seluruh dunia mendapat pelajaran mahal: aset cadangan dalam mata uang asing hanya aman selama hubungan politik aman. Emas tidak memiliki risiko lawan, tidak dapat dibekukan oleh pihak ketiga, dan tidak bergantung pada sistem pembayaran mana pun. Hasilnya adalah gelombang diversifikasi cadangan devisa yang belum pernah terjadi sejak era Bretton Woods.',
            en: 'Since Russia’s reserves were frozen in 2022, central banks worldwide learned an expensive lesson: foreign-currency reserve assets are only safe while politics are safe. Gold has no counterparty risk, cannot be frozen by a third party, and depends on no payment system. The result is a wave of reserve diversification unseen since the Bretton Woods era.',
          },
          {
            id: 'Tiongkok, Polandia, India, dan Turki termasuk pembeli terbesar tahun ini, tetapi fenomena ini jauh lebih luas: survei World Gold Council menunjukkan mayoritas bank sentral berencana menambah porsi emas dalam 12 bulan ke depan — proporsi tertinggi sejak survei dimulai.',
            en: 'China, Poland, India, and Turkey are among this year’s largest buyers, but the phenomenon is far broader: World Gold Council surveys show a majority of central banks plan to increase their gold share over the next 12 months — the highest proportion since the survey began.',
          },
        ],
      },
      {
        heading: { id: 'Lantai Harga yang Baru', en: 'A New Price Floor' },
        paragraphs: [
          {
            id: 'Permintaan struktural sebesar 1.000+ ton per tahun mengubah matematika pasar. Tambang dunia hanya memproduksi sekitar 3.500 ton per tahun, sehingga pembelian resmi kini menyerap hampir sepertiga pasokan baru. Setiap koreksi tajam sejak 2022 cenderung dangkal dan singkat — bukan karena spekulan lebih berani, tetapi karena ada pembeli besar yang tidak peduli dengan grafik.',
            en: 'Structural demand of 1,000+ tonnes per year changes the market’s math. Global mines produce only about 3,500 tonnes annually, so official buying now absorbs nearly a third of new supply. Every sharp correction since 2022 has been shallow and brief — not because speculators grew braver, but because a large buyer exists that does not care about charts.',
          },
          {
            id: 'Inilah alasan strategi "beli saat turun" bekerja lebih baik pada emas dekade ini dibanding dekade sebelumnya. Lantai yang diciptakan bank sentral tidak menjamin harga naik, tetapi secara material membatasi kedalaman penurunan — asimetris yang menguntungkan pemegang jangka panjang.',
            en: 'This is why buy-the-dip has worked better on gold this decade than the last. The central-bank floor does not guarantee higher prices, but it materially limits drawdown depth — an asymmetry that favors long-term holders.',
          },
        ],
      },
      {
        heading: { id: 'Apa yang Bisa Menghentikannya', en: 'What Could Stop It' },
        paragraphs: [
          {
            id: 'Tren ini tidak kebal. Rekonsiliasi geopolitik besar, reformasi sistem pembayaran internasional, atau periode panjang stabilitas dolar dapat mengurangi urgensi diversifikasi. Namun tidak satu pun dari skenario itu tampak dekat — dan cadangan bank sentral bergerak lambat, sehingga tren ini diukur dalam tahun, bukan kuartal.',
            en: 'The trend is not invincible. A major geopolitical reconciliation, reform of international payment systems, or a long stretch of dollar stability could reduce the urgency to diversify. None of these scenarios looks near, however — and central-bank reserves move slowly, so this trend is measured in years, not quarters.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Emas tidak dapat dibekukan oleh pihak ketiga — dan bagi bank sentral pasca-2022, kalimat itu bernilai 1.000 ton per tahun.',
      en: 'Gold cannot be frozen by a third party — and to post-2022 central banks, that sentence is worth 1,000 tonnes a year.',
    },
    callout: 'reserves',
    image: withBase('/article-central-banks.png'),
    publishedAt: Date.parse('2026-09-10T09:15:00Z'),
    readMinutes: 9,
    author: TEAM,
  },
  {
    slug: 'gold-vs-stocks-2026',
    category: 'compare',
    title: {
      id: 'Emas vs Saham: Mana yang Lebih Baik untuk 2026?',
      en: 'Gold vs Stocks: Which Wins in 2026?',
    },
    excerpt: {
      id: 'Korelasi emas dengan ekuitas mendekati nol tahun ini — tepat ketika obligasi gagal menjadi diversifier. Kami menimbang data return, risiko, dan alokasi ideal untuk tiap profil investor.',
      en: 'Gold’s correlation with equities is near zero this year — precisely when bonds have failed as diversifiers. We weigh return, risk, and the right allocation for each investor profile.',
    },
    sections: [
      {
        heading: { id: 'Membandingkan yang Tak Sebanding', en: 'Comparing the Incomparable' },
        paragraphs: [
          {
            id: 'Pertanyaan "mana yang lebih baik" sebenarnya keliru, karena emas dan saham menjawab kebutuhan berbeda. Saham adalah klaim atas pertumbuhan ekonomi dan laba perusahaan; emas adalah asuransi terhadap kegagalan sistem moneter dan gejolak. Portofolio yang sehat bukan memilih salah satu, melainkan menentukan dosis masing-masing.',
            en: 'The question "which is better" is the wrong one, because gold and stocks answer different needs. Equities are a claim on economic growth and corporate earnings; gold is insurance against monetary-system stress and upheaval. A healthy portfolio does not pick one — it doses both.',
          },
          {
            id: 'Dalam 25 tahun terakhir, emas membukukan imbal hasil tahunan yang mengejutkan banyak orang: bersaing ketat dengan indeks saham global, dengan drawdown yang lebih dangkal pada setiap krisis besar — 2008, 2020, dan episode 2022. Yang sering dilupakan adalah bahwa perbandingan selalu sensitif terhadap titik awal; dekade 2010-an milik saham, dekade 2020-an sejauh ini milik emas.',
            en: 'Over the past 25 years, gold’s annualized return has surprised many: running neck-and-neck with global equity indices, with shallower drawdowns in every major crisis — 2008, 2020, and the 2022 episode. What is often forgotten is that the comparison is start-point sensitive; the 2010s belonged to stocks, the 2020s so far belong to gold.',
          },
        ],
      },
      {
        heading: { id: 'Korelasi Nol Adalah Hadiah', en: 'Zero Correlation Is the Gift' },
        paragraphs: [
          {
            id: 'Korelasi rolling 90 hari antara XAU/USD dan indeks ekuitas global saat ini mendekati nol. Dalam bahasa portofolio, itu berarti emas memberikan manfaat diversifikasi maksimum tepat ketika diversifier tradisional — obligasi pemerintah — gagal menjalankan tugasnya seperti pada 2022, ketika saham dan obligasi jatuh bersamaan.',
            en: 'The rolling 90-day correlation between XAU/USD and global equity indices currently sits near zero. In portfolio terms, that means gold delivers maximum diversification benefit precisely when traditional diversifiers — government bonds — failed at their job, as in 2022 when stocks and bonds fell together.',
          },
          {
            id: 'Simulasi portofolio menunjukkan menambahkan alokasi emas 10% ke portofolio 60/40 klasik secara historis menurunkan drawdown maksimum sekitar 2 poin persentase tanpa banyak mengorbankan imbal hasil jangka panjang. Rasio Sharpe portofolio justru membaik.',
            en: 'Portfolio simulations show that adding a 10% gold sleeve to a classic 60/40 portfolio has historically cut the maximum drawdown by about 2 percentage points without sacrificing much long-term return. The portfolio’s Sharpe ratio actually improves.',
          },
        ],
      },
      {
        heading: { id: 'Alokasi untuk Tiap Profil', en: 'Allocations by Profile' },
        paragraphs: [
          {
            id: 'Sebagai kerangka kasar: investor konservatif dapat mempertimbangkan 15–20% emas, profil moderat 8–12%, dan agresif 5% sebagai penyeimbang. Angka pasti bergantung pada horizon, kewajiban, dan toleransi melihat angka merah. Yang pasti salah adalah alokasi 0% di tengah rezim ketidakpastian makro seperti sekarang.',
            en: 'As a rough framework: conservative investors might consider 15–20% in gold, moderate profiles 8–12%, and aggressive ones 5% as a ballast. The exact number depends on horizon, liabilities, and tolerance for seeing red. What is clearly wrong is a 0% allocation amid the current regime of macro uncertainty.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Portofolio yang sehat bukan memilih emas atau saham — melainkan menentukan dosis masing-masing.',
      en: 'A healthy portfolio does not choose gold or stocks — it doses both.',
    },
    callout: 'compare',
    image: withBase('/article-gold-vs-stocks.png'),
    publishedAt: Date.parse('2026-09-05T13:00:00Z'),
    readMinutes: 8,
    author: TEAM,
  },
  {
    slug: 'gold-silver-ratio-hidden-signal',
    category: 'market',
    title: {
      id: 'Rasio Emas-Perak: Sinyal Tersembunyi Pasar Logam',
      en: "The Gold-Silver Ratio: The Metals Market's Hidden Signal",
    },
    excerpt: {
      id: 'Rasio di atas 80 secara historis menandakan perak relatif murah. Tetapi mean-reversion tanpa jadwal bukanlah strategi — begini cara menggunakan rasio dengan benar.',
      en: 'A ratio above 80 has historically flagged silver as relatively cheap. But mean-reversion without a schedule is not a strategy — here is how to use the ratio properly.',
    },
    sections: [
      {
        heading: { id: 'Apa Arti Rasio Ini', en: 'What the Ratio Means' },
        paragraphs: [
          {
            id: 'Rasio emas/perak mengukur berapa ounce perak yang dibutuhkan untuk membeli satu ounce emas. Rata-rata 10 tahun berada di kisaran 68; ketika rasio menembus 80, perak secara historis tergolong murah relatif terhadap emas. Rasio ini adalah salah satu indikator tertua di pasar komoditas — digunakan pedagang sejak abad ke-19.',
            en: 'The gold-silver ratio measures how many ounces of silver are needed to buy one ounce of gold. The 10-year average sits around 68; when the ratio breaks above 80, silver has historically been cheap relative to gold. It is one of the oldest indicators in commodity markets — used by traders since the 19th century.',
          },
          {
            id: 'Logika ekonominya sederhana: emas adalah logam moneter murni, sedangkan perak adalah hibrida — separuh permintaannya industri (panel surya, elektronik, kendaraan listrik). Ketika pasar takut, uang mengalir ke emas lebih dulu dan rasio melebar; ketika kepercayaan pulih, perak mengejar dengan beta sekitar dua kali lipat.',
            en: 'The economic logic is simple: gold is a pure monetary metal, while silver is a hybrid — half its demand is industrial (solar panels, electronics, EVs). When fear dominates, money flows into gold first and the ratio widens; when confidence returns, silver catches up with roughly twice the beta.',
          },
        ],
      },
      {
        heading: { id: 'Mean-Reversion Tanpa Jadwal', en: 'Mean-Reversion Without a Schedule' },
        paragraphs: [
          {
            id: 'Masalahnya: rasio tinggi bisa bertahan bertahun-tahun. Rasio di atas 80 di awal 1990-an butuh hampir satu dekade untuk kembali ke rata-rata. Mean-reversion adalah hukum statistik, bukan janji waktu. Investor yang masuk terlalu awal dengan posisi terlalu besar sering menyerah tepat sebelum pembalikan terjadi.',
            en: 'The catch: a high ratio can persist for years. The above-80 readings of the early 1990s took nearly a decade to revert to average. Mean-reversion is a statistical law, not a schedule. Investors who enter too early with oversized positions often capitulate just before the reversal.',
          },
          {
            id: 'Pendekatan yang lebih masuk akal adalah memperlakukan rasio sebagai penentu porsi, bukan pemicu masuk. Ketika rasio jauh di atas rata-rata, arahkan sebagian kecil alokasi logam ke perak dengan horizon multi-tahun; ketika jatuh di bawah 60, pertimbangkan kembali ke emas. Volatilitas perak dua kali lipat — ukuran posisi harus mencerminkan itu.',
            en: 'A saner approach treats the ratio as a position sizer, not an entry trigger. When the ratio sits far above average, direct a small slice of your metals allocation to silver with a multi-year horizon; when it falls below 60, consider rotating back to gold. Silver’s volatility is double — position size should reflect that.',
          },
        ],
      },
      {
        heading: { id: 'Situasi Saat Ini', en: 'Where We Stand Now' },
        paragraphs: [
          {
            id: 'Dengan rasio di wilayah 80-an, sinyal historis mengatakan perak tertinggal — dan defisit pasokan fisik perak lima tahun berturut-turut memperkuat argumen itu. Namun katalisnya kemungkinan siklikal: percepatan industri hijau atau reli emas fase akhir, ketika uang ritel mencari "emas yang lebih murah". Keduanya sulit dijadwalkan; karena itu, porsi kecil dan kesabaran panjang adalah satu-satunya cara bermain yang rasional.',
            en: 'With the ratio in the 80s, the historical signal says silver is lagging — and five consecutive years of physical silver supply deficits strengthen that case. But the catalyst is likely cyclical: an acceleration of green industry, or the late phase of a gold rally when retail money hunts for "cheaper gold". Neither can be scheduled; a small position and long patience are the only rational way to play it.',
          },
        ],
      },
    ],
    pullQuote: {
      id: 'Mean-reversion adalah hukum statistik, bukan janji waktu. Rasio menentukan porsi, bukan pemicu masuk.',
      en: 'Mean-reversion is a statistical law, not a schedule. The ratio sizes positions — it does not trigger entries.',
    },
    callout: 'ratio',
    image: withBase('/article-silver-correlation.png'),
    publishedAt: Date.parse('2026-09-01T06:45:00Z'),
    readMinutes: 6,
    author: TEAM,
  },
];

/** Newest first. */
export function sortedArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => b.publishedAt - a.publishedAt);
}

/** The article flagged `featured`, else the newest. */
export function featuredArticle(sorted: Article[]): Article | undefined {
  return sorted.find((a) => a.featured) ?? sorted[0];
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** Up to `count` related articles from the same category (falls back to newest). */
export function relatedArticles(article: Article, count = 2): Article[] {
  const same = sortedArticles().filter((a) => a.slug !== article.slug && a.category === article.category);
  const rest = sortedArticles().filter((a) => a.slug !== article.slug && a.category !== article.category);
  return [...same, ...rest].slice(0, count);
}
