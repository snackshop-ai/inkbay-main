export type StoryFormat = 'truyen_chu' | 'truyen_tranh';

export type StoryGenre =
  | 'Tiên Hiệp / Huyền Huyễn'
  | 'Ngôn Tình / Lãng Mạn'
  | 'Hành Động / Phiêu Lưu'
  | 'Đô Thị / Đời Thường'
  | 'Trinh Thám / Kinh Dị'
  | 'Khoa Huyễn / Hệ Thống'
  | 'Lịch Sử / Kiếm Hiệp'
  | 'Hài Hước / Đời Vui';

export const APP_LANGUAGES = [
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
] as const;

export type AppLanguage = (typeof APP_LANGUAGES)[number];
export type ContentLanguageCode = AppLanguage;

export type TabKey = 'kham_pha' | 'tu_sach' | 'sang_tac' | 'vi' | 'ho_so';

export interface ComicPanel {
  caption: string;
  sceneType: 'mountain' | 'duel' | 'pavilion' | 'lantern';
  dialogue: string;
}

export interface StoryChapter {
  id: string;
  number: number;
  title: string;
  inkCost: number; // 0 = free
  mintedCount: number;
  maxMintSupply: number;
  publishedAt: string;
  isDraft?: boolean;
  isAiTranslated?: boolean;
  paragraphs?: string[];
  translations?: Partial<Record<ContentLanguageCode, { title: string; paragraphs: string[] }>>;
  panels?: ComicPanel[];
}

export interface StoryComment {
  id: string;
  storyId: string;
  author: string;
  roleTag?: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface Story {
  id: string;
  title: string;
  author: string;
  authorWallet: string;
  authorBio?: string;
  format: StoryFormat;
  genre: StoryGenre;
  originalLanguage: ContentLanguageCode;
  targetLanguages: ContentLanguageCode[];
  summary: string;
  stakedInk: number;
  reads: number;
  status: 'Đang ra' | 'Hoàn thành';
  coverVariant:
    | 'crimson_peak'
    | 'bamboo_moon'
    | 'jade_sword'
    | 'lotus_scroll'
    | 'ink_phoenix'
    | 'azure_sea';
  sealText: string;
  originType?: 'original' | 'web2';
  lifecycleStatus?: 'ACTIVE' | 'WIND_DOWN';
  isDraft?: boolean;
  customCoverUrl?: string;
  freeChaptersCount?: number;
  chapters: StoryChapter[];
}

export interface TransactionRecord {
  id: string;
  type:
    | 'faucet'
    | 'stake'
    | 'unstake'
    | 'unlock'
    | 'tip'
    | 'publish'
    | 'pi_deposit'
    | 'pi_withdraw'
    | 'vault_lock'
    | 'reward'
    | 'translation';
  label: string;
  amountInk: number;
  amountPi?: number;
  status?: 'Hoàn tất' | 'Escrow' | 'Đang chờ 30 ngày';
  sourceCategory?: 'unlock_invite' | 'tip_pi' | 'deposit_review_report' | 'stake_terms';
  ledgerStatus?:
    | 'available'
    | 'locked_by_policy'
    | 'pending_review'
    | 'refunded'
    | 'revoked'
    | 'completed'
    | 'staking';
  subtitle?: string;
  impactText?: string;
  lockedDeltaInk?: number;
  timestamp: string;
  reference: string;
  note?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

export interface TranslationJob {
  id: string;
  storyId: string;
  storyTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  sourceLang: ContentLanguageCode;
  targetLang: ContentLanguageCode;
  bountyInk: number;
  wordCount: number;
  status: 'Mở nhận' | 'Đang dịch' | 'Chờ duyệt' | 'Đã nghiệm thu';
  sourceExcerpt: string;
  draftTranslation?: string;
  translatorName?: string;
  aiAssisted?: boolean;
}

export type CertTrack = 'language_exam' | 'translator' | 'reviewer' | 'moderator';

export type LanguageCredentialRole = 'NATIVE' | 'TRANSLATOR' | 'REVIEWER' | 'MODERATOR';
export type LanguageCredentialStatus =
  | 'ACTIVE'
  | 'SUSPENDED'
  | 'REVOKED'
  | 'EXPIRED'
  | 'INACTIVE';

export type LanguageCredentialScope =
  | { role: 'NATIVE'; languageCode: ContentLanguageCode }
  | {
      role: 'TRANSLATOR';
      sourceLanguage: ContentLanguageCode;
      targetLanguage: ContentLanguageCode;
    }
  | {
      role: 'REVIEWER' | 'MODERATOR';
      languageCodes: ContentLanguageCode[];
      taskTypes: string[];
      market: string;
    };

export interface LanguageCredential {
  id: string;
  scope: LanguageCredentialScope;
  status: LanguageCredentialStatus;
  rubricVersion?: string;
  validFrom?: string;
  validUntil?: string;
}

export interface CertRecord {
  track: CertTrack;
  title: string;
  certified: boolean;
  score?: number;
  issuedAt?: string;
  certCode?: string;
  languageScope?: LanguageCredentialScope;
  languagePair?: {
    sourceLanguage: ContentLanguageCode;
    targetLanguage: ContentLanguageCode;
  };
  rankName?: string;
}

export interface ExamQuestion {
  id: string;
  track: CertTrack;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ModerationLane = 'P0' | 'P1' | 'P2';

export interface ViolationReport {
  id: string;
  storyTitle: string;
  lane?: ModerationLane;
  targetType: 'Truyện' | 'Bản dịch' | 'Bình luận';
  category:
    | 'Đạo văn / Sao chép'
    | 'Dịch máy kém chất lượng'
    | 'Nội dung vi phạm'
    | 'Gian lận Stake'
    | 'Nội dung cấm'
    | 'Đạo nhái'
    | 'Vi phạm bản quyền'
    | 'Nguồn giả / mạo danh'
    | 'Lý do khác';
  reporter: string;
  reporterCount?: number;
  reason: string;
  status: 'Chờ thẩm định' | 'Đã xử lý' | 'Bác bỏ';
  votesForPenalty: number;
  votesAgainst: number;
  penaltyInk: number;
  createdAt: string;
}

export interface AppSettings {
  appLanguage: AppLanguage;
  preferredReadingLanguages: ContentLanguageCode[];
  showAiTranslationWarning: boolean;
  comicMode: 'vertical' | 'paged';
  autoUnlockFreeChapters: boolean;
  novelTheme: 'light' | 'sepia' | 'dark';
  novelFontSize: number;
  novelLineHeight: 'normal' | 'wide' | 'extra_wide';
  comicAntiCopyWatermark: boolean;
  notificationsEnabled: boolean;
}
