interface PiAuthUser {
  uid: string;
  username: string;
}

interface PiAuthResult {
  accessToken: string;
  user: PiAuthUser;
}

interface PiPayment {
  identifier?: string;
}

interface PiSdk {
  init(options: { version: '2.0'; sandbox: boolean }): void;
  authenticate(
    scopes: string[],
    onIncompletePaymentFound: (payment: PiPayment) => void
  ): Promise<PiAuthResult>;
}

declare global {
  interface Window {
    Pi?: PiSdk;
  }
}

let initialized = false;
let authenticationInProgress = false;

export async function authenticatePiUser(
  onIncompletePaymentFound: (payment: PiPayment) => void
): Promise<PiAuthUser> {
  const pi = window.Pi;
  if (!pi) {
    throw new Error('Pi SDK chưa khả dụng. Hãy mở ứng dụng bằng Pi Browser hoặc Pi Sandbox.');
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

    const auth = await pi.authenticate(['username'], onIncompletePaymentFound);
    return auth.user;
  } finally {
    authenticationInProgress = false;
  }
}
