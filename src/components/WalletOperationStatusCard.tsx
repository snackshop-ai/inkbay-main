import React from 'react';
import { AlertTriangle, CheckCircle2, CircleX, Clock3, Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useI18n } from '../i18n';
import type { MessageKey } from '../i18n';
import {
  presentWalletOperation,
  type WalletOperationAction,
  type WalletOperationState,
  type WalletOperationTone,
} from '../walletOperationState';

interface WalletOperationStatusCardProps {
  state: WalletOperationState;
  reference?: string | null;
  lastUpdated?: string | null;
  nextActionAt?: string | null;
  onRefresh?: () => void;
  onContactSupport?: () => void;
  onViewReceipt?: () => void;
}

const toneClasses: Record<WalletOperationTone, string> = {
  info: 'border-[var(--theme-info)] bg-[var(--theme-bg-info)] text-[var(--theme-text-primary)]',
  warning: 'border-[var(--theme-warning)] bg-[var(--theme-bg-warning)] text-[var(--theme-text-primary)]',
  success: 'border-[var(--theme-success)] bg-[var(--theme-bg-success)] text-[var(--theme-text-primary)]',
  error: 'border-[var(--theme-danger)] bg-[var(--theme-bg-danger)] text-[var(--theme-text-primary)]',
};

const actionLabels: Record<WalletOperationAction, MessageKey> = {
  refresh_status: 'wallet.operation.refresh',
  contact_support: 'wallet.operation.contactSupport',
  view_receipt: 'wallet.operation.viewReceipt',
};

const stateIcons = {
  processing: Clock3,
  unknown: AlertTriangle,
  confirmed: CheckCircle2,
  failed: CircleX,
  cancelled: Info,
} satisfies Record<WalletOperationState, LucideIcon>;

export const WalletOperationStatusCard: React.FC<WalletOperationStatusCardProps> = ({
  state,
  reference,
  lastUpdated,
  nextActionAt,
  onRefresh,
  onContactSupport,
  onViewReceipt,
}) => {
  const { t } = useI18n();
  const presentation = presentWalletOperation(state);
  const StateIcon = stateIcons[state];
  const handlers: Record<WalletOperationAction, (() => void) | undefined> = {
    refresh_status: onRefresh,
    contact_support: onContactSupport,
    view_receipt: onViewReceipt,
  };

  return (
    <section
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`space-y-2 rounded-lg border-l-4 p-3 ${toneClasses[presentation.tone]}`}
    >
      <p className="flex items-center gap-2 font-semibold">
        <StateIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
        {t(presentation.messageKey)}
      </p>
      {reference && <p>{t('wallet.operation.reference', { reference })}</p>}
      {lastUpdated && <p>{t('wallet.operation.lastUpdated', { time: lastUpdated })}</p>}
      {nextActionAt && <p>{t('wallet.operation.nextUpdate', { time: nextActionAt })}</p>}
      <div className="flex flex-wrap gap-2">
        {presentation.actions.map((action) => {
          const handler = handlers[action];
          return handler ? (
            <button
              key={action}
              type="button"
              onClick={handler}
              className="min-h-9 rounded border border-current px-3 text-sm font-medium hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {t(actionLabels[action])}
            </button>
          ) : null;
        })}
      </div>
    </section>
  );
};
