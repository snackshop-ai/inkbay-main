import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_LANGUAGES } from './types';
import { messages, translate } from './i18n';

test('every supported locale defines the same complete message key set', () => {
  const expected = Object.keys(messages.en).sort();

  for (const language of APP_LANGUAGES) {
    assert.deepEqual(Object.keys(messages[language]).sort(), expected, language);
  }
});

test('message interpolation preserves supplied values', () => {
  assert.equal(translate('de', 'language.translations', { count: 3 }), '3 Übersetzungen');
  assert.equal(translate('vi', 'language.translations', { count: 2 }), '2 bản dịch');
});

test('UI dictionaries contain translations for every supported language', () => {
  assert.deepEqual(Object.keys(messages).sort(), [...APP_LANGUAGES].sort());
  assert.equal(translate('en', 'nav.bookshelf'), 'Bookshelf');
  assert.equal(translate('th', 'nav.bookshelf'), 'ชั้นหนังสือ');
});

test('P2 collection copy uses the server-based 720-hour deadline in every locale', () => {
  const staleDeadlinePhrases = [
    '30 days',
    '30 ngày',
    '30 天',
    '30日以内',
    '30일 안에',
    '30 días',
    '30 jours',
    '30 Tagen',
    '30 dias',
    '30 дней',
    '30 hari',
    '30 วัน',
  ];

  for (const language of APP_LANGUAGES) {
    const copy = messages[language]['wallet.moderatorDesc'];
    assert.match(copy, /720/, language);
    assert.ok(
      !staleDeadlinePhrases.some((phrase) => copy.includes(phrase)),
      `${language} still uses a calendar-day collection deadline`
    );
  }
});
