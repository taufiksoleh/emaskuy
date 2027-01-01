/**
 * StaleBadge — "not updated for n days" next to retail prices older than a
 * day; nothing while they are fresh.
 */
import '@/lib/price-strings';
import { staleness, type AntamData } from '@/lib/antam';
import { useI18n } from '@/lib/i18n';
import { cn, fill } from '@/lib/utils';

export function StaleBadge({ data, now }: { data: AntamData; now?: number }) {
  const { t } = useI18n();
  const { ageDays, level } = staleness(data, now);
  if (level === 'fresh') return null;
  return (
    <span
      className={cn(
        'rounded-full border px-2 py-0.5 font-body text-[11px] font-medium',
        level === 'stale' ? 'border-down/40 bg-down/10 text-down' : 'border-goldline bg-gold/10 text-gold',
      )}
    >
      {fill(t('antam.stale'), { n: ageDays })}
    </span>
  );
}
