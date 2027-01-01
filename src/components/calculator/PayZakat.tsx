/**
 * PayZakat — where to pay: the official BAZNAS page. EmasKuy takes no part
 * in the payment and earns nothing from it, and says so.
 */
import { ExternalLink } from 'lucide-react';
import { registerStrings, useI18n } from '@/lib/i18n';

const BAZNAS_PAY_URL = 'https://baznas.go.id/bayarzakat';

registerStrings({
  'pay.cta': { id: 'Bayar zakat di BAZNAS', en: 'Pay zakat at BAZNAS' },
  'pay.newTab': { id: '(buka di tab baru)', en: '(opens in a new tab)' },
  'pay.note': {
    id: 'Mengarah ke situs resmi BAZNAS. Anda juga bisa membayar lewat lembaga amil zakat resmi lain. EmasKuy tidak menerima dana zakat atau komisi.',
    en: 'Goes to the official BAZNAS site. You can also pay through another official zakat institution. EmasKuy receives no zakat money and no commission.',
  },
});

export function PayZakat({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <div className={className}>
      <a
        href={BAZNAS_PAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 font-display text-sm font-semibold text-bg0 transition-opacity hover:opacity-90"
      >
        {t('pay.cta')}
        <ExternalLink className="h-4 w-4" aria-hidden />
        <span className="sr-only">{t('pay.newTab')}</span>
      </a>
      <p className="mt-2 text-xs leading-relaxed text-t3">{t('pay.note')}</p>
    </div>
  );
}
