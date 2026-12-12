import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_LANGUAGES } from './types';
import { DEFAULT_APP_SETTINGS, readAppSettings } from './language';

test('supports exactly the twelve requested ISO language codes', () => {
  assert.deepEqual(APP_LANGUAGES, [
    'en',
    'vi',
    'zh',
    'ja',
    'ko',
    'es',
    'fr',
    'de',
    'pt',
    'ru',
    'id',
    'th',
  ]);
});

test('migrates legacy UI and reading language names without changing other settings', () => {
  const result = readAppSettings(
    JSON.stringify({
      uiLanguage: 'de',
      preferredReadingLanguages: ['Tiếng Việt', 'English'],
      comicMode: 'paged',
      notificationsEnabled: false,
    }),
  );

  assert.equal(result.settings.appLanguage, 'de');
  assert.deepEqual(result.settings.preferredReadingLanguages, ['vi', 'en']);
  assert.equal(result.settings.comicMode, 'paged');
  assert.equal(result.settings.notificationsEnabled, false);
  assert.ok(result.repairs.includes('MIGRATED_UI_LANGUAGE'));
  assert.ok(result.repairs.includes('MIGRATED_READING_LANGUAGES'));
});

test('prefers a valid app language and repairs an unsupported saved locale to English', () => {
  const current = readAppSettings(JSON.stringify({ appLanguage: 'zh', uiLanguage: 'vi' }));
  assert.equal(current.settings.appLanguage, 'zh');

  const invalid = readAppSettings(JSON.stringify({ appLanguage: 'xx' }));
  assert.equal(invalid.settings.appLanguage, 'en');
  assert.ok(invalid.repairs.includes('UNSUPPORTED_APP_LANGUAGE'));
});

test('uses defaults and reports malformed saved JSON', () => {
  const result = readAppSettings('{');
  assert.deepEqual(result.settings, DEFAULT_APP_SETTINGS);
  assert.ok(result.repairs.includes('INVALID_JSON'));
});
