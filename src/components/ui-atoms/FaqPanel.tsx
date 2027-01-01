/**
 * FaqPanel — questions and answers, all open (so readers and crawlers see
 * the same text), two columns on wide screens.
 */
import type { ReactNode } from 'react';
import { registerStrings, useI18n } from '@/lib/i18n';
import type { FaqItem } from '@/lib/brands';
import { Panel } from './Panel';

registerStrings({
  'faq.title': { id: 'Pertanyaan umum', en: 'Common questions' },
});

export function FaqPanel({ items, className, children }: { items: FaqItem[]; className?: string; children?: ReactNode }) {
  const { t } = useI18n();
  return (
    <Panel title={t('faq.title')} className={className}>
      <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
        {items.map(({ q, a }) => (
          <div key={q}>
            <h3 className="font-display text-base font-medium text-t1">{q}</h3>
            <p className="mt-1.5 text-sm leading-[1.65] text-t2">{a}</p>
          </div>
        ))}
      </div>
      {children}
    </Panel>
  );
}
