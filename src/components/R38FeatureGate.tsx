import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useI18n } from '../i18n';
import { SoftCreamCard } from './ParchmentUI';

interface R38FeatureGateProps {
  title: string;
  children?: React.ReactNode;
}

export const R38FeatureGate: React.FC<R38FeatureGateProps> = ({ title, children }) => {
  const { t } = useI18n();
  const titleId = React.useId();

  return (
    <SoftCreamCard className="space-y-2 border border-[var(--theme-border-accent)]/25 bg-[var(--theme-bg-surface-raised)]">
      <section role="note" aria-labelledby={titleId} className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-danger)]" aria-hidden="true" />
        <div className="min-w-0 space-y-1.5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-[var(--theme-danger)] uppercase">
            {t('r38.gate.badge')}
          </p>
          <h3 id={titleId} className="font-serif-literary text-[15px] font-semibold text-[var(--theme-text-primary)]">
            {title}
          </h3>
          {children && <div className="text-[12.5px] leading-relaxed text-[var(--theme-text-secondary)]">{children}</div>}
          <p className="text-[12px] leading-relaxed text-[var(--theme-text-muted)]">{t('r38.gate.body')}</p>
        </div>
      </section>
    </SoftCreamCard>
  );
};
