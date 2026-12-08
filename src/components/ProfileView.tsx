import React, { useEffect, useState } from 'react';
import { LogOut, Search } from 'lucide-react';
import {
  AppSettings,
  CertRecord,
  CertTrack,
  TabKey,
  TranslationJob,
  TranslationLanguage,
  ViolationReport,
} from '../types';
import { WHITEPAPER_SECTIONS, WORLD_LANGUAGES } from '../data/ecosystemData';
import { UI_LANGUAGE_CATALOG } from '../data/uiLanguageCatalog';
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
  piBalance: number;
  followedAuthorsCount: number;
  readingCount: number;
  streakDays: number;
  certs: CertRecord[];
  translationJobs: TranslationJob[];
  reports: ViolationReport[];
  settings: AppSettings;
  onConnectPi: (name: string) => void;
  onDisconnectPi: () => void;
  onUpdateProfile: (name: string, bio: string) => void;
  onGoToTab: (tab: TabKey) => void;
  onClaimTranslationJob: (jobId: string) => void;
  onSubmitTranslationJob: (jobId: string, translatedText: string, aiAssisted: boolean) => void;
  onCompleteExam: (track: CertTrack, score: number, passed: boolean, language?: string) => void;
  onCreateReport: (
    storyTitle: string,
    targetType: ViolationReport['targetType'],
    category: ViolationReport['category'],
    reason: string
  ) => void;
  onVoteReport: (reportId: string, approvePenalty: boolean) => void;
  onRedeemInvite: (code: string) => boolean;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onResetLocalData: () => void;
  initialSubScreen?: ProfileSubScreen;
  onConsumeSubScreenHint?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  username,
  authorBio,
  piBalance,
  followedAuthorsCount,
  readingCount,
  streakDays,
  certs,
  translationJobs,
  reports,
  settings,
  onConnectPi,
  onDisconnectPi,
  onUpdateProfile,
  onClaimTranslationJob,
  onSubmitTranslationJob,
  onCompleteExam,
  onCreateReport,
  onVoteReport,
  onRedeemInvite,
  onUpdateSettings,
  onResetLocalData,
  initialSubScreen,
  onConsumeSubScreenHint,
}) => {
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
  const [editNameInput, setEditNameInput] = useState(username || 'DocGiaInkBay');
  const [editBioInput, setEditBioInput] = useState(authorBio);
  const [showUiLangSheet, setShowUiLangSheet] = useState(false);
  const [showWorldLangSheet, setShowWorldLangSheet] = useState(false);
  const [uiLangQuery, setUiLangQuery] = useState('');
  const [pendingAiLanguage, setPendingAiLanguage] = useState<string | null>(null);

  const certifiedCount = certs.filter((c) => c.certified).length;
  const modCert = certs.find((c) => c.track === 'moderator');
  const pinnedLanguageCodes = ['en', 'vi', 'zh', 'ja', 'ko', 'es', 'fr', 'de', 'pt', 'ru', 'id', 'th'];
  const currentUiLangMeta =
    UI_LANGUAGE_CATALOG.find((language) => language.code === settings.uiLanguage) ||
    UI_LANGUAGE_CATALOG.find(
      (language) =>
        language.native === settings.uiLanguage ||
        language.vietnamese === settings.uiLanguage ||
        language.english === settings.uiLanguage
    ) ||
    UI_LANGUAGE_CATALOG.find((language) => language.code === 'vi')!;
  const pinnedLanguages = pinnedLanguageCodes
    .map((code) => UI_LANGUAGE_CATALOG.find((language) => language.code === code))
    .filter((language) => language !== undefined);
  const otherLanguages = UI_LANGUAGE_CATALOG.filter(
    (language) => !pinnedLanguageCodes.includes(language.code)
  );
  const filteredOtherLanguages = otherLanguages.filter((language) =>
    [language.code, language.english, language.native, language.vietnamese]
      .join(' ')
      .toLocaleLowerCase()
      .includes(uiLangQuery.trim().toLocaleLowerCase())
  );

  if (subScreen === 'translator') {
    return (
      <TranslatorPortalView
        jobs={translationJobs}
        onClaimJob={onClaimTranslationJob}
        onSubmitJob={onSubmitTranslationJob}
        onBack={() => setSubScreen('main')}
      />
    );
  }

  if (subScreen === 'certificates') {
    return (
      <AssessmentAndCertsView
        certs={certs}
        onCompleteExam={onCompleteExam}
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
        isModCertified={Boolean(modCert?.certified)}
        onCreateReport={onCreateReport}
        onVoteReport={onVoteReport}
        onBack={() => setSubScreen('main')}
      />
    );
  }

  if (subScreen === 'simulation') {
    return (
      <SimulationLabView
        currentUsername={username}
        onSelectAccount={onConnectPi}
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
          title="Sách trắng INKBAY"
          subtitle="Kinh tế INK local, ký quỹ 365 ngày, kiểm duyệt và 3 lớp ngôn ngữ."
          onBack={() => setSubScreen('main')}
          backLabel="Quay lại Hồ sơ"
        />

        <div className="space-y-3.5">
          {WHITEPAPER_SECTIONS.map((sec) => (
            <ParchmentScrollBox key={sec.id} className="space-y-2 p-4 sm:p-5">
              <h2 className="font-serif-literary text-[17px] font-bold text-[#8e1711]">
                {sec.title}
              </h2>
              <p className="font-serif-literary text-[14.5px] leading-relaxed text-[#2c2620]">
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
          title="Cài đặt trình đọc & Hệ thống"
          subtitle="Ngôn ngữ ứng dụng · trình đọc NOVEL/COMIC · thông báo"
          onBack={() => setSubScreen('main')}
          backLabel="Quay lại Hồ sơ"
        />

        <ParchmentScrollBox className="divide-y divide-[#2a241e]/15 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
            <div>
              <p className="font-serif-literary text-[15.5px] font-semibold text-[#1e1b18]">
                Ngôn ngữ đọc ưu tiên (World Languages)
              </p>
              <p className="text-[12.5px] text-[#5e5446]">
                {settings.preferredReadingLanguages.join(' · ')}
              </p>
            </div>
            <SumiBrushButton onClick={() => setShowWorldLangSheet(true)}>Chọn ngôn ngữ</SumiBrushButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            <div>
              <p className="font-serif-literary text-[15.5px] font-semibold text-[#1e1b18]">
                Cảnh báo bản dịch AI chưa nghiệm thu
              </p>
              <p className="text-[12.5px] text-[#5e5446]">
                Hiển thị cảnh báo khi đọc chương sử dụng bản dịch máy hỗ trợ.
              </p>
            </div>
            <InkBrushButton
              active={settings.showAiTranslationWarning}
              onClick={() =>
                onUpdateSettings({ showAiTranslationWarning: !settings.showAiTranslationWarning })
              }
            >
              {settings.showAiTranslationWarning ? 'Đang bật' : 'Đang tắt'}
            </InkBrushButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5">
            <div>
              <p className="font-serif-literary text-[15.5px] font-semibold text-[#1e1b18]">
                Chế độ trình đọc COMIC mặc định
              </p>
              <p className="text-[12.5px] text-[#5e5446]">
                {settings.comicMode === 'vertical' ? 'Cuộn dọc liên tục' : 'Từng khung tranh'}
              </p>
            </div>
            <div className="flex gap-2">
              <InkBrushButton
                active={settings.comicMode === 'vertical'}
                onClick={() => onUpdateSettings({ comicMode: 'vertical' })}
              >
                Cuộn dọc
              </InkBrushButton>
              <InkBrushButton
                active={settings.comicMode === 'paged'}
                onClick={() => onUpdateSettings({ comicMode: 'paged' })}
              >
                Từng khung
              </InkBrushButton>
            </div>
          </div>
        </ParchmentScrollBox>

        <SoftCreamCard className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="font-serif-literary text-[15px] font-semibold text-[#8e1711]">
              Đặt lại dữ liệu thử nghiệm
            </p>
            <p className="text-[12.5px] text-[#4e463c]">
              Khôi phục kho truyện, số dư và cài đặt về trạng thái mặc định ban đầu.
            </p>
          </div>
          <SumiBrushButton onClick={onResetLocalData}>Khôi phục mặc định</SumiBrushButton>
        </SoftCreamCard>

        {showWorldLangSheet && (
          <ParchmentModalShell
            title="Ngôn ngữ Đọc Thế Giới"
            subtitle="WorldLanguagePickerSheet"
            onClose={() => setShowWorldLangSheet(false)}
            maxWidthClass="max-w-md"
          >
            <div className="space-y-2">
              {WORLD_LANGUAGES.map((lang) => {
                const selected = settings.preferredReadingLanguages.includes(
                  lang.name as TranslationLanguage
                );
                return (
                  <ParchmentScrollBox
                    key={lang.code}
                    onClick={() => {
                      const next = selected
                        ? settings.preferredReadingLanguages.filter((l) => l !== lang.name)
                        : [...settings.preferredReadingLanguages, lang.name as TranslationLanguage];
                      if (next.length > 0) {
                        onUpdateSettings({ preferredReadingLanguages: next });
                      }
                    }}
                    className="flex items-center justify-between p-3"
                  >
                    <div>
                      <p className="font-serif-literary text-[14.5px] font-semibold text-[#1e1b18]">
                        {lang.name}
                      </p>
                      <p className="text-[11.5px] text-[#5e5446]">{lang.native}</p>
                    </div>
                    {selected && <SealStampBadge text="Đã chọn" />}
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
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#4a506d] font-serif-literary text-[20px] font-semibold text-[#f5ebd6]">
            {username ? username.charAt(0).toUpperCase() : ''}
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            {username ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif-literary text-[17px] font-semibold text-[#f5ebd6]">
                  @{username}
                </span>
                <span className="text-[12px] text-[#cbb692]">· {piBalance.toFixed(1)} π</span>
                <button
                  type="button"
                  onClick={onDisconnectPi}
                  className="inline-flex items-center gap-1 rounded border border-[#8e8475] px-2.5 py-1 text-[12px] text-[#f5ebd6] hover:bg-white/10 cursor-pointer"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Đăng xuất</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubScreen('simulation')}
                  className="inline-flex items-center rounded border border-[#8e8475] px-2.5 py-1 text-[12px] text-[#f5ebd6] hover:bg-white/10 cursor-pointer"
                >
                  Đổi tài khoản Sandbox
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSubScreen('simulation')}
                className="inline-flex min-h-[38px] items-center rounded border border-[#8e8475] px-4 py-1.5 text-[14px] font-medium text-[#f5ebd6] transition-colors hover:bg-white/10 cursor-pointer"
              >
                Chọn tài khoản Sandbox
              </button>
            )}
            <p className="text-[13px] text-[#c7bca9]">{authorBio}</p>
          </div>
        </div>

        {/* 3-Column Metrics Strip */}
        <div className="grid grid-cols-3 divide-x divide-white/15 rounded-lg border border-white/10 bg-[#231f19]/60 py-2.5 text-center">
          <div className="px-1">
            <p className="font-mono-web3 text-[16px] font-semibold text-[#f5ebd6]">
              {followedAuthorsCount}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[#b4a895]">
              TÁC GIẢ ĐANG THEO DÕI
            </p>
          </div>
          <div className="px-1">
            <p className="font-mono-web3 text-[16px] font-semibold text-[#f5ebd6]">
              {readingCount}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[#b4a895]">ĐANG ĐỌC</p>
          </div>
          <div className="px-1">
            <p className="font-mono-web3 text-[16px] font-semibold text-[#f5ebd6]">
              {streakDays}
            </p>
            <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[#b4a895]">CHUỖI ĐỌC</p>
          </div>
        </div>

        {/* Full-width Outline Edit Profile Button */}
        <button
          type="button"
          onClick={() => {
            setEditNameInput(username || '');
            setEditBioInput(authorBio);
            setShowEditProfileModal(true);
          }}
          className="flex min-h-[40px] w-full items-center justify-center rounded border border-[#8e8475]/80 px-4 py-2 text-[13.5px] font-medium text-[#f5ebd6] transition-colors hover:bg-white/10 cursor-pointer"
        >
          Chỉnh sửa hồ sơ
        </button>
      </DarkInkCard>

      {/* 2. Mã mời Card (Matches Screenshot 3) */}
      <ParchmentScrollBox className="space-y-3 p-4 sm:p-5">
        <div className="border-b border-[#2a241e]/15 pb-2">
          <h2 className="font-serif-literary text-[16px] font-medium text-[#1e1b18]">Mã mời</h2>
        </div>

        <p className="text-[13px] leading-relaxed text-[#2c2620]">
          Nhập mã mời của người đã giới thiệu bạn. Mỗi tài khoản chỉ liên kết một mã duy nhất và
          không thể tự mời chính mình.
        </p>

        {inviteFeedback && (
          <p className="text-[12.5px] font-semibold text-[#8e1711]">{inviteFeedback}</p>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!inviteCodeInput.trim()) return;
            const ok = onRedeemInvite(inviteCodeInput.trim());
            if (ok) {
              setInviteFeedback('Đã liên kết mã mời thành công. Hoa hồng 1% chỉ ghi nhận sau khi người được mời mở khóa chương trả phí.');
              setInviteCodeInput('');
            } else {
              setInviteFeedback('Mã mời không hợp lệ hoặc tài khoản đã liên kết mã trước đó.');
            }
          }}
          className="space-y-2.5"
        >
          <input
            type="text"
            value={inviteCodeInput}
            onChange={(e) => setInviteCodeInput(e.target.value)}
            placeholder="Ví dụ: Kx7Qm2"
            aria-label="Mã mời"
            className="w-full rounded-full border border-[#cbb793] bg-[#f7f0e2] px-4 py-2.5 text-[14px] text-[#1e1b18] placeholder-[#6d6253] focus:outline-none focus:ring-2 focus:ring-[#a41d17]"
          />
          <VermilionSealButton type="submit" className="w-full">
            Áp dụng
          </VermilionSealButton>
        </form>

        <p className="text-[11.5px] leading-relaxed text-[#5e5446]">
          Hoa hồng 1% chỉ tính trên lượt mở khóa chương trả phí của người được mời, trích từ phí
          nền tảng. Không áp dụng cho tip, cọc hay stake.
        </p>
      </ParchmentScrollBox>

      {/* 3. Chứng chỉ của tôi (Matches Screenshot 4) */}
      <section className="space-y-2">
        <h2 className="font-serif-literary text-[20px] font-medium text-[#1c1916]">
          Chứng chỉ của tôi
        </h2>
        <DarkInkCard className="space-y-3">
          <div>
            <p className="text-[11px] font-medium tracking-[0.07em] text-[#cbb692]">
              CHỨNG CHỈ HIỆU LỰC
            </p>
            <p className="font-mono-web3 mt-1.5 text-[28px] font-semibold text-[#f5ebd6]">
              {certifiedCount}
            </p>
            <p className="mt-0.5 text-[13px] text-[#b4a895]">
              {certifiedCount === 0
                ? 'Chưa có chứng chỉ nào hiệu lực'
                : `Đã cấp ${certifiedCount}/${certs.length} ấn chứng chỉ InkBay`}
            </p>
          </div>
          <GoldenBrushButton onClick={() => setSubScreen('certificates')}>
            Xem chi tiết
          </GoldenBrushButton>
        </DarkInkCard>
      </section>

      {/* 4. Giới thiệu về nền tảng (Matches Screenshot 4) */}
      <section className="space-y-2">
        <div>
          <h2 className="font-serif-literary text-[20px] font-medium text-[#1c1916]">
            Giới thiệu về nền tảng
          </h2>
          <p className="text-[13px] text-[#5e5446]">
            Sách trắng đầy đủ về kinh tế, cọc, kiểm duyệt và stake
          </p>
        </div>

        <ParchmentScrollBox className="space-y-3 p-4">
          <p className="text-[13.5px] leading-relaxed text-[#2c2620]">
            Kinh tế INK local, ký quỹ 365 ngày, kiểm duyệt, stake và 3 lớp ngôn ngữ.
          </p>
          <VermilionSealButton onClick={() => setSubScreen('whitepaper')} className="w-full">
            Sách trắng INKBAY
          </VermilionSealButton>
        </ParchmentScrollBox>
      </section>

      {/* 5. Cài đặt (Matches Screenshot 4) */}
      <section className="space-y-2.5">
        <div>
          <h2 className="font-serif-literary text-[20px] font-medium text-[#1c1916]">Cài đặt</h2>
          <p className="text-[13px] text-[#5e5446]">
            Ngôn ngữ ứng dụng · trình đọc NOVEL/COMIC · thông báo
          </p>
        </div>

        <ParchmentScrollBox className="space-y-3 p-4">
          <div>
            <h3 className="font-serif-literary text-[15.5px] font-medium text-[#1e1b18]">
              Ngôn ngữ ứng dụng
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#4e463c]">
              Chọn ngôn ngữ ưu tiên. Nội dung giao diện hiện vẫn hiển thị bằng tiếng Việt.
            </p>
          </div>

          <ParchmentScrollBox className="ink-choice-frame flex items-center justify-between gap-3 p-3">
            <div className="flex items-center gap-3">
              <span className="ink-choice-square-field font-mono-web3 flex h-8 w-8 items-center justify-center rounded bg-[#f7efde] text-[11px] font-bold text-[#1e1b18]">
                {currentUiLangMeta.code.toUpperCase()}
              </span>
              <div>
                <p className="font-serif-literary text-[14.5px] font-semibold text-[#1e1b18]">
                  {currentUiLangMeta.vietnamese}
                </p>
                <p className="text-[11.5px] text-[#5e5446]">
                  {currentUiLangMeta.native} · {currentUiLangMeta.code.toUpperCase()}
                </p>
              </div>
            </div>
            <span className="ink-choice-field inline-flex items-center rounded-full bg-[#efe6d2] px-2.5 py-1 text-[11.5px] font-semibold text-[#65543a]">
              Ưu tiên
            </span>
          </ParchmentScrollBox>

          <VermilionSealButton onClick={() => setShowUiLangSheet(true)} className="w-full">
            Chọn ngôn ngữ
          </VermilionSealButton>
        </ParchmentScrollBox>

        {/* Card: Cài đặt đọc truyện (Matches Screenshot) */}
        <ParchmentScrollBox className="space-y-4 p-4 sm:p-5">
          <h3 className="font-serif-literary text-[16px] font-medium text-[#1e1b18]">
            Cài đặt đọc truyện
          </h3>

          {/* TRUYỆN CHỮ · NOVEL */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.07em] text-[#7c5c22] uppercase">
              TRUYỆN CHỮ · NOVEL
            </p>

            <div className="space-y-1.5">
              <p className="text-[12.5px] font-medium text-[#5e5446]">Nền đọc mặc định</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'light', label: 'Sáng' },
                    { key: 'sepia', label: 'Sepia' },
                    { key: 'dark', label: 'Tối' },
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
              <span className="text-[13.5px] font-medium text-[#1e1b18]">Cỡ chữ</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Giảm cỡ chữ"
                  onClick={() =>
                    onUpdateSettings({ novelFontSize: Math.max(14, settings.novelFontSize - 1) })
                  }
                  className="px-1.5 py-0.5 text-[14px] font-medium text-[#1e1b18] transition-opacity hover:opacity-70 cursor-pointer"
                >
                  A−
                </button>
                <span className="font-mono-web3 min-w-[44px] text-center text-[13px] text-[#5e5446]">
                  {settings.novelFontSize} px
                </span>
                <button
                  type="button"
                  aria-label="Tăng cỡ chữ"
                  onClick={() =>
                    onUpdateSettings({ novelFontSize: Math.min(26, settings.novelFontSize + 1) })
                  }
                  className="px-1.5 py-0.5 text-[14px] font-medium text-[#1e1b18] transition-opacity hover:opacity-70 cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[12.5px] font-medium text-[#5e5446]">Giãn dòng</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'normal', label: 'Thường' },
                    { key: 'wide', label: 'Rộng' },
                    { key: 'extra_wide', label: 'Rất rộng' },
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

          <div className="border-t border-[#8b7348]/35" />

          {/* TRUYỆN TRANH · COMIC */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.07em] text-[#7c5c22] uppercase">
              TRUYỆN TRANH · COMIC
            </p>

            <div className="space-y-1.5">
              <p className="text-[12.5px] font-medium text-[#5e5446]">Chế độ đọc</p>
              <div className="flex flex-wrap gap-2">
                <InkBrushButton
                  variant="lang"
                  shapeSeed={0}
                  active={settings.comicMode === 'vertical'}
                  onClick={() => onUpdateSettings({ comicMode: 'vertical' })}
                >
                  Cuộn dọc
                </InkBrushButton>
                <InkBrushButton
                  variant="lang"
                  shapeSeed={1}
                  active={settings.comicMode === 'paged'}
                  onClick={() => onUpdateSettings({ comicMode: 'paged' })}
                >
                  Lật trang
                </InkBrushButton>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[13.5px] font-semibold text-[#1e1b18]">
                Ghi chú chống sao chép &amp; watermark
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.comicAntiCopyWatermark}
                aria-label="Ghi chú chống sao chép và watermark"
                onClick={() =>
                  onUpdateSettings({
                    comicAntiCopyWatermark: !settings.comicAntiCopyWatermark,
                  })
                }
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors cursor-pointer ${
                  settings.comicAntiCopyWatermark
                    ? 'border-[#c8b695] bg-[#f5eee1]'
                    : 'border-[#a18c67] bg-[#d4c09b]'
                }`}
              >
                <span
                  className={`h-4.5 w-4.5 rounded-full transition-transform ${
                    settings.comicAntiCopyWatermark
                      ? 'translate-x-5 bg-[#1f1c18]'
                      : 'translate-x-0 bg-[#4e463c]'
                  }`}
                />
              </button>
            </div>
          </div>
        </ParchmentScrollBox>

        {/* Card: Thông báo (Matches Screenshot) */}
        <ParchmentScrollBox className="space-y-3 p-4 sm:p-5">
          <h3 className="font-serif-literary text-[16px] font-medium text-[#1e1b18]">Thông báo</h3>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13.5px] font-semibold text-[#1e1b18]">Bật thông báo</span>
            <button
              type="button"
              role="switch"
              aria-checked={settings.notificationsEnabled}
              aria-label="Bật thông báo"
              onClick={() =>
                onUpdateSettings({ notificationsEnabled: !settings.notificationsEnabled })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 transition-colors cursor-pointer ${
                settings.notificationsEnabled
                  ? 'border-[#c8b695] bg-[#f5eee1]'
                  : 'border-[#a18c67] bg-[#d4c09b]'
              }`}
            >
              <span
                className={`h-4.5 w-4.5 rounded-full transition-transform ${
                  settings.notificationsEnabled
                    ? 'translate-x-5 bg-[#1f1c18]'
                    : 'translate-x-0 bg-[#4e463c]'
                }`}
              />
            </button>
          </div>
        </ParchmentScrollBox>
      </section>

      {/* Modal: Chỉnh sửa hồ sơ */}
      {showEditProfileModal && (
        <ParchmentModalShell
          title="Chỉnh sửa hồ sơ"
          subtitle="Cập nhật tên hiển thị và giới thiệu tác giả"
          onClose={() => setShowEditProfileModal(false)}
          maxWidthClass="max-w-md"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateProfile(
                editNameInput.trim() || username || 'DocGiaInkBay',
                editBioInput.trim() || 'Tác giả trên InkBay.'
              );
              setShowEditProfileModal(false);
            }}
            className="space-y-4"
          >
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1e1b18]">
                Tên hiển thị
              </label>
              <input
                type="text"
                value={editNameInput}
                onChange={(e) => setEditNameInput(e.target.value)}
                placeholder="Tên tài khoản sandbox..."
                className="w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-3 py-2 text-[14px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1e1b18]">
                Giới thiệu ngắn
              </label>
              <textarea
                rows={3}
                value={editBioInput}
                onChange={(e) => setEditBioInput(e.target.value)}
                className="w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-3 py-2 text-[13.5px]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setShowEditProfileModal(false)}>Hủy</SumiBrushButton>
              <VermilionSealButton type="submit">Lưu hồ sơ</VermilionSealButton>
            </div>
          </form>
        </ParchmentModalShell>
      )}

      {/* Modal: UiLanguageSheet */}
      {showUiLangSheet && (
        <ParchmentModalShell
          title="Chọn ngôn ngữ ứng dụng"
          subtitle="Chọn ngôn ngữ ưu tiên · Giao diện hiện vẫn hiển thị bằng tiếng Việt"
          onClose={() => setShowUiLangSheet(false)}
          maxWidthClass="max-w-2xl"
        >
          <div className="space-y-5">
            <section className="space-y-2.5">
              <div>
                <h3 className="font-serif-literary text-[16px] font-bold text-[#1e1b18]">
                  Ngôn ngữ phổ biến
                </h3>
                <p className="text-[12px] text-[#5e5446]">12 ngôn ngữ được ghim</p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {pinnedLanguages.map((language) => (
                  <ParchmentScrollBox
                    key={language.code}
                    onClick={() => {
                      onUpdateSettings({ uiLanguage: language.code });
                      setShowUiLangSheet(false);
                    }}
                    className={`ink-choice-frame flex min-h-[76px] items-center justify-between gap-2 p-3 ${
                      currentUiLangMeta.code === language.code ? 'border-[#8e1711] bg-[#a41d17]/5' : ''
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-serif-literary text-[14px] font-bold text-[#1e1b18]">
                        {language.vietnamese}
                      </span>
                      <span className="block truncate text-[11px] text-[#5e5446]">
                        {language.native} · {language.code.toUpperCase()}
                      </span>
                    </span>
                    {currentUiLangMeta.code === language.code && (
                      <SealStampBadge text="Đang chọn" />
                    )}
                  </ParchmentScrollBox>
                ))}
              </div>
            </section>

            <section className="space-y-2.5">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h3 className="font-serif-literary text-[16px] font-bold text-[#1e1b18]">
                    Tất cả ngôn ngữ
                  </h3>
                  <p className="text-[12px] text-[#5e5446]">
                    {otherLanguages.length} ngôn ngữ · tìm theo mã ISO, tên tiếng Anh hoặc tên bản địa
                  </p>
                </div>
                <span className="rounded-full border border-[#a58b60]/50 bg-[#eee3cb] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#72571e]">
                  BẢN DỊCH AI
                </span>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d6253]" />
                <input
                  value={uiLangQuery}
                  onChange={(event) => setUiLangQuery(event.target.value)}
                  placeholder="Tìm ngôn ngữ..."
                  aria-label="Tìm theo mã ISO, tên tiếng Anh hoặc tên bản địa"
                  className="w-full rounded-full border border-[#cbb793] bg-[#fbf7ee] py-2 pl-9 pr-3 text-[13px] outline-none focus:ring-2 focus:ring-[#a41d17]/40"
                />
              </div>
              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {filteredOtherLanguages.length ? (
                  filteredOtherLanguages.map((language) => (
                    <ParchmentScrollBox
                      key={language.code}
                      onClick={() => setPendingAiLanguage(language.code)}
                      className="ink-choice-frame flex items-center justify-between gap-3 p-3"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-serif-literary text-[14px] font-bold text-[#1e1b18]">
                          {language.vietnamese}
                        </span>
                        <span className="block truncate text-[11px] text-[#5e5446]">
                          {language.english} · {language.native} · {language.code.toUpperCase()}
                        </span>
                      </span>
                      <span className="shrink-0 rounded bg-[#eee3cb] px-2 py-1 text-[10px] font-semibold text-[#72571e]">
                        AI
                      </span>
                    </ParchmentScrollBox>
                  ))
                ) : (
                  <p className="p-3 text-[13px] text-[#5e5446]">Không tìm thấy ngôn ngữ phù hợp.</p>
                )}
              </div>
            </section>
          </div>
        </ParchmentModalShell>
      )}

      {pendingAiLanguage && (
        <ParchmentModalShell
          title="Ngôn ngữ bản dịch AI"
          subtitle="Xác nhận lựa chọn"
          onClose={() => setPendingAiLanguage(null)}
          maxWidthClass="max-w-md"
        >
          <div className="space-y-4">
            <p className="text-[13.5px] leading-relaxed text-[#3a332b]">
              Ngôn ngữ này được đánh dấu là bản dịch AI trong danh mục. Bản dựng hiện tại chưa
              dịch các thành phần giao diện; lựa chọn sẽ chỉ được lưu làm tùy chọn ngôn ngữ.
            </p>
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setPendingAiLanguage(null)}>Hủy</SumiBrushButton>
              <VermilionSealButton
                onClick={() => {
                  onUpdateSettings({ uiLanguage: pendingAiLanguage });
                  setPendingAiLanguage(null);
                  setShowUiLangSheet(false);
                }}
              >
                Xác nhận
              </VermilionSealButton>
            </div>
          </div>
        </ParchmentModalShell>
      )}
    </div>
  );
};
