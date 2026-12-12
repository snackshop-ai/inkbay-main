import assert from 'node:assert/strict';
import React from 'react';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nProvider } from '../i18n';
import { WalletOperationStatusCard } from './WalletOperationStatusCard';

test('UNKNOWN status renders the operation reference and only wired actions', () => {
  const markup = renderToStaticMarkup(
    <I18nProvider language="en">
      <WalletOperationStatusCard
        state="unknown"
        reference="pi-payment-123"
        onRefresh={() => undefined}
      />
    </I18nProvider>
  );

  assert.match(markup, /role="status"/);
  assert.match(markup, /We are verifying this payment/);
  assert.match(markup, /pi-payment-123/);
  assert.match(markup, /Check status/);
  assert.doesNotMatch(markup, /Contact support/);
  assert.equal((markup.match(/<button/g) ?? []).length, 1);
});
