import React, { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import {
  AppSettings,
  CertRecord,
  ContentLanguageCode,
  ModerationLane,
  TabKey,
  TranslationJob,
  ViolationReport,
} from '../types';
import { WHITEPAPER_SECTIONS, WORLD_LANGUAGES } from '../data/ecosystemData';
import { UI_LANGUAGE_CATALOG } from '../data/uiLanguageCatalog';
import { useI18n } from '../i18n';
import { APP_THEMES, type AppTheme } from '../theme';
import {
  DarkInkCard,
  GoldenBrushButton,
  InkBrushButton,
  ParchmentModalShell,
  ParchmentScrollBox,
  ScreenHeader,
  SealStampBadge,
  SoftCreamCard,
  SumiBrushButton,
  VermilionSealButton,
} from './ParchmentUI';
import {
  AssessmentCenterView,
  AssessmentAndCertsView,
  ReportCenterView,
  SimulationLabView,
  TranslatorPortalView,
} from './EcosystemHubViews';

export type ProfileSubScreen =
  | 'main'
  | 'translator'
  | 'assessment'
  | 'certificates'
  | 'reports'
  | 'simulation'
  | 'whitepaper'
  | 'settings';

interface ProfileViewProps {
  username: string | null;
  authorBio: string;
  inkBalance: number;
  followedAuthorsCount: number;
  readingCount: number;
  streakDays: number;
  certs: CertRecord[];
  translationJobs: TranslationJob[];
  reports: ViolationReport[];
  settings: AppSettings;
  theme: AppTheme;
  onUpdateTheme: (theme: AppTheme) => void;
  onConnectPi: () => void;
  onDisconnectPi: () => void;
  onUpdateProfile: (bio: string) => void;
  onGoToTab: (tab: TabKey) => void;
  onCreateReport: (
    storyTitle: string,
    targetType: ViolationReport['targetType'],
    category: ViolationReport['category'],
    reason: string,
    lane: ModerationLane
  ) => void;
  onRedeemInvite: (code: string) => boolean;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onResetLocalData: () => void;
  initialSubScreen?: ProfileSubScreen;
  onConsumeSubScreenHint?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  username,
  authorBio,
  followedAuthorsCount,
  readingCount,
  streakDays,
  certs,
  translationJobs,
  reports,
  settings,
  theme,
  onConnectPi,
  onDisconnectPi,
  onUpdateProfile,
  onCreateReport,
  onRedeemInvite,
  onUpdateSettings,
  onUpdateTheme,
  onResetLocalData,
  initialSubScreen,
  onConsumeSubScreenHint,
}) => {
  const { t } = useI18n();
  const [subScreen, setSubScreen] = useState<ProfileSubScreen>(initialSubScreen || 'main');

  useEffect(() => {
    if (initialSubScreen && initialSubScreen !== 'main') {
      setSubScreen(initialSubScreen);
      onConsumeSubScreenHint?.();
    }
  }, [initialSubScreen, onConsumeSubScreenHint]);
  const [inviteCodeInput, setInviteCodeInput] = useState('');
  const [inviteFeedback, setInviteFeedback] = useState<string | null>(null);

  // Modals matching screenshots
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editBioInput, setEditBioInput] = useState(authorBio);
  const [showUiLangSheet, setShowUiLangSheet] = useState(false);
  const [showWorldLangSheet, setShowWorldLangSheet] = useState(false);

  const certifiedCount = certs.filter((c) => c.certified).length;
  const modCert = certs.find((c) => c.track === 'moderator');
  const currentUiLangMeta =
    UI_LANGUAGE_CATALOG.find((language) => language.code === settings.appLanguage) ||
    UI_LANGUAGE_CATALOG.find((language) => language.code === 'en')!;
  const pinnedLanguages = UI_LANGUAGE_CATALOG;

  if (subScreen === 'translator') {
    return (
      <TranslatorPortalView
        jobs={translationJobs}
        onBack={() => setSubScreen('main')}
      />
    );
  }

  if (subScreen === 'certificates') {
    return (
      <AssessmentAndCertsView
        certs={certs}
        onBack={() => setSubScreen('main')}
      />
    );
  }

  if (subScreen === 'assessment') {
    return <AssessmentCenterView certs={certs} onBack={() => setSubScreen('main')} />;
  }

  if (subScreen === 'reports') {
    return (
      <ReportCenterView
        reports={reports}
        onCreateReport={onCreateReport}
        onBack={() => setSubScreen('main')}
      />
    );
  }

  if (subScreen === 'simulation') {
    return (
      <SimulationLabView
        onOpenReports={() => setSubScreen('reports')}
        onOpenAssessment={() => setSubScreen('assessment')}
        onBack={() => setSubScreen('main')}
      />
    );
  }

  /* Whitepaper Sub-screen */
  if (subScreen === 'whitepaper') {
    return (
      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-2 pb-28 sm:px-8">
        <ScreenHeader
          title={t('profile.whitepaper')}
          subtitle="Bản xem thử cơ chế R2; dữ liệu local, không phải giao dịch hoặc quyền lợi thực."
          onBack={() => setSubScreen('main')}
          backLabel={t('profile.backToProfile')}
        />

        <div className="space-y-3.5">
          {WHITEPAPER_SECTIONS.map((sec) => (
            <ParchmentScrollBox key={sec.id} className="space-y-2 p-4 sm:p-5">
              <h2 className="font-serif-literary text-[17px] font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                {sec.title}
              </h2>
              <p className="font-serif-literary text-[14.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                {sec.body}
              </p>
            </ParchmentScrollBox>
          ))}
        </div>
      </div>
    );
  }

  /* Settings Sub-screen (Trình đọc NOVEL/COMIC · Ngôn ngữ · Reset) */
  if (subScreen === 'settings') {
    return (
      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-2 pb-28 sm:px-8">
        <ScreenHeader
          title={t('profile.readerSettings')}
          subtitle={`${t('language.app')} · ${t('language.reading')} · ${t('profile.notifications')}`}
          onBack={() => setSubScreen('main')}
          backLabel={t('profile.backToProfile')}
        />

        <ParchmentScrollBox className="divide-y divide-[var(--inkwash-2a241e,var(--theme-border))]/15 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
            <div>
              <p className="font-serif-literary text-[15.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {t('language.reading')}
              </p>
              <p className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                {settings.preferredReadingLanguages
                  .map((code) => WORLD_LANGUAGES.find((language) => language.code === code)?.native)
                  .filter((name): name is string => Boolean(name))
                  .join(' · ')}
              </p>
            </div>
            <SumiBrushButton onClick={() => setShowWorldLangSheet(true)}>
              {t('common.chooseLanguage')}
            </SumiBrushButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            <div>
              <p className="font-serif-literary text-[15.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {t('profile.aiWarning')}
              </p>
              <p className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                {t('profile.aiWarningDetail')}
              </p>
            </div>
            <InkBrushButton
              active={settings.showAiTranslationWarning}
              onClick={() =>
                onUpdateSettings({ showAiTranslationWarning: !settings.showAiTranslationWarning })
              }
            >
              {settings.showAiTranslationWarning ? t('profile.on') : t('profile.off')}
            </InkBrushButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5">
            <div>
              <p className="font-serif-literary text-[15.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {t('profile.comicModeDefault')}
              </p>
              <p className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                {settings.comicMode === 'vertical' ? t('profile.vertical') : t('profile.panelByPanel')}
              </p>
            </div>
            <div className="flex gap-2">
              <InkBrushButton
                active={settings.comicMode === 'vertical'}
                onClick={() => onUpdateSettings({ comicMode: 'vertical' })}
              >
                {t('profile.vertical')}
              </InkBrushButton>
              <InkBrushButton
                active={settings.comicMode === 'paged'}
                onClick={() => onUpdateSettings({ comicMode: 'paged' })}
              >
                {t('profile.panelByPanel')}
              </InkBrushButton>
            </div>
          </div>
        </ParchmentScrollBox>

        <SoftCreamCard className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="font-serif-literary text-[15px] font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
              {t('profile.resetDemoData')}
            </p>
            <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              {t('profile.resetDemoDetail')}
            </p>
          </div>
          <SumiBrushButton onClick={onResetLocalData}>{t('profile.restoreDefaults')}</SumiBrushButton>
        </SoftCreamCard>

        {showWorldLangSheet && (
          <ParchmentModalShell
            title={t('language.reading')}
            subtitle={t('language.readingDescription')}
            onClose={() => setShowWorldLangSheet(false)}
            maxWidthClass="max-w-md"
          >
            <div className="space-y-2">
              {WORLD_LANGUAGES.map((lang) => {
                const selected = settings.preferredReadingLanguages.includes(lang.code);
                return (
                  <ParchmentScrollBox
                    key={lang.code}
                    onClick={() => {
                      const next = selected
                        ? settings.preferredReadingLanguages.filter((l) => l !== lang.code)
                        : [...settings.preferredReadingLanguages, lang.code];
                      if (next.length > 0) {
                        onUpdateSettings({ preferredReadingLanguages: next });
                      }
                    }}
                    className="flex items-center justify-between p-3"
                  >
                    <div>
                      <p className="font-serif-literary text-[14.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                        {lang.english}
                      </p>
                      <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">{lang.native}</p>
                    </div>
                    {selected && <SealStampBadge text={t('common.selected')} />}
                  </ParchmentScrollBox>
                );
              })}
            </div>
          </ParchmentModalShell>
        )}
      </div>
    );
  }

  /* =========================
     MAIN MProfileView (Matches Screenshots 3 & 4)
     ========================= */
  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-2 pb-28 sm:px-8">
      {/* 1. Top Dark Charcoal Hero Card (Matches Screenshot 3) */}
      <DarkInkCard className="space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--inkwash-4a506d,var(--theme-bg-surface-muted))] font-serif-literary text-[20px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
            {username ? username.charAt(0).toUpperCase() : ''}
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            {username ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif-literary text-[17px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
                  @{username}
                </span>
                <button
                  type="button"
                  onClick={onDisconnectPi}
                  className="inline-flex items-center gap-1 rounded border border-[var(--inkwash-8e8475,var(--theme-border))] px-2.5 py-1 text-[12px] text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))] hover:bg-white/10 cursor-pointer"
                >
                  <LogOut className="h-3 w-3" />
                  <span>{t('profile.signOut')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubScreen('simulation')}
                  className="inline-flex items-center rounded border border-[var(--inkwash-8e8475,var(--theme-border))] px-2.5 py-1 text-[12px] text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))] hover:bg-white/10 cursor-pointer"
                >
                  {t('profile.simulationRoom')}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void onConnectPi()}
                className="inline-flex min-h-[38px] items-center rounded border border-[var(--inkwash-8e8475,var(--theme-border))] px-4 py-1.5 text-[14px] font-medium text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))] transition-colors hover:bg-white/10 cursor-pointer"
              >
                {t('auth.loginPi')}
              </button>
            )}
            <p className="text-[13px] text-[var(--inkwash-c7bca9,var(--theme-text-secondary))]">{authorBio}</p>
          </div>
        </div>

        {/* 3-Column Metrics Strip */}
        <div className="grid grid-cols-3 divide-x divide-white/15 rounded-lg border border-white/10 bg-[var(--inkwash-231f19,var(--theme-bg-surface-strong))]/60 py-2.5 text-center">
          <div className="px-1">
            <p className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
              {followedAuthorsCount}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[var(--inkwash-b4a895,var(--theme-text-secondary))]">
              {t('profile.followingAuthors')}
            </p>
          </div>
          <div className="px-1">
            <p className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
              {readingCount}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[var(--inkwash-b4a895,var(--theme-warning))]">{t('profile.reading')}</p>
          </div>
          <div className="px-1">
            <p className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
              {streakDays}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[var(--inkwash-b4a895,var(--theme-warning))]">{t('profile.readingStreak')}</p>
          </div>
        </div>

        {/* Full-width Outline Edit Profile Button */}
        <button
          type="button"
          onClick={() => {
            setEditBioInput(authorBio);
            setShowEditProfileModal(true);
          }}
          className="flex min-h-[40px] w-full items-center justify-center rounded border border-[var(--inkwash-8e8475,var(--theme-border))]/80 px-4 py-2 text-[13.5px] font-medium text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))] transition-colors hover:bg-white/10 cursor-pointer"
        >
          {t('profile.edit')}
        </button>
      </DarkInkCard>

      {/* 2. Mã mời Card (Matches Screenshot 3) */}
      <ParchmentScrollBox className="space-y-3 p-4 sm:p-5">
        <div className="border-b border-[var(--inkwash-2a241e,var(--theme-border))]/15 pb-2">
          <h2 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-1e1b18,var(--theme-warning))]">{t('profile.inviteTitle')}</h2>
        </div>

        <p className="text-[13px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
          {t('profile.inviteDescription')}
        </p>

        {inviteFeedback && (
          <p className="text-[12.5px] font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">{inviteFeedback}</p>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!inviteCodeInput.trim()) return;
            const ok = onRedeemInvite(inviteCodeInput.trim());
            if (ok) {
              setInviteFeedback(t('profile.inviteSuccess'));
              setInviteCodeInput('');
            } else {
              setInviteFeedback(t('profile.inviteError'));
            }
          }}
          className="space-y-2.5"
        >
          <input
            type="text"
            value={inviteCodeInput}
            onChange={(e) => setInviteCodeInput(e.target.value)}
            placeholder={t('profile.invitePlaceholder')}
            aria-label={t('profile.inviteTitle')}
            className="w-full rounded-full border border-[var(--inkwash-cbb793,var(--theme-border))] bg-[var(--inkwash-f7f0e2,var(--theme-bg-surface-raised))] px-4 py-2.5 text-[14px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))] placeholder-[var(--inkwash-6d6253,var(--theme-text-muted))] focus:outline-none focus:ring-2 focus:ring-[var(--inkwash-a41d17,var(--theme-focus))]"
          />
          <VermilionSealButton type="submit" className="w-full">
            {t('common.apply')}
          </VermilionSealButton>
        </form>

        <p className="text-[11.5px] leading-relaxed text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
          {t('profile.referralInfo')}
        </p>
      </ParchmentScrollBox>

      {/* 3. Chứng chỉ của tôi (Matches Screenshot 4) */}
      <section className="space-y-2">
        <h2 className="font-serif-literary text-[20px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
          {t('profile.certificates')}
        </h2>
        <DarkInkCard className="space-y-3">
          <div>
            <p className="text-[11px] font-medium tracking-[0.07em] text-[var(--inkwash-cbb692,var(--theme-text-secondary))]">
              {t('profile.activeCertificates')}
            </p>
            <p className="font-mono-web3 mt-1.5 text-[28px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
              {certifiedCount}
            </p>
            <p className="mt-0.5 text-[13px] text-[var(--inkwash-b4a895,var(--theme-text-secondary))]">
              {certifiedCount === 0
                ? t('profile.noActiveCertificates')
                : t('profile.issuedCertificates', {
                    count: certifiedCount,
                    total: certs.length,
                  })}
            </p>
          </div>
          <GoldenBrushButton onClick={() => setSubScreen('certificates')}>
            {t('profile.viewDetails')}
          </GoldenBrushButton>
        </DarkInkCard>
      </section>

      {/* 4. Giới thiệu về nền tảng (Matches Screenshot 4) */}
      <section className="space-y-2">
        <div>
          <h2 className="font-serif-literary text-[20px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
            {t('profile.platformIntro')}
          </h2>
          <p className="text-[13px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            {t('profile.whitepaperSummary')}
          </p>
        </div>

        <ParchmentScrollBox className="space-y-3 p-4">
          <p className="text-[13.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
            {t('profile.demoDisclaimer')}
          </p>
          <VermilionSealButton onClick={() => setSubScreen('whitepaper')} className="w-full">
            {t('profile.whitepaper')}
          </VermilionSealButton>
        </ParchmentScrollBox>
      </section>

      {/* 5. Cài đặt (Matches Screenshot 4) */}
      <section className="space-y-2.5">
        <div>
          <h2 className="font-serif-literary text-[20px] font-medium text-[var(--inkwash-1c1916,var(--theme-warning))]">{t('profile.settings')}</h2>
          <p className="text-[13px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            {t('language.app')} · {t('profile.readerSettings')} · {t('profile.notifications')}
          </p>
        </div>

        <ParchmentScrollBox className="space-y-3 p-4">
          <div>
            <h3 className="font-serif-literary text-[15.5px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              {t('language.app')}
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              {t('language.appDescription')}
            </p>
          </div>

          <ParchmentScrollBox className="ink-choice-frame flex items-center justify-between gap-3 p-3">
            <div className="flex items-center gap-3">
              <span className="ink-choice-square-field font-mono-web3 flex h-8 w-8 items-center justify-center rounded bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))] text-[11px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {currentUiLangMeta.code.toUpperCase()}
              </span>
              <div>
                <p className="font-serif-literary text-[14.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                  {currentUiLangMeta.native}
                </p>
                <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                  {currentUiLangMeta.native} · {currentUiLangMeta.code.toUpperCase()}
                </p>
              </div>
            </div>
            <span className="ink-choice-field inline-flex items-center rounded-full bg-[var(--inkwash-efe6d2,var(--theme-bg-surface-raised))] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--inkwash-65543a,var(--theme-warning))]">
              {t('language.current')}
            </span>
          </ParchmentScrollBox>

          <VermilionSealButton onClick={() => setShowUiLangSheet(true)} className="w-full">
            {t('common.chooseLanguage')}
          </VermilionSealButton>
        </ParchmentScrollBox>

        <ParchmentScrollBox className="space-y-3 p-4">
          <div>
            <h3 className="font-serif-literary text-[15.5px] font-medium text-[var(--theme-text-primary)]">
              Giao diện
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[var(--theme-text-secondary)]">
              Chọn cách hiển thị toàn ứng dụng. Lựa chọn được lưu trên thiết bị này.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {APP_THEMES.map((option) => (
              <button
                key={option.id}
                type="button"
                data-theme-preview={option.id}
                aria-pressed={theme === option.id}
                onClick={() => onUpdateTheme(option.id)}
                className="theme-preview-card theme-option-card flex min-h-[78px] items-center gap-3 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg-surface)] p-3 text-left text-[var(--theme-text-primary)] shadow-[var(--theme-shadow)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-focus)]"
              >
                <span className="flex shrink-0 gap-1" aria-hidden="true">
                  <span className="theme-preview-dot h-5 w-5 rounded-full border border-[var(--theme-border)]" />
                  <span className="theme-preview-dot h-5 w-5 rounded-full border border-[var(--theme-border)]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{option.name}</span>
                  <span className="theme-option-description mt-0.5 block text-[11px] text-[var(--theme-text-muted)]">
                    {option.description}
                  </span>
                </span>
                {theme === option.id && (
                  <span className="shrink-0 rounded-full bg-[var(--theme-accent)] px-2 py-1 text-[10px] font-semibold text-[var(--theme-accent-foreground)]">
                    {t('common.selected')}
                  </span>
                )}
              </button>
            ))}
          </div>
        </ParchmentScrollBox>

        {/* Card: Cài đặt đọc truyện (Matches Screenshot) */}
        <ParchmentScrollBox className="space-y-4 p-4 sm:p-5">
          <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('profile.readerSettings')}
          </h3>

          {/* TRUYỆN CHỮ · NOVEL */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.07em] text-[var(--inkwash-7c5c22,var(--theme-warning))] uppercase">
              {t('profile.novelFormat')}
            </p>

            <div className="space-y-1.5">
              <p className="text-[12.5px] font-medium text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('profile.defaultBackground')}</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'light', label: t('profile.lightTheme') },
                    { key: 'sepia', label: t('profile.sepiaTheme') },
                    { key: 'dark', label: t('profile.darkTheme') },
                  ] as const
                ).map((item, idx) => (
                  <InkBrushButton
                    key={item.key}
                    variant="lang"
                    shapeSeed={idx}
                    active={settings.novelTheme === item.key}
                    onClick={() => onUpdateSettings({ novelTheme: item.key })}
                  >
                    {item.label}
                  </InkBrushButton>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[13.5px] font-medium text-[var(--inkwash-1e1b18,var(--theme-warning))]">{t('profile.fontSize')}</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label={t('profile.decreaseFont')}
                  onClick={() =>
                    onUpdateSettings({ novelFontSize: Math.max(14, settings.novelFontSize - 1) })
                  }
                  className="px-1.5 py-0.5 text-[14px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))] transition-opacity hover:opacity-70 cursor-pointer"
                >
                  A−
                </button>
                <span className="font-mono-web3 min-w-[44px] text-center text-[13px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                  {settings.novelFontSize} px
                </span>
                <button
                  type="button"
                  aria-label={t('profile.increaseFont')}
                  onClick={() =>
                    onUpdateSettings({ novelFontSize: Math.min(26, settings.novelFontSize + 1) })
                  }
                  className="px-1.5 py-0.5 text-[14px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))] transition-opacity hover:opacity-70 cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[12.5px] font-medium text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('profile.lineSpacing')}</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'normal', label: t('profile.normalSpacing') },
                    { key: 'wide', label: t('profile.wideSpacing') },
                    { key: 'extra_wide', label: t('profile.extraWideSpacing') },
                  ] as const
                ).map((item, idx) => (
                  <InkBrushButton
                    key={item.key}
                    variant="lang"
                    shapeSeed={idx + 1}
                    active={settings.novelLineHeight === item.key}
                    onClick={() => onUpdateSettings({ novelLineHeight: item.key })}
                  >
                    {item.label}
                  </InkBrushButton>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--inkwash-8b7348,var(--theme-border-accent))]/35" />

          {/* TRUYỆN TRANH · COMIC */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.07em] text-[var(--inkwash-7c5c22,var(--theme-warning))] uppercase">
              {t('profile.comicFormat')}
            </p>

            <div className="space-y-1.5">
              <p className="text-[12.5px] font-medium text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('profile.readingMode')}</p>
              <div className="flex flex-wrap gap-2">
                <InkBrushButton
                  variant="lang"
                  shapeSeed={0}
                  active={settings.comicMode === 'vertical'}
                  onClick={() => onUpdateSettings({ comicMode: 'vertical' })}
                >
                  {t('profile.vertical')}
                </InkBrushButton>
                <InkBrushButton
                  variant="lang"
                  shapeSeed={1}
                  active={settings.comicMode === 'paged'}
                  onClick={() => onUpdateSettings({ comicMode: 'paged' })}
                >
                  {t('profile.flipPages')}
                </InkBrushButton>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[13.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {t('profile.watermark')}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.comicAntiCopyWatermark}
                aria-label={t('profile.watermark')}
                onClick={() =>
                  onUpdateSettings({
                    comicAntiCopyWatermark: !settings.comicAntiCopyWatermark,
                  })
                }
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors cursor-pointer ${
                  settings.comicAntiCopyWatermark
                    ? 'border-[var(--inkwash-c8b695,var(--theme-border))] bg-[var(--inkwash-f5eee1,var(--theme-bg-surface-raised))]'
                    : 'border-[var(--inkwash-a18c67,var(--theme-border-accent))] bg-[var(--inkwash-d4c09b,var(--theme-bg-surface-raised))]'
                }`}
              >
                <span
                  className={`h-4.5 w-4.5 rounded-full transition-transform ${
                    settings.comicAntiCopyWatermark
                      ? 'translate-x-5 bg-[var(--inkwash-1f1c18,var(--theme-bg-surface-strong))]'
                      : 'translate-x-0 bg-[var(--inkwash-4e463c,var(--theme-bg-surface-muted))]'
                  }`}
                />
              </button>
            </div>
          </div>
        </ParchmentScrollBox>

        {/* Card: Thông báo (Matches Screenshot) */}
        <ParchmentScrollBox className="space-y-3 p-4 sm:p-5">
          <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-1e1b18,var(--theme-warning))]">{t('profile.notifications')}</h3>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-warning))]">{t('profile.notificationsToggle')}</span>
            <button
              type="button"
              role="switch"
              aria-checked={settings.notificationsEnabled}
              aria-label={t('profile.notificationsToggle')}
              onClick={() =>
                onUpdateSettings({ notificationsEnabled: !settings.notificationsEnabled })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors cursor-pointer ${
                settings.notificationsEnabled
                  ? 'border-[var(--inkwash-c8b695,var(--theme-border))] bg-[var(--inkwash-f5eee1,var(--theme-bg-surface-raised))]'
                  : 'border-[var(--inkwash-a18c67,var(--theme-border-accent))] bg-[var(--inkwash-d4c09b,var(--theme-bg-surface-raised))]'
              }`}
            >
              <span
                className={`h-4.5 w-4.5 rounded-full transition-transform ${
                  settings.notificationsEnabled
                    ? 'translate-x-5 bg-[var(--inkwash-1f1c18,var(--theme-bg-surface-strong))]'
                    : 'translate-x-0 bg-[var(--inkwash-4e463c,var(--theme-bg-surface-muted))]'
                }`}
              />
            </button>
          </div>
        </ParchmentScrollBox>
      </section>

      {/* Modal: Chỉnh sửa hồ sơ */}
      {showEditProfileModal && (
        <ParchmentModalShell
          title={t('profile.editModalTitle')}
          subtitle={t('profile.editModalSubtitle')}
          onClose={() => setShowEditProfileModal(false)}
          maxWidthClass="max-w-md"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateProfile(editBioInput.trim() || t('profile.defaultBio'));
              setShowEditProfileModal(false);
            }}
            className="space-y-4"
          >
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {t('profile.shortBio')}
              </label>
              <textarea
                rows={3}
                value={editBioInput}
                onChange={(e) => setEditBioInput(e.target.value)}
                className="w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-3 py-2 text-[13.5px]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setShowEditProfileModal(false)}>{t('common.cancel')}</SumiBrushButton>
              <VermilionSealButton type="submit">{t('profile.saveProfile')}</VermilionSealButton>
            </div>
          </form>
        </ParchmentModalShell>
      )}

      {/* Modal: application language */}
      {showUiLangSheet && (
        <ParchmentModalShell
          title={t('language.app')}
          subtitle={t('language.appDescription')}
          onClose={() => setShowUiLangSheet(false)}
          maxWidthClass="max-w-2xl"
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {pinnedLanguages.map((language) => (
              <ParchmentScrollBox
                key={language.code}
                onClick={() => {
                  onUpdateSettings({ appLanguage: language.code });
                  setShowUiLangSheet(false);
                }}
                className={`ink-choice-frame flex min-h-[76px] items-center justify-between gap-2 p-3 ${
                  currentUiLangMeta.code === language.code
                    ? 'border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))]/5'
                    : ''
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif-literary text-[14px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    {language.native}
                  </span>
                  <span className="block truncate text-[11px] text-[var(--inkwash-5e5446,var(--theme-text-secondary))]">
                    {language.native} · {language.code.toUpperCase()}
                  </span>
                </span>
                {currentUiLangMeta.code === language.code && (
                  <SealStampBadge text={t('common.selected')} />
                )}
              </ParchmentScrollBox>
            ))}
          </div>
        </ParchmentModalShell>
      )}
    </div>
  );
};
