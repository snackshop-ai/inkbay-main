import assert from 'node:assert/strict';
import React from 'react';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nProvider } from '../i18n';
import { R38FeatureGate } from './R38FeatureGate';

test('gated module explains preview limits without offering a fake action', () => {
  const markup = renderToStaticMarkup(
    <I18nProvider language="en">
      <R38FeatureGate title="Withdraw INK to Pi">
        <p>Recipient checks are not connected.</p>
      </R38FeatureGate>
    </I18nProvider>
  );

  assert.match(markup, /role="note"/);
  assert.match(markup, /SERVER GATE · PREVIEW/);
  assert.match(markup, /cannot create an authoritative record/);
  assert.match(markup, /Recipient checks are not connected/);
  assert.doesNotMatch(markup, /<button/);
});
