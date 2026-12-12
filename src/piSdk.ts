export type PiAuthScope = 'username' | 'payments';

export interface PiAuthUser {
  uid: string;
  username: string;
}

export interface PiAuthResult {
  accessToken: string;
  user: PiAuthUser;
}

export interface PiPayment {
  identifier?: string;
  transaction?: {
    txid?: string;
  };
}

export interface PiPaymentData {
  amount: number;
  memo: string;
  metadata?: Record<string, unknown>;
}

export interface PiPaymentCallbacks {
  onReadyForServerApproval: (paymentId: string) => void | Promise<void>;
  onReadyForServerCompletion: (paymentId: string, txid: string) => void | Promise<void>;
  onCancel: (paymentId: string) => void;
  onError: (error: Error, payment?: PiPayment) => void;
}

export interface PiSdk {
  init(options: { version: '2.0'; sandbox: boolean }): void;
  authenticate(
    scopes: PiAuthScope[],
    onIncompletePaymentFound: (payment: PiPayment) => void
  ): Promise<PiAuthResult>;
  createPayment(
    paymentData: PiPaymentData,
    callbacks: PiPaymentCallbacks
  ): void;
}

declare global {
  interface Window {
    Pi?: PiSdk;
  }
}

let initialized = false;
let authenticationInProgress = false;

export async function authenticatePiUser(
  onIncompletePaymentFound: (payment: PiPayment) => void,
  scopes: readonly PiAuthScope[] = ['username']
): Promise<PiAuthResult> {
  const pi = window.Pi;
  if (!pi) {
    throw new Error('Không tìm thấy môi trường Pi. Hãy mở ứng dụng bằng Pi Browser hoặc Pi Sandbox.');
  }
  if (authenticationInProgress) {
    throw new Error('Yêu cầu đăng nhập Pi trước vẫn đang được xử lý.');
  }

  authenticationInProgress = true;
  try {
    if (!initialized) {
      pi.init({ version: '2.0', sandbox: true });
      initialized = true;
    }

    return await pi.authenticate([...scopes], onIncompletePaymentFound);
  } finally {
    authenticationInProgress = false;
  }
}
