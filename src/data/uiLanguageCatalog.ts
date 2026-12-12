import { AppLanguage } from '../types';

export interface UiLanguageCatalogEntry {
  code: AppLanguage;
  english: string;
  native: string;
  vietnamese: string;
}

export const UI_LANGUAGE_CATALOG: UiLanguageCatalogEntry[] = [
  { code: 'en', english: 'English', native: 'English', vietnamese: 'Tiếng Anh' },
  { code: 'vi', english: 'Vietnamese', native: 'Tiếng Việt', vietnamese: 'Tiếng Việt' },
  { code: 'zh', english: 'Chinese', native: '简体中文', vietnamese: 'Tiếng Trung' },
  { code: 'ja', english: 'Japanese', native: '日本語', vietnamese: 'Tiếng Nhật' },
  { code: 'ko', english: 'Korean', native: '한국어', vietnamese: 'Tiếng Hàn' },
  { code: 'es', english: 'Spanish', native: 'Español', vietnamese: 'Tiếng Tây Ban Nha' },
  { code: 'fr', english: 'French', native: 'Français', vietnamese: 'Tiếng Pháp' },
  { code: 'de', english: 'German', native: 'Deutsch', vietnamese: 'Tiếng Đức' },
  { code: 'pt', english: 'Portuguese', native: 'Português', vietnamese: 'Tiếng Bồ Đào Nha' },
  { code: 'ru', english: 'Russian', native: 'Русский', vietnamese: 'Tiếng Nga' },
  { code: 'id', english: 'Indonesian', native: 'Bahasa Indonesia', vietnamese: 'Tiếng Indonesia' },
  { code: 'th', english: 'Thai', native: 'ภาษาไทย', vietnamese: 'Tiếng Thái' },
];
