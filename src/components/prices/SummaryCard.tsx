/**
 * SummaryCard — one price figure with a label and a note. The value shrinks
 * to the card width (cqi) instead of overflowing it, as in StatCard.
 */
import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

export function SummaryCard({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'gold' | 'down' }) {
  const fit = { '--fit': `calc(100cqi / ${Math.max(4, value.length) * 0.62})` } as CSSProperties;
  return (
    <div
      className={cn(
        'rounded-[10px] border bg-bg2 p-4 [container-type:inline-size]',
        tone === 'gold' ? 'border-goldline bg-gold/5' : 'border-hairline',
      )}
      style={fit}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-t3">{label}</p>
      <p
        className={cn(
          'mt-2 font-mono text-[length:min(20px,var(--fit))] font-semibold tabular md:text-[length:min(24px,var(--fit))]',
          tone === 'gold' ? 'text-gold' : tone === 'down' ? 'text-down' : 'text-t1',
        )}
      >
        {value}
      </p>
      {sub && <p className="mt-1.5 text-[11px] text-t3">{sub}</p>}
    </div>
  );
}
