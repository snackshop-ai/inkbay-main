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
      return ['refresh_status'];
    case 'unknown':
      return ['refresh_status', 'contact_support'];
    case 'confirmed':
    case 'failed':
    case 'cancelled':
      return ['view_receipt'];
  }
}
