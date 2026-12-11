import assert from 'node:assert/strict';
import test from 'node:test';
import {
  actionsForWalletOperation,
  fromPiCallbackError,
  fromPiRecovery,
  fromTestnetDepositStatus,
} from './walletOperationState';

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
