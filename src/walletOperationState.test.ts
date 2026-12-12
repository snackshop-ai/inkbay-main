import assert from 'node:assert/strict';
import test from 'node:test';
import {
  actionsForWalletOperation,
  fromPiCallbackError,
  fromPiRecovery,
  fromTestnetDepositStatus,
  presentWalletOperation,
} from './walletOperationState';
import { messages } from './i18n';

test('a pending recovery remains unknown and cannot create a retry action', () => {
  assert.equal(fromPiRecovery('pending'), 'unknown');
  assert.deepEqual(actionsForWalletOperation('unknown'), ['refresh_status', 'contact_support']);
});

test('a completed recovery is confirmed by the server result', () => {
  assert.equal(fromPiRecovery('completed'), 'confirmed');
  assert.deepEqual(actionsForWalletOperation('confirmed'), ['view_receipt']);
});

test('a callback error with a payment identifier remains unknown', () => {
  assert.equal(fromPiCallbackError(true), 'unknown');
});

test('a callback error without a payment identifier is a request failure', () => {
  assert.equal(fromPiCallbackError(false), 'failed');
});

test('idle hides the operation card and active payment states show processing', () => {
  assert.equal(fromTestnetDepositStatus('idle', false), null);
  assert.equal(fromTestnetDepositStatus('starting', false), 'processing');
  assert.equal(fromTestnetDepositStatus('awaiting_payment', false), 'processing');
});

test('an error with an unresolved payment id stays unknown', () => {
  assert.equal(fromTestnetDepositStatus('error', true), 'unknown');
  assert.equal(fromTestnetDepositStatus('error', false), 'failed');
});

test('terminal deposit states use the matching presentation', () => {
  assert.equal(fromTestnetDepositStatus('pending', true), 'unknown');
  assert.equal(fromTestnetDepositStatus('cancelled', false), 'cancelled');
  assert.equal(fromTestnetDepositStatus('completed', false), 'confirmed');
});

test('UNKNOWN presentation only offers status refresh and support', () => {
  assert.deepEqual(presentWalletOperation('unknown'), {
    messageKey: 'wallet.operation.unknown',
    tone: 'warning',
    actions: ['refresh_status', 'contact_support'],
  });
});

test('processing presentation does not offer a second payment action', () => {
  assert.deepEqual(presentWalletOperation('processing'), {
    messageKey: 'wallet.operation.processing',
    tone: 'info',
    actions: [],
  });
});

test('all wallet operation copy keys exist in the base locale', () => {
  const keys = [
    'wallet.operation.processing',
    'wallet.operation.unknown',
    'wallet.operation.confirmed',
    'wallet.operation.failed',
    'wallet.operation.cancelled',
    'wallet.operation.reference',
    'wallet.operation.lastUpdated',
    'wallet.operation.nextUpdate',
    'wallet.operation.refresh',
    'wallet.operation.contactSupport',
    'wallet.operation.viewReceipt',
  ] as const;

  for (const key of keys) {
    assert.ok(messages.en[key], `missing English message: ${key}`);
  }
});
