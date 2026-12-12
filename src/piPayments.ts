import type {
  PiPayment,
  PiPaymentCallbacks,
  PiPaymentData,
} from './piSdk';

export const DEPOSIT_OFFER_HINT = Object.freeze({
  productId: 'test-ink-100',
  amount: 1.01,
  credit: 100,
  memo: 'InkBay Testnet deposit',
});

export interface DepositIntent {
  id: string;
  amountPi: string;
  creditInk: number;
  status: string;
}

export interface DepositOffer {
  productId: string;
  amount: number;
  credit: number;
  memo: string;
}

export interface CreatedDepositIntent {
  intent: DepositIntent;
  offer: DepositOffer;
}

export interface PaymentApproval {
  status: 'approved';
  intent: DepositIntent;
}

export interface PaymentCompletion {
  status: 'completed';
  balance: number;
  credited: boolean;
}

export type PaymentRecovery =
  | { status: 'pending' }
  | PaymentCompletion;

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export class PiPaymentsApiError extends Error {
  readonly status?: number;

  constructor(status?: number) {
    super(status === undefined
      ? 'InkBay API request could not be completed.'
      : `InkBay API request failed with status ${status}.`);
    this.name = 'PiPaymentsApiError';
    this.status = status;
  }
}

async function requestApi<T>(
  path: string,
  accessToken: string,
  init: RequestInit = {}
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}/api${path}`, {
      ...init,
      headers: {
        ...init.headers,
        Authorization: `Bearer ${accessToken}`,
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      },
    });

    if (!response.ok) {
      throw new PiPaymentsApiError(response.status);
    }

    return await response.json() as T;
  } catch (error) {
    if (error instanceof PiPaymentsApiError) {
      throw error;
    }
    throw new PiPaymentsApiError();
  }
}

export function createDepositIntent(accessToken: string): Promise<CreatedDepositIntent> {
  return requestApi('/pi/deposit-intents', accessToken, {
    method: 'POST',
    body: JSON.stringify({}),
  });
}

export async function fetchTestInkBalance(accessToken: string): Promise<number> {
  const result = await requestApi<{ balance: number }>('/wallet/test-ink', accessToken);
  return result.balance;
}

export function approvePiPayment(
  accessToken: string,
  paymentId: string
): Promise<PaymentApproval> {
  return requestApi(
    `/pi/payments/${encodeURIComponent(paymentId)}/approve`,
    accessToken,
    { method: 'POST', body: JSON.stringify({}) }
  );
}

export function completePiPayment(
  accessToken: string,
  paymentId: string,
  txid: string
): Promise<PaymentCompletion> {
  return requestApi(
    `/pi/payments/${encodeURIComponent(paymentId)}/complete`,
    accessToken,
    { method: 'POST', body: JSON.stringify({ txid }) }
  );
}

export function recoverPiPayment(
  accessToken: string,
  paymentId: string
): Promise<PaymentRecovery> {
  return requestApi(
    `/pi/payments/${encodeURIComponent(paymentId)}/recover`,
    accessToken,
    { method: 'POST', body: JSON.stringify({}) }
  );
}

export function getDepositPaymentData(
  created: CreatedDepositIntent
): PiPaymentData {
  return {
    amount: created.offer.amount,
    memo: created.offer.memo,
    metadata: {
      intentId: created.intent.id,
      productId: created.offer.productId,
    },
  };
}

export function createDepositPaymentCallbacks(
  accessToken: string,
  handlers: {
    onApproved?: (result: PaymentApproval) => void;
    onCompleted?: (result: PaymentCompletion) => void;
    onCancelled?: (paymentId: string) => void;
    onError?: (error: Error, payment?: PiPayment) => void;
  } = {}
): PiPaymentCallbacks {
  const reportError = (error: unknown, payment?: PiPayment) => {
    handlers.onError?.(
      new PiPaymentsApiError(
        error instanceof PiPaymentsApiError ? error.status : undefined
      ),
      payment
    );
  };

  return {
    onReadyForServerApproval: async (paymentId) => {
      try {
        handlers.onApproved?.(await approvePiPayment(accessToken, paymentId));
      } catch (error) {
        reportError(error, { identifier: paymentId });
        throw error;
      }
    },
    onReadyForServerCompletion: async (paymentId, txid) => {
      try {
        handlers.onCompleted?.(
          await completePiPayment(accessToken, paymentId, txid)
        );
      } catch (error) {
        reportError(error, { identifier: paymentId });
        throw error;
      }
    },
    onCancel: (paymentId) => handlers.onCancelled?.(paymentId),
    onError: (_error, payment) => reportError(undefined, payment),
  };
}
