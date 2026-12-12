import type { MessageKey } from './i18n';

export type WalletOperationState =
  | 'processing'
  | 'unknown'
  | 'confirmed'
  | 'failed'
  | 'cancelled';

export type WalletOperationAction =
  | 'refresh_status'
  | 'contact_support'
  | 'view_receipt';

export type WalletOperationTone = 'info' | 'warning' | 'success' | 'error';

export interface WalletOperationPresentation {
  messageKey: MessageKey;
  tone: WalletOperationTone;
  actions: WalletOperationAction[];
}

export function fromPiRecovery(status: 'pending' | 'completed'): WalletOperationState {
  return status === 'completed' ? 'confirmed' : 'unknown';
}

export function fromPiCallbackError(hasPaymentId: boolean): WalletOperationState {
  return hasPaymentId ? 'unknown' : 'failed';
}

export function fromTestnetDepositStatus(
  status:
    | 'idle'
    | 'starting'
    | 'awaiting_payment'
    | 'pending'
    | 'cancelled'
    | 'error'
    | 'completed',
  hasPaymentId: boolean,
): WalletOperationState | null {
  switch (status) {
    case 'idle':
      return null;
    case 'starting':
    case 'awaiting_payment':
      return 'processing';
    case 'pending':
      return 'unknown';
    case 'cancelled':
      return 'cancelled';
    case 'error':
      return fromPiCallbackError(hasPaymentId);
    case 'completed':
      return 'confirmed';
  }
}

export function actionsForWalletOperation(
  state: WalletOperationState,
): WalletOperationAction[] {
  switch (state) {
    case 'processing':
      return [];
    case 'unknown':
      return ['refresh_status', 'contact_support'];
    case 'confirmed':
    case 'failed':
    case 'cancelled':
      return ['view_receipt'];
  }
}

export function presentWalletOperation(
  state: WalletOperationState,
): WalletOperationPresentation {
  const actions = actionsForWalletOperation(state);

  switch (state) {
    case 'processing':
      return {
        messageKey: 'wallet.operation.processing',
        tone: 'info',
        actions,
      };
    case 'unknown':
      return {
        messageKey: 'wallet.operation.unknown',
        tone: 'warning',
        actions,
      };
    case 'confirmed':
      return {
        messageKey: 'wallet.operation.confirmed',
        tone: 'success',
        actions,
      };
    case 'failed':
      return {
        messageKey: 'wallet.operation.failed',
        tone: 'error',
        actions,
      };
    case 'cancelled':
      return {
        messageKey: 'wallet.operation.cancelled',
        tone: 'info',
        actions,
      };
  }
}
