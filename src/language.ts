import {
  APP_LANGUAGES,
  type AppLanguage,
  type AppSettings,
  type ContentLanguageCode,
} from './types';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  appLanguage: 'en',
  preferredReadingLanguages: ['vi', 'en'],
  showAiTranslationWarning: true,
  comicMode: 'vertical',
  autoUnlockFreeChapters: true,
  novelTheme: 'sepia',
  novelFontSize: 18,
  novelLineHeight: 'wide',
  comicAntiCopyWatermark: true,
  notificationsEnabled: true,
};

export type AppSettingsRepair =
  | 'INVALID_JSON'
  | 'INVALID_SETTINGS'
  | 'MIGRATED_UI_LANGUAGE'
  | 'UNSUPPORTED_APP_LANGUAGE'
  | 'MIGRATED_READING_LANGUAGES'
  | 'INVALID_READING_LANGUAGES';

export interface AppSettingsReadResult {
  settings: AppSettings;
  repairs: AppSettingsRepair[];
}

const LEGACY_LANGUAGE_NAMES: Record<string, ContentLanguageCode> = {
  english: 'en',
  'tiếng anh': 'en',
  vietnamese: 'vi',
  'tiếng việt': 'vi',
  chinese: 'zh',
  '中文': 'zh',
  'tiếng trung': 'zh',
  japanese: 'ja',
  '日本語': 'ja',
  'tiếng nhật': 'ja',
  korean: 'ko',
  '한국어': 'ko',
  'tiếng hàn': 'ko',
  spanish: 'es',
  español: 'es',
  'tiếng tây ban nha': 'es',
  french: 'fr',
  français: 'fr',
  'tiếng pháp': 'fr',
  german: 'de',
  deutsch: 'de',
  'tiếng đức': 'de',
  portuguese: 'pt',
  português: 'pt',
  'tiếng bồ đào nha': 'pt',
  russian: 'ru',
  русский: 'ru',
  'tiếng nga': 'ru',
  indonesian: 'id',
  'bahasa indonesia': 'id',
  'tiếng indonesia': 'id',
  thai: 'th',
  'ภาษาไทย': 'th',
  'tiếng thái': 'th',
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const isAppLanguage = (value: unknown): value is AppLanguage =>
  typeof value === 'string' && APP_LANGUAGES.includes(value as AppLanguage);

export const normalizeContentLanguage = (value: unknown): ContentLanguageCode | null => {
  if (typeof value !== 'string') return null;
  if (isAppLanguage(value)) return value;
  return LEGACY_LANGUAGE_NAMES[value.trim().toLocaleLowerCase()] ?? null;
};

const validSettingOverrides = (value: Record<string, unknown>): Partial<AppSettings> => ({
  ...(typeof value.showAiTranslationWarning === 'boolean'
    ? { showAiTranslationWarning: value.showAiTranslationWarning }
    : {}),
  ...(value.comicMode === 'vertical' || value.comicMode === 'paged'
    ? { comicMode: value.comicMode }
    : {}),
  ...(typeof value.autoUnlockFreeChapters === 'boolean'
    ? { autoUnlockFreeChapters: value.autoUnlockFreeChapters }
    : {}),
  ...(value.novelTheme === 'light' || value.novelTheme === 'sepia' || value.novelTheme === 'dark'
    ? { novelTheme: value.novelTheme }
    : {}),
  ...(typeof value.novelFontSize === 'number' &&
  Number.isFinite(value.novelFontSize) &&
  value.novelFontSize >= 12 &&
  value.novelFontSize <= 40
    ? { novelFontSize: value.novelFontSize }
    : {}),
  ...(value.novelLineHeight === 'normal' ||
  value.novelLineHeight === 'wide' ||
  value.novelLineHeight === 'extra_wide'
    ? { novelLineHeight: value.novelLineHeight }
    : {}),
  ...(typeof value.comicAntiCopyWatermark === 'boolean'
    ? { comicAntiCopyWatermark: value.comicAntiCopyWatermark }
    : {}),
  ...(typeof value.notificationsEnabled === 'boolean'
    ? { notificationsEnabled: value.notificationsEnabled }
    : {}),
});

export const readAppSettings = (raw: string | null): AppSettingsReadResult => {
  if (raw === null) return { settings: DEFAULT_APP_SETTINGS, repairs: [] };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return {
      settings: DEFAULT_APP_SETTINGS,
      repairs: ['INVALID_JSON'],
    };
  }

  if (!isRecord(parsed)) {
    return {
      settings: DEFAULT_APP_SETTINGS,
      repairs: ['INVALID_SETTINGS'],
    };
  }

  const repairs: AppSettingsRepair[] = [];
  let appLanguage: AppLanguage = 'en';

  if (Object.prototype.hasOwnProperty.call(parsed, 'appLanguage')) {
    if (isAppLanguage(parsed.appLanguage)) {
      appLanguage = parsed.appLanguage;
    } else {
      repairs.push('UNSUPPORTED_APP_LANGUAGE');
    }
  } else if (Object.prototype.hasOwnProperty.call(parsed, 'uiLanguage')) {
    const migratedLanguage = normalizeContentLanguage(parsed.uiLanguage);
    if (migratedLanguage) {
      appLanguage = migratedLanguage;
      repairs.push('MIGRATED_UI_LANGUAGE');
    } else {
      repairs.push('UNSUPPORTED_APP_LANGUAGE');
    }
  }

  let preferredReadingLanguages = DEFAULT_APP_SETTINGS.preferredReadingLanguages;
  if (Array.isArray(parsed.preferredReadingLanguages)) {
    const normalized = parsed.preferredReadingLanguages
      .map(normalizeContentLanguage)
      .filter((language): language is ContentLanguageCode => language !== null);
    preferredReadingLanguages = [...new Set(normalized)];
    if (normalized.length !== parsed.preferredReadingLanguages.length) {
      repairs.push('INVALID_READING_LANGUAGES');
    } else if (
      parsed.preferredReadingLanguages.some(
        (language) => typeof language === 'string' && !isAppLanguage(language),
      )
    ) {
      repairs.push('MIGRATED_READING_LANGUAGES');
    }
  } else if (Object.prototype.hasOwnProperty.call(parsed, 'preferredReadingLanguages')) {
    repairs.push('INVALID_READING_LANGUAGES');
  }

  return {
    settings: {
      ...DEFAULT_APP_SETTINGS,
      ...validSettingOverrides(parsed),
      appLanguage,
      preferredReadingLanguages,
    },
    repairs,
  };
};
