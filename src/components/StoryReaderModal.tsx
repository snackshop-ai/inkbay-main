import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  Coins,
  Download,
  Flag,
  Lock,
  MessageSquare,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Unlock,
  User,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ContentLanguageCode, Story, StoryChapter, StoryComment } from '../types';
import { WORLD_LANGUAGES } from '../data/ecosystemData';
import { useI18n } from '../i18n';
import {
  BENEFICIARY_DISCOUNT_ENABLED,
  MARKET_POLICY_APPROVED,
  STAKING_BACKEND_CONNECTED,
} from '../demoGates';
import {
  InkBrushButton,
  ParchmentModalShell,
  ParchmentScrollBox,
  SealStampBadge,
  StoryCoverArt,
  SumiBrushButton,
  VermilionSealButton,
} from './ParchmentUI';
import { R38FeatureGate } from './R38FeatureGate';

interface StoryReaderModalProps {
  story: Story;
  allStories: Story[];
  username: string | null;
  inkBalance: number;
  userStake: number;
  isBookmarked: boolean;
  unlockedChapterIds: string[];
  comments: StoryComment[];
  showAiWarningSetting: boolean;
  defaultComicMode: 'vertical' | 'paged';
  defaultNovelTheme?: 'light' | 'sepia' | 'dark';
  defaultNovelFontSize?: number;
  defaultNovelLineHeight?: 'normal' | 'wide' | 'extra_wide';
  comicAntiCopyWatermark?: boolean;
  onClose: () => void;
  onSelectOtherStory: (story: Story) => void;
  onToggleBookmark: (storyId: string) => void;
  onStakeStory: (storyId: string, amount: number) => boolean;
  onUnlockChapter: (storyId: string, chapter: StoryChapter) => boolean;
  onTipAuthor: (story: Story, amount: number) => boolean;
  onAddComment: (storyId: string, content: string) => void;
  onLikeComment: (commentId: string) => void;
  onGoToWallet: () => void;
}

const ComicPanelScene: React.FC<{
  sceneType: 'mountain' | 'duel' | 'pavilion' | 'lantern';
  zoomed?: boolean;
}> = ({ sceneType, zoomed = false }) => {
  return (
    <svg
      viewBox="0 0 420 210"
      className={`w-full rounded-sm border border-[var(--inkwash-2a241e,var(--theme-border))] bg-gradient-to-b from-[var(--inkwash-f3ead8,var(--theme-gradient-start))] via-[var(--inkwash-e7d6b7,var(--theme-gradient-middle))] to-[var(--inkwash-d5bc92,var(--theme-gradient-end))] transition-all ${
        zoomed ? 'h-64 sm:h-72' : 'h-48'
      }`}
      fill="none"
    >
      {sceneType === 'mountain' && (
        <>
          <circle cx="330" cy="48" r="24" fill="var(--inkwash-a41d17,var(--theme-accent))" opacity="0.75" />
          <path d="M0 175 L95 88 L175 138 L265 62 L365 134 L420 108 L420 210 L0 210 Z" fill="var(--inkwash-3a342d,var(--theme-text-primary))" opacity="0.55" />
          <path d="M0 190 L125 130 L220 172 L320 118 L420 160 L420 210 L0 210 Z" fill="var(--inkwash-231f1a,var(--theme-text-primary))" opacity="0.78" />
          <path d="M72 132 L72 95 M62 110 L82 110" stroke="var(--inkwash-1e1b18,var(--theme-text-primary))" strokeWidth="2.5" />
        </>
      )}
      {sceneType === 'duel' && (
        <>
          <path d="M40 168 Q210 22 385 114" stroke="var(--inkwash-a41d17,var(--theme-accent))" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <path d="M60 182 L155 95" stroke="var(--inkwash-1e1b18,var(--theme-text-primary))" strokeWidth="4" strokeLinecap="round" />
          <path d="M350 178 L255 88" stroke="var(--inkwash-1e1b18,var(--theme-text-primary))" strokeWidth="4" strokeLinecap="round" />
          <circle cx="205" cy="108" r="28" stroke="var(--inkwash-1e1b18,var(--theme-text-primary))" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
          <path d="M0 186 H420" stroke="var(--inkwash-2a241e,var(--theme-text-primary))" strokeWidth="2" />
        </>
      )}
      {sceneType === 'pavilion' && (
        <>
          <circle cx="95" cy="52" r="22" fill="var(--inkwash-f7f0e2,var(--theme-text-on-strong))" stroke="var(--inkwash-4e463c,var(--theme-text-primary))" strokeWidth="1.5" />
          <path d="M135 98 L210 56 L285 98 Z" fill="var(--inkwash-2a241e,var(--theme-text-primary))" />
          <path d="M150 124 L210 88 L270 124 Z" fill="var(--inkwash-3f382f,var(--theme-text-primary))" />
          <rect x="172" y="124" width="76" height="54" stroke="var(--inkwash-2a241e,var(--theme-text-primary))" strokeWidth="2.5" fill="var(--inkwash-e7d6b7,var(--theme-text-primary))" />
          <path d="M120 178 H300" stroke="var(--inkwash-2a241e,var(--theme-text-primary))" strokeWidth="3" />
          <path d="M35 192 H385" stroke="var(--inkwash-6d6253,var(--theme-text-primary))" strokeWidth="1.5" opacity="0.6" />
        </>
      )}
      {sceneType === 'lantern' && (
        <>
          <rect x="0" y="0" width="420" height="210" fill="var(--inkwash-26211c,var(--theme-text-primary))" opacity="0.88" />
          {[90, 175, 255, 335].map((cx, i) => (
            <g key={cx}>
              <line x1={cx} y1="0" x2={cx} y2={48 + (i % 2) * 18} stroke="var(--inkwash-d4b98c,var(--theme-text-primary))" strokeWidth="1.5" />
              <ellipse
                cx={cx}
                cy={72 + (i % 2) * 18}
                rx="18"
                ry="24"
                fill="var(--inkwash-c7392b,var(--theme-accent))"
                stroke="var(--inkwash-e8cfa0,var(--theme-text-primary))"
                strokeWidth="1.5"
              />
              <ellipse cx={cx} cy={72 + (i % 2) * 18} rx="9" ry="14" fill="var(--inkwash-f4b768,var(--theme-warning))" opacity="0.6" />
            </g>
          ))}
          <path d="M0 174 H420" stroke="var(--inkwash-8f7247,var(--theme-warning))" strokeWidth="2" />
        </>
      )}
    </svg>
  );
};

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  allStories,
  username,
  inkBalance,
  userStake,
  isBookmarked,
  unlockedChapterIds,
  comments,
  showAiWarningSetting,
  defaultComicMode,
  defaultNovelTheme = 'sepia',
  defaultNovelFontSize = 18,
  defaultNovelLineHeight = 'wide',
  comicAntiCopyWatermark = true,
  onClose,
  onSelectOtherStory,
  onToggleBookmark,
  onStakeStory,
  onUnlockChapter,
  onTipAuthor,
  onAddComment,
  onLikeComment,
  onGoToWallet,
}) => {
  const { t, formatNumber } = useI18n();
  const [detailTab, setDetailTab] = useState<'chapters' | 'chat' | 'origin' | 'staking'>('chapters');
  const [activeChapter, setActiveChapter] = useState<StoryChapter | null>(null);
  const [selectedLang, setSelectedLang] = useState<ContentLanguageCode>(story.originalLanguage);
  const storyLanguages = [story.originalLanguage, ...story.targetLanguages];
  const getLanguageName = (code: ContentLanguageCode) =>
    WORLD_LANGUAGES.find((language) => language.code === code)?.native ?? code.toUpperCase();

  useEffect(() => {
    setSelectedLang(story.originalLanguage);
  }, [story.id, story.originalLanguage]);
  const [stakeInput, setStakeInput] = useState('50');
  const [stakeTermDays, setStakeTermDays] = useState(7);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState(defaultNovelFontSize);
  const [paperTheme, setPaperTheme] = useState<'parchment' | 'cream' | 'night'>(() => {
    if (defaultNovelTheme === 'light') return 'cream';
    if (defaultNovelTheme === 'dark') return 'night';
    return 'parchment';
  });
  const [comicMode, setComicMode] = useState<'vertical' | 'paged'>(defaultComicMode);
  const [comicPageIdx, setComicPageIdx] = useState(0);
  const [comicZoom, setComicZoom] = useState(false);

  // Sheets inside StoryDetail / Reader
  const [showAuthorSheet, setShowAuthorSheet] = useState(false);
  const [showChapterPicker, setShowChapterPicker] = useState(false);
  const [showAiWarningSheet, setShowAiWarningSheet] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showReaderSettings, setShowReaderSettings] = useState(false);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3200);
  };

  const handleOpenChapter = (chapter: StoryChapter) => {
    const isUnlocked = chapter.inkCost === 0 || unlockedChapterIds.includes(chapter.id);
    if (!isUnlocked) {
      if (story.lifecycleStatus === 'WIND_DOWN' && chapter.inkCost > 0) {
        showToast('WIND_DOWN: Không nhận bán mới; quyền đọc đã cấp vẫn được giữ.');
        return;
      }
      if (chapter.inkCost > 0 && !MARKET_POLICY_APPROVED) {
        showToast('GATE_DISABLED: Paid unlock chưa khả dụng trong bản xem thử.');
        return;
      }
      const ok = onUnlockChapter(story.id, chapter);
      if (!ok) {
        showToast('Không đủ INK để mở khóa chương. Hãy nhận INK miễn phí ở mục Ví.');
        return;
      }
      showToast(`Đã mở chương ${chapter.number} trong bản mô phỏng (-${chapter.inkCost} INK local).`);
    }
    setComicPageIdx(0);
    setActiveChapter(chapter);
    setShowChapterPicker(false);
    if (
      showAiWarningSetting &&
      selectedLang !== story.originalLanguage &&
      !chapter.translations?.[selectedLang]
    ) {
      setShowAiWarningSheet(true);
    }
  };

  const handleStake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!STAKING_BACKEND_CONNECTED) {
      showToast('GATE_DISABLED: Stake chưa được kết nối với backend có thẩm quyền.');
      return;
    }
    const amount = Number(stakeInput);
    if (!Number.isFinite(amount) || amount <= 0) {
      showToast('Vui lòng nhập số INK hợp lệ.');
      return;
    }
    const ok = onStakeStory(story.id, amount);
    if (!ok) {
      if (username && username === story.author) {
        showToast('Tác giả không thể tự stake vào tác phẩm của mình.');
        return;
      }
      showToast('Số dư INK không đủ. Vào mục Ví để nhận INK thử nghiệm.');
      return;
    }
    showToast(`Đã stake ${amount} INK vào "${story.title}".`);
  };

  const handleTip = () => {
    const ok = onTipAuthor(story, 10);
    if (!ok) {
      showToast('Cần tối thiểu 10 INK để tặng tác giả.');
      return;
    }
    showToast(`Đã gửi 10 INK tri ân tác giả ${story.author}.`);
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(story.id, commentText.trim());
    setCommentText('');
  };

  const authorStories = allStories.filter((s) => s.author === story.author);
  const totalStaked = story.stakedInk + userStake;
  const firstPaidChapter = story.chapters.find((chapter) => chapter.inkCost > 0);

  /* =========================
     1. IMMERSIVE READER / COMIC VIEW
     ========================= */
  if (activeChapter) {
    const activeIndex = story.chapters.findIndex((c) => c.id === activeChapter.id);
    const prevChapter = activeIndex > 0 ? story.chapters[activeIndex - 1] : null;
    const nextChapter =
      activeIndex < story.chapters.length - 1 ? story.chapters[activeIndex + 1] : null;

    const translated = activeChapter.translations?.[selectedLang];
    const chapterTitle = translated?.title || activeChapter.title;
    const chapterParagraphs = translated?.paragraphs || activeChapter.paragraphs || [];
    const isUsingFallbackAi =
      selectedLang !== story.originalLanguage && !translated && !activeChapter.panels;
    const handleDownloadChapter = () => {
      const text = `${story.title}\n${chapterTitle}\n\n${chapterParagraphs.join('\n\n')}`;
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${story.title}-${chapterTitle}.txt`.replace(/[<>:"/\\|?*]/g, '-');
      link.click();
      URL.revokeObjectURL(url);
    };

    const themeClasses = {
      parchment: 'parchment-canvas text-[var(--inkwash-1e1b18,var(--theme-text-primary))]',
      cream: 'bg-[var(--inkwash-fcf8ef,var(--theme-bg-surface-raised))] text-[var(--inkwash-221d17,var(--theme-text-primary))]',
      night: 'bg-[var(--inkwash-1c1917,var(--theme-bg-surface-strong))] text-[var(--inkwash-e7decb,var(--theme-text-on-strong))]',
    }[paperTheme];

    const panels = activeChapter.panels || [];
    const currentPanel = panels[comicPageIdx];

    return (
      <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-black/50 backdrop-blur-xs">
        <div className={`flex h-full w-full flex-col overflow-y-auto ${themeClasses}`}>
          {/* Sticky Reader Top Bar */}
          <div
            className={`sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-8 ${
              paperTheme === 'night'
                ? 'border-[var(--inkwash-3a332b,var(--theme-border))] bg-[var(--inkwash-1c1917,var(--theme-bg-surface-strong))]/95'
                : 'border-[var(--inkwash-2a241e,var(--theme-border))]/20 bg-[var(--inkwash-f3ead8,var(--theme-bg-surface-raised))]/95 backdrop-blur-sm'
            }`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveChapter(null)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13.5px] font-medium hover:bg-black/5 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t('common.back')}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowChapterPicker(true)}
                className="inline-flex min-h-[38px] items-center rounded px-2.5 py-1 text-[13px] text-[var(--inkwash-6d6253,var(--theme-text-muted))] hover:bg-black/5 cursor-pointer"
              >
                <span>{story.title} · Ch. {activeChapter.number}</span>
              </button>
            </div>

            {activeChapter.panels ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded border border-current/25 p-0.5 text-[11.5px]">
                  <button
                    type="button"
                    onClick={() => setComicMode('vertical')}
                    className={`rounded px-2.5 py-1 cursor-pointer ${
                      comicMode === 'vertical' ? 'bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))]' : ''
                    }`}
                  >
                    {t('reader.verticalScroll')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setComicMode('paged')}
                    className={`rounded px-2.5 py-1 cursor-pointer ${
                      comicMode === 'paged' ? 'bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))]' : ''
                    }`}
                  >
                    {t('reader.pagedPanels')}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setComicZoom((z) => !z)}
                  aria-label={t('reader.zoom')}
                  className="flex h-9 w-9 items-center justify-center rounded border border-current/25 hover:bg-black/5 cursor-pointer"
                >
                  {comicZoom ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadChapter}
                  className="inline-flex h-9 items-center gap-1 rounded px-2 text-[13px] font-medium hover:bg-black/5 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>{t('reader.download')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowReaderSettings((visible) => !visible)}
                  aria-expanded={showReaderSettings}
                  className="flex h-9 items-center justify-center rounded px-2 text-[15px] font-semibold hover:bg-black/5 cursor-pointer"
                >
                  Aa
                </button>
              </div>
            )}
          </div>

          {!activeChapter.panels && showReaderSettings && (
            <div className="sticky top-[57px] z-10 flex flex-wrap items-center justify-end gap-3 border-b border-[var(--inkwash-2a241e,var(--theme-border))]/15 bg-[var(--inkwash-f3ead8,var(--theme-bg-surface-raised))]/95 px-5 py-2 backdrop-blur-sm sm:px-8">
              <span className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('profile.fontSize')}</span>
              <button
                type="button"
                onClick={() => setFontSize((size) => Math.max(14, size - 1))}
                aria-label={t('profile.decreaseFont')}
                className="h-8 w-8 rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/25 hover:bg-black/5 cursor-pointer"
              >
                <Minus className="mx-auto h-3.5 w-3.5" />
              </button>
              <span className="font-mono-web3 w-6 text-center text-[12px]">{fontSize}</span>
              <button
                type="button"
                onClick={() => setFontSize((size) => Math.min(24, size + 1))}
                aria-label={t('profile.increaseFont')}
                className="h-8 w-8 rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/25 hover:bg-black/5 cursor-pointer"
              >
                <Plus className="mx-auto h-3.5 w-3.5" />
              </button>
              {(['parchment', 'cream', 'night'] as const).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setPaperTheme(theme)}
                  className={`rounded px-2 py-1 text-[11.5px] cursor-pointer ${
                    paperTheme === theme ? 'bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))]' : 'border border-current/20'
                  }`}
                >
                  {theme === 'parchment' ? 'Giấy cổ' : theme === 'cream' ? 'Sáng' : 'Đêm'}
                </button>
              ))}
            </div>
          )}

          {/* Reader Body */}
          <article className="mx-auto w-full max-w-4xl flex-1 px-5 py-5 sm:px-8">
            {activeChapter.panels && (
            <div className="mb-6 border-b border-current/15 pb-4">
              <p className="text-[12.5px] opacity-75">
                {story.title} · {selectedLang} · Ấn bản #{activeChapter.mintedCount}/
                {activeChapter.maxMintSupply}
              </p>
              <h1 className="font-serif-literary mt-1.5 text-[24px] font-bold sm:text-[28px]">
                {chapterTitle}
              </h1>
              {isUsingFallbackAi && (
                <button
                  type="button"
                  onClick={() => setShowAiWarningSheet(true)}
                  className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--inkwash-a41d17,var(--theme-danger))] underline cursor-pointer"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{t('reader.translationHint', { language: getLanguageName(selectedLang) })}</span>
                </button>
              )}
            </div>
            )}

            {feedback && (
              <div className="mb-4 rounded border border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))]/10 px-3.5 py-2 text-[13px] font-medium text-[var(--inkwash-8e1711,var(--theme-danger))]">
                {feedback}
              </div>
            )}

            {!activeChapter.panels && isUsingFallbackAi && (
              <button
                type="button"
                onClick={() => setShowAiWarningSheet(true)}
                className="mb-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--inkwash-a41d17,var(--theme-danger))] underline cursor-pointer"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{t('reader.translationHint', { language: getLanguageName(selectedLang) })}</span>
              </button>
            )}

            {activeChapter.panels ? (
              comicMode === 'vertical' ? (
                <div className="space-y-6">
                  {comicAntiCopyWatermark && (
                    <div className="rounded border border-current/15 bg-black/[0.03] px-3 py-2 text-[11.5px] opacity-75">
                      Watermark bản quyền InkBay · Tài khoản: {username ? `@${username}` : 'Khách'}
                    </div>
                  )}
                  {panels.map((panel, idx) => (
                    <div
                      key={idx}
                      className="rounded border border-current/20 bg-black/[0.03] p-4"
                    >
                      <p className="mb-2 text-[12px] font-medium opacity-75">{panel.caption}</p>
                      <ComicPanelScene sceneType={panel.sceneType} zoomed={comicZoom} />
                      <p
                        className="font-serif-literary mt-3 leading-relaxed"
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {panel.dialogue}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {comicAntiCopyWatermark && (
                    <div className="rounded border border-current/15 bg-black/[0.03] px-3 py-2 text-[11.5px] opacity-75">
                      Watermark bản quyền InkBay · Tài khoản: {username ? `@${username}` : 'Khách'}
                    </div>
                  )}
                  {currentPanel && (
                    <div className="rounded border border-current/20 bg-black/[0.03] p-4">
                      <div className="mb-2 flex items-center justify-between text-[12px] opacity-75">
                        <span>{currentPanel.caption}</span>
                        <span className="font-mono-web3">
                          Khung {comicPageIdx + 1}/{panels.length}
                        </span>
                      </div>
                      <ComicPanelScene sceneType={currentPanel.sceneType} zoomed={comicZoom} />
                      <p
                        className="font-serif-literary mt-3 leading-relaxed"
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {currentPanel.dialogue}
                      </p>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <SumiBrushButton
                      disabled={comicPageIdx <= 0}
                      onClick={() => setComicPageIdx((i) => Math.max(0, i - 1))}
                    >
                      ← Khung trước
                    </SumiBrushButton>
                    <SumiBrushButton
                      disabled={comicPageIdx >= panels.length - 1}
                      onClick={() => setComicPageIdx((i) => Math.min(panels.length - 1, i + 1))}
                      shapeSeed={1}
                    >
                      Khung tiếp →
                    </SumiBrushButton>
                  </div>
                </div>
              )
            ) : (
              <div className="space-y-5">
                {chapterParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className={`font-serif-literary ${
                      defaultNovelLineHeight === 'normal'
                        ? 'leading-[1.6]'
                        : defaultNovelLineHeight === 'extra_wide'
                          ? 'leading-[2.1]'
                          : 'leading-[1.85]'
                    }`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            )}

            {activeChapter.panels ? (
              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-6">
                <button
                  type="button"
                  disabled={!prevChapter}
                  onClick={() => prevChapter && handleOpenChapter(prevChapter)}
                  className="min-h-[42px] rounded-md border border-current/30 px-4 py-2 text-[13.5px] font-medium disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  Chương trước
                </button>
                <VermilionSealButton onClick={handleTip}>
                  <Coins className="h-4 w-4" />
                  <span>{t('reader.tipAuthor')}</span>
                </VermilionSealButton>
                <button
                  type="button"
                  disabled={!nextChapter}
                  onClick={() => nextChapter && handleOpenChapter(nextChapter)}
                  className="min-h-[42px] rounded-md border border-current/30 px-4 py-2 text-[13.5px] font-medium disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                >
                  Chương sau
                </button>
              </div>
            ) : (
              <div className="mt-14 space-y-5 border-t border-current/15 pt-5">
                {nextChapter && (
                  <VermilionSealButton
                    onClick={() => handleOpenChapter(nextChapter)}
                    className="w-full !min-h-[44px] !text-[15px]"
                  >
                    {nextChapter.inkCost > 0 && !unlockedChapterIds.includes(nextChapter.id)
                      ? `Chương ${nextChapter.number} · khóa · ${nextChapter.inkCost} INK`
                      : `Chương ${nextChapter.number} · tiếp tục đọc`}
                  </VermilionSealButton>
                )}

                <div className="grid grid-cols-3 gap-2">
                  <SumiBrushButton onClick={handleTip} className="w-full">
                    <Coins className="h-4 w-4" />
                    <span>{t('reader.support')}</span>
                  </SumiBrushButton>
                  <SumiBrushButton
                    onClick={() => {
                      setActiveChapter(null);
                      setDetailTab('staking');
                    }}
                    className="w-full"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{t('reader.stake')}</span>
                  </SumiBrushButton>
                  <SumiBrushButton
                    onClick={() =>
                      showToast('Quy trình báo cáo đang ở chế độ xem local; gửi báo cáo hiện chưa khả dụng.')
                    }
                    className="w-full"
                  >
                    <Flag className="h-4 w-4" />
                    <span>{t('reader.report')}</span>
                  </SumiBrushButton>
                </div>

                <p className="text-[12.5px] leading-relaxed text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                  Tác giả không được tự stake vào tác phẩm của mình để đảm bảo tính khách quan cho
                  bảng xếp hạng. Boost Score chỉ dùng để xếp hạng, không phải lợi nhuận.
                </p>

                <section className="border-t border-current/15 pt-4">
                  <h2 className="font-serif-literary mb-3 text-[19px] font-semibold">
                    Bình luận ({comments.length})
                  </h2>
                  <form onSubmit={handleSendComment} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(event) => setCommentText(event.target.value)}
                      placeholder={t('reader.commentPlaceholder')}
                      aria-label={t('reader.commentPlaceholder')}
                      className="min-w-0 flex-1 rounded-xl border border-[var(--inkwash-cbb793,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))]/80 px-3.5 py-2.5 text-[14px] placeholder:text-[var(--inkwash-796b59,var(--theme-text-muted))] focus:outline-none focus:ring-2 focus:ring-[var(--inkwash-a41d17,var(--theme-focus))]/40"
                    />
                    <VermilionSealButton type="submit" className="!min-h-[38px] !px-4">
                      Gửi
                    </VermilionSealButton>
                  </form>

                  {comments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {comments.map((comment) => (
                        <ParchmentScrollBox key={comment.id} className="px-3 py-2.5">
                          <div className="flex items-center justify-between gap-2 text-[12px]">
                            <strong>@{comment.author}</strong>
                            <span className="opacity-70">{comment.timestamp}</span>
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed">{comment.content}</p>
                        </ParchmentScrollBox>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}
          </article>
        </div>

        {/* Chapter Picker Sheet (ChapterPickerSheet) */}
        {showChapterPicker && (
          <ParchmentModalShell
            title={t('reader.chapterPicker')}
            subtitle={story.title}
            onClose={() => setShowChapterPicker(false)}
            maxWidthClass="max-w-lg"
          >
            <div className="space-y-2">
              {story.chapters.map((ch) => {
                const isCurrent = ch.id === activeChapter.id;
                const unlocked = ch.inkCost === 0 || unlockedChapterIds.includes(ch.id);
                return (
                  <ParchmentScrollBox
                    key={ch.id}
                    onClick={() => handleOpenChapter(ch)}
                    className="flex items-center justify-between gap-3 p-3"
                  >
                    <div className="min-w-0">
                      <p
                        className={`font-serif-literary truncate text-[14.5px] font-semibold ${
                          isCurrent ? 'text-[var(--inkwash-8e1711,var(--theme-danger))]' : 'text-[var(--inkwash-1e1b18,var(--theme-text-primary))]'
                        }`}
                      >
                        {ch.title}
                      </p>
                      <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                        {ch.publishedAt} · {ch.mintedCount}/{ch.maxMintSupply} bản
                      </p>
                    </div>
                    <span className="font-mono-web3 shrink-0 text-[12px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {isCurrent ? 'Đang đọc' : unlocked ? 'Đọc ngay' : `${ch.inkCost} INK`}
                    </span>
                  </ParchmentScrollBox>
                );
              })}
            </div>
          </ParchmentModalShell>
        )}

        {/* AI Translation Warning Sheet (AiTranslationWarningSheet) */}
        {showAiWarningSheet && (
          <ParchmentModalShell
            title={t('reader.aiWarningTitle')}
            subtitle={t('reader.aiWarningSubtitle')}
            onClose={() => setShowAiWarningSheet(false)}
            maxWidthClass="max-w-md"
          >
            <div className="space-y-4">
              <ParchmentScrollBox className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--inkwash-a41d17,var(--theme-danger))]" />
                  <div className="text-[13.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                    Chương này chưa có bản dịch được chứng nhận bởi Dịch giả cộng đồng cho ngôn ngữ{' '}
                    {t('reader.aiWarningBody', { language: getLanguageName(selectedLang) })}
                  </div>
                </div>
              </ParchmentScrollBox>
              <p className="text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                Nếu bạn có Chứng chỉ Dịch giả trên InkBay, bạn có thể vào mục{' '}
                {t('reader.aiWarningTranslator')}
              </p>
              <div className="flex justify-end gap-2">
                <VermilionSealButton onClick={() => setShowAiWarningSheet(false)}>
                  Đã hiểu, tiếp tục đọc
                </VermilionSealButton>
              </div>
            </div>
          </ParchmentModalShell>
        )}
      </div>
    );
  }

  /* =========================
     2. STORY DETAIL VIEW (MStoryDetailView)
     ========================= */
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
    >
      <div className="parchment-canvas relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border-2 border-[var(--inkwash-2a241e,var(--theme-border))] shadow-2xl sm:rounded-lg">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-[var(--inkwash-2a241e,var(--theme-border))]/20 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center gap-1 rounded px-1 text-[15px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))] hover:text-[var(--inkwash-8e1711,var(--theme-danger))] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>{t('common.back')}</span>
          </button>
          <div className="flex items-center gap-2">
            <SumiBrushButton onClick={() => onToggleBookmark(story.id)}>
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-[var(--inkwash-a41d17,var(--theme-accent))] text-[var(--inkwash-a41d17,var(--theme-danger))]' : ''}`} />
              <span>{isBookmarked ? 'Đã lưu tủ sách' : 'Lưu tủ sách'}</span>
            </SumiBrushButton>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--inkwash-1e1b18,var(--theme-text-primary))] hover:bg-[var(--inkwash-1e1b18,var(--theme-bg-surface-strong))]/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {feedback && (
            <div className="flex items-center justify-between gap-3 rounded border border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))]/10 px-3.5 py-2.5 text-[13px] font-medium text-[var(--inkwash-75110c,var(--theme-danger))]">
              <span>{feedback}</span>
              {inkBalance < 20 && (
                <button
                  type="button"
                  onClick={onGoToWallet}
                  className="shrink-0 font-semibold underline cursor-pointer"
                >
                  Mở Ví
                </button>
              )}
            </div>
          )}

          {/* Story Overview */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="w-32 shrink-0 sm:w-36">
              <StoryCoverArt
                variant={story.coverVariant}
                sealText={story.sealText}
                title={story.title}
                format={story.format}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--inkwash-8e1711,var(--theme-danger))]">
                {story.format === 'truyen_tranh' ? 'Truyện tranh' : 'Truyện chữ'} · {story.genre}
              </p>
              <h2 className="font-serif-literary text-[24px] font-bold leading-tight text-[var(--inkwash-1e1b18,var(--theme-text-primary))] sm:text-[28px]">
                {story.title}
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                <span>{t('common.author')}</span>
                <button
                  type="button"
                  onClick={() => setShowAuthorSheet(true)}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))] cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" />
                  <span>{story.author}</span>
                </button>
                <span aria-hidden="true">·</span>
                <span className="font-mono-web3 text-[12px]">
                  {t('reader.demoWallet', { wallet: story.authorWallet })}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <SealStampBadge text={t('reader.originBadge')} />
                <SealStampBadge text="CONTENT_PREVIEW · LOCAL" />
                <SealStampBadge
                  text={story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}
                />
                <SealStampBadge
                  text={t(story.originType === 'web2' ? 'reader.web2Origin' : 'reader.originalWork')}
                />
                <SealStampBadge
                  text={t('reader.translationCount', {
                    count: formatNumber(story.targetLanguages.length),
                  })}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px]">
                <span className="font-mono-web3 font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                  {t('reader.sampleReads', { count: formatNumber(story.reads) })}
                </span>
                <span className="theme-stake-badge font-mono-web3 font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                  {t('reader.stakedAmount', { amount: formatNumber(totalStaked) })}
                </span>
              </div>

              <p className="mt-3.5 font-serif-literary text-[14.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                {story.summary}
              </p>
            </div>
          </div>

          {/* Language & actions */}
          <ParchmentScrollBox className="rounded-lg border-2 border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-e3c98f,var(--theme-bg-warning))]/55 px-4 py-3">
            <p className="text-[13.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-warning))]">{t('reader.translationLanguages')}</p>
            <p className="mt-1 text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
              {storyLanguages.length > 1
                ? t('reader.chooseLanguage')
                : t('reader.noVerifiedTranslation')}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {storyLanguages.map((lang, idx) => (
                <InkBrushButton
                  key={lang}
                  variant="lang"
                  shapeSeed={idx}
                  active={selectedLang === lang}
                  onClick={() => setSelectedLang(lang)}
                >
                  {getLanguageName(lang)}
                </InkBrushButton>
              ))}
            </div>
          </ParchmentScrollBox>

          {firstPaidChapter && (
            <>
              <VermilionSealButton
                onClick={() => {
                  handleOpenChapter(firstPaidChapter);
                }}
                disabled={!MARKET_POLICY_APPROVED || story.lifecycleStatus === 'WIND_DOWN'}
                className="w-full !min-h-[48px] !text-[15px]"
              >
                {t('reader.unlockChapter', {
                  number: formatNumber(firstPaidChapter.number),
                  cost: formatNumber(firstPaidChapter.inkCost),
                })}
              </VermilionSealButton>
              {(!MARKET_POLICY_APPROVED || story.lifecycleStatus === 'WIND_DOWN') && (
                <p className="text-center text-[12px] leading-relaxed text-[var(--inkwash-7b3126,var(--theme-danger))]">
                  {story.lifecycleStatus === 'WIND_DOWN'
                    ? 'WIND_DOWN: Không nhận mở khóa mới; quyền đọc đã cấp vẫn được giữ.'
                    : 'GATE_DISABLED: Mở khóa trả phí tạm dừng đến khi market policy được phê duyệt.'}
                </p>
              )}
            </>
          )}

          <div className="grid grid-cols-3 gap-2">
            <SumiBrushButton
              onClick={() => onToggleBookmark(story.id)}
              className="w-full justify-center"
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-[var(--inkwash-a41d17,var(--theme-accent))] text-[var(--inkwash-a41d17,var(--theme-danger))]' : ''}`} />
              <span>{isBookmarked ? 'Đã lưu' : 'Lưu truyện'}</span>
            </SumiBrushButton>
            <SumiBrushButton
              onClick={() => setDetailTab('staking')}
              className="w-full justify-center"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t('reader.stake')}</span>
            </SumiBrushButton>
            <SumiBrushButton
              onClick={() => setDetailTab('chat')}
              className="w-full justify-center"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{t('reader.community')}</span>
            </SumiBrushButton>
          </div>

          <ParchmentScrollBox className="flex items-center justify-between px-3 py-2.5">
            <span className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              {t('reader.commentsSummary', {
                comments: formatNumber(comments.length),
                activity: formatNumber(0),
              })}
            </span>
            <button
              type="button"
              onClick={() => setDetailTab('origin')}
              className="text-[12.5px] font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))] underline cursor-pointer"
            >
              Nguồn gốc
            </button>
          </ParchmentScrollBox>

          {/* Tab 1: Chapters List */}
          {detailTab === 'chapters' && (
            <ParchmentScrollBox className="rounded-lg border-2 border-[var(--inkwash-2a241e,var(--theme-border))] p-3">
              <div className="mb-2 flex items-center justify-between border-b border-[var(--inkwash-2a241e,var(--theme-border))]/15 pb-2">
                <h3 className="font-serif-literary text-[16px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                  Mục lục · {story.format === 'truyen_tranh' ? 'Truyện tranh' : 'Tiếng Việt'}
                </h3>
                <span className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                  {t('reader.chapterSummary', {
                    chapters: formatNumber(story.chapters.length),
                    free: formatNumber(story.chapters.filter((chapter) => chapter.inkCost === 0).length),
                  })}
                </span>
              </div>
              <div className="space-y-1.5">
              {story.chapters.map((chapter) => {
                const isUnlocked =
                  chapter.inkCost === 0 || unlockedChapterIds.includes(chapter.id);
                return (
                  <ParchmentScrollBox
                    key={chapter.id}
                    onClick={() => handleOpenChapter(chapter)}
                    className="flex items-center justify-between gap-3 border-0 bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))]/60 px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="font-serif-literary truncate text-[15px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                        {String(chapter.number).padStart(2, '0')}  {chapter.title}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                        {chapter.publishedAt} · Ấn bản {chapter.mintedCount}/{chapter.maxMintSupply}
                      </p>
                    </div>
                    <div className="shrink-0">
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--inkwash-2d5a3b,var(--theme-success))]">
                          {chapter.inkCost === 0 ? (
                            <>
                              <Unlock className="h-3.5 w-3.5" />
                              <span>{t('reader.free')}</span>
                            </>
                          ) : (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{t('reader.owned')}</span>
                            </>
                          )}
                        </span>
                      ) : (
                        <span className="font-mono-web3 inline-flex items-center gap-1 rounded-[2px] border border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] px-2.5 py-1 text-[12px] font-semibold text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))]">
                          <Lock className="h-3 w-3" />
                          <span>{chapter.inkCost} INK</span>
                        </span>
                      )}
                    </div>
                  </ParchmentScrollBox>
                );
              })}
              </div>
            </ParchmentScrollBox>
          )}

          {/* Tab 2: MStoryStakingView */}
          {detailTab === 'staking' && (
            <div className="space-y-4">
              <ParchmentScrollBox className="p-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-serif-literary text-[16px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      Stake INK hộ đạo tác phẩm · demo
                    </p>
                    <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      Bạn đang stake:{' '}
                      <span className="font-mono-web3 font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                        {userStake.toLocaleString('en-US')} INK
                      </span>{' '}
                      · Khả dụng: {inkBalance.toLocaleString('en-US')} INK
                    </p>
                  </div>
                  <form onSubmit={handleStake} className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={stakeInput}
                      onChange={(e) => setStakeInput(e.target.value)}
                      aria-label={t('reader.stakeAmount')}
                      className="font-mono-web3 w-24 rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-2.5 py-2 text-[13.5px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]"
                    />
                    <VermilionSealButton type="submit" disabled={!STAKING_BACKEND_CONNECTED}>
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{t('reader.stake')}</span>
                    </VermilionSealButton>
                  </form>
                </div>

                <div className="mt-4 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3">
                  <div className="flex justify-between text-[12.5px]">
                    <label htmlFor="stake-term-days">{t('reader.lockTerm')}</label>
                    <strong>{stakeTermDays} ngày</strong>
                  </div>
                  <input
                    id="stake-term-days"
                    type="range"
                    min="7"
                    max="180"
                    value={stakeTermDays}
                    onChange={(event) => setStakeTermDays(Number(event.target.value))}
                    className="mt-1 w-full accent-[var(--inkwash-a41d17,var(--theme-focus))]"
                  />
                  <p className="text-[11.5px] leading-relaxed text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                    R2 hỗ trợ kỳ hạn 7–180 ngày và multiplier 1×/1.5×/2×/3×; không có APY. Bản demo
                    không tính multiplier hoặc ghi nhận stake.
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3 text-[12.5px]">
                  <div>
                    <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.storyPool')}</p>
                    <p className="font-mono-web3 font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {totalStaked.toLocaleString('en-US')} INK
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.discount')}</p>
                    <p className="font-mono-web3 font-semibold text-[var(--inkwash-7c5c22,var(--theme-text-primary))]">
                      {BENEFICIARY_DISCOUNT_ENABLED ? 'Đã bật · demo' : 'OFF · cần đủ consent'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.maturity')}</p>
                    <p className="font-mono-web3 font-semibold text-[var(--inkwash-2d5a3b,var(--theme-success))]">
                      Theo policy
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-[11.5px] leading-relaxed text-[var(--inkwash-75110c,var(--theme-danger))]">
                  Giảm giá 15% {BENEFICIARY_DISCOUNT_ENABLED ? 'đang bật trong demo' : 'mặc định OFF'} và
                  chỉ bật sau khi toàn bộ beneficiaries đồng ý. Stake hiện bị khóa vì chưa có
                  backend/contract.
                </p>
              </ParchmentScrollBox>
            </div>
          )}

          {/* Tab 3: StoryChat */}
          {detailTab === 'chat' && (
            <div className="space-y-3">
              <form onSubmit={handleSendComment} className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={
                    username
                      ? `Bình luận với tư cách @${username}...`
                      : 'Viết cảm nhận của bạn về bộ truyện...'
                  }
                  className="flex-1 rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-3 py-2 text-[13.5px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))] focus:outline-none focus:ring-2 focus:ring-[var(--inkwash-a41d17,var(--theme-focus))]"
                />
                <VermilionSealButton type="submit">
                  <Send className="h-3.5 w-3.5" />
                  <span>{t('reader.send')}</span>
                </VermilionSealButton>
              </form>

              {comments.length === 0 ? (
                <ParchmentScrollBox>
                  <p className="text-[13.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                    Chưa có thảo luận nào. Hãy là độc giả đầu tiên để lại bút tích!
                  </p>
                </ParchmentScrollBox>
              ) : (
                comments.map((cmt) => (
                  <ParchmentScrollBox key={cmt.id} className="p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-serif-literary text-[14px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                          @{cmt.author}
                        </span>
                        {cmt.roleTag && (
                          <span className="text-[11px] font-medium text-[var(--inkwash-8e1711,var(--theme-danger))]">
                            · {cmt.roleTag}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-[var(--inkwash-6d6253,var(--theme-text-muted))]">{cmt.timestamp}</span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                      {cmt.content}
                    </p>
                    <button
                      type="button"
                      onClick={() => onLikeComment(cmt.id)}
                      className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--inkwash-5e5446,var(--theme-text-primary))] hover:text-[var(--inkwash-8e1711,var(--theme-danger))] cursor-pointer"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      <span className="font-mono-web3">{cmt.likes}</span>
                    </button>
                  </ParchmentScrollBox>
                ))
              )}
            </div>
          )}

          {/* Tab 4: StoryOriginComponents */}
          {detailTab === 'origin' && (
            <ParchmentScrollBox className="space-y-3 p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[var(--inkwash-2d5a3b,var(--theme-success))]" />
                <h3 className="font-serif-literary text-[16px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                  Nguồn gốc &amp; rights snapshot
                </h3>
              </div>
              <R38FeatureGate title={t('reader.originBadge')}>
                <p>
                  Thông tin dưới đây chỉ là khai báo trong bản demo; chưa có rights review,
                  content hash có thẩm quyền hoặc chứng thực on-chain.
                </p>
                <p>
                  Tự khai báo nguồn gốc không đồng nghĩa với quyền đã được xác minh. Quyền hợp lệ phải
                  khớp đúng edition/version, manifest và phạm vi chương, thị trường, ngôn ngữ, định dạng,
                  hành động được cấp phép, hình thức thương mại, thời hạn hiệu lực và policy version.
                </p>
              </R38FeatureGate>
              <ParchmentScrollBox className="space-y-2 p-3 text-[12px] leading-relaxed text-[var(--theme-warning)]">
                <p className="font-semibold text-[var(--theme-warning)]">Phạm vi quyền · chưa có dữ liệu xác minh</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    ['Edition / manifest', 'Chưa có bản ghi server'],
                    ['Quyền đọc đã mua', 'Chưa có entitlement server'],
                    ['Chương / tài nguyên được cấp', 'Chưa có scope server'],
                    ['Trạng thái truy cập / lịch sử', 'Chưa có quyết định server'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded border border-[var(--theme-border-accent)]/10 bg-[var(--theme-bg-surface-raised)] p-2">
                      <p className="text-[10px] font-semibold text-[var(--theme-warning)]">{label}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-[var(--theme-warning)]">{value}</p>
                    </div>
                  ))}
                </div>
                <p>
                  Chủ thể/căn cứ · edition/manifest hash · chương/tài nguyên · lãnh thổ/thị trường ·
                  ngôn ngữ/định dạng · quyền sử dụng · thời hạn · phiên bản policy.
                </p>
                <p>
                  Trạng thái rights có thể gồm: nháp, đã gửi, cần bổ sung, hiệu lực đúng phạm vi, giới hạn,
                  tranh chấp, hết hạn, bị thay thế hoặc bị thu hồi. Không có trạng thái nào trong danh sách
                  này là kết quả thực của truyện đang xem.
                </p>
                <p className="text-[var(--theme-danger)]">
                  Hết hạn quyền không tự xóa quyền đọc đã mua và không tự tạo refund. Chỉ quyết định pháp lý
                  hoặc an toàn riêng từ máy chủ mới có thể hạn chế entitlement hiện hữu.
                </p>
                <p>
                  SAFE_READ_ONLY_HOLD chỉ chặn mở khóa trả phí mới tối đa 72 giờ; quyền đã mua vẫn tiếp tục
                  trừ khi có thẩm quyền pháp lý/an toàn riêng. LEGAL_ACCESS_SUSPENDED chỉ áp dụng đúng phạm vi
                  tài nguyên và thị trường trong quyết định.
                </p>
              </ParchmentScrollBox>
              <div className="grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
                <div>
                  <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.verificationStatus')}</p>
                  <p className="font-mono-web3 font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">LOCAL_UNVERIFIED</p>
                </div>
                <div>
                  <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.declaredWallet')}</p>
                  <p className="font-mono-web3 font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{story.authorWallet}</p>
                </div>
                <div>
                  <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.originDeclared')}</p>
                  <p className="font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    {story.originType === 'web2' ? 'Nguồn Web2' : 'Tự sáng tác'}
                  </p>
                </div>
                <div>
                  <p className="text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('reader.revenueSplit')}</p>
                  <p className="font-mono-web3 font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    70 / 20 / 4 / 1.5 / 0.5 / 3 / 1%
                  </p>
                </div>
              </div>
              <p className="border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3 text-[12px] leading-relaxed text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                Valid Read chưa được xác minh trong bản demo. Điều kiện hợp lệ phải theo policy hiện hành
                do máy chủ áp dụng; chỉ mở chương không tự tạo một lượt đọc được ghi nhận.
              </p>
            </ParchmentScrollBox>
          )}
        </div>
      </div>

      {/* AuthorProfileSheet */}
      {showAuthorSheet && (
        <ParchmentModalShell
          title={`Hồ sơ Tác giả: ${story.author}`}
          subtitle={`Ví demo · ${story.authorWallet}`}
          onClose={() => setShowAuthorSheet(false)}
          maxWidthClass="max-w-lg"
          headerRight={<SealStampBadge text={t('common.author')} size="md" />}
        >
          <div className="space-y-4">
            <ParchmentScrollBox className="p-4">
              <p className="text-[13.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                {story.authorBio ||
                  `Tác giả sáng tác độc quyền trong sandbox InkBay. Phong cách viết đậm chất thủy mặc, chú trọng chiều sâu thế giới quan và mô phỏng chia sẻ doanh thu.`}
              </p>
              <div className="mt-3 flex gap-5 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3 text-[12.5px]">
                <span>
                  Tác phẩm:{' '}
                  <strong className="font-mono-web3">{authorStories.length}</strong>
                </span>
                <span>
                  Tổng đọc:{' '}
                  <strong className="font-mono-web3">
                    {formatNumber(authorStories.reduce((a, b) => a + b.reads, 0))}
                  </strong>
                </span>
              </div>
            </ParchmentScrollBox>

            <div>
              <h3 className="font-serif-literary mb-2 text-[16px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Tác phẩm cùng tác giả
              </h3>
              <div className="space-y-2">
                {authorStories.map((s) => (
                  <ParchmentScrollBox
                    key={s.id}
                    onClick={() => {
                      setShowAuthorSheet(false);
                      onSelectOtherStory(s);
                    }}
                    className="flex items-center gap-3 p-3"
                  >
                    <div className="w-11 shrink-0">
                      <StoryCoverArt
                        variant={s.coverVariant}
                        sealText={s.sealText}
                        title={s.title}
                        format={s.format}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif-literary truncate text-[15px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                        {s.title}
                      </p>
                      <p className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                        {s.genre} · {s.chapters.length} chương
                      </p>
                    </div>
                    <MessageSquare className="h-4 w-4 shrink-0 text-[var(--inkwash-8e1711,var(--theme-danger))]" />
                  </ParchmentScrollBox>
                ))}
              </div>
            </div>
          </div>
        </ParchmentModalShell>
      )}
    </div>
  );
};
