import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  FlaskConical,
  Scale,
  Search,
} from 'lucide-react';
import {
  CertRecord,
  CertTrack,
  ContentLanguageCode,
  ModerationLane,
  TranslationJob,
  ViolationReport,
} from '../types';
import { EXAM_QUESTIONS, WORLD_LANGUAGES } from '../data/ecosystemData';
import { useI18n } from '../i18n';
import {
  InkBrushButton,
  InkSegmentedTabs,
  ParchmentModalShell,
  ParchmentScrollBox,
  ScreenHeader,
  SealStampBadge,
  SumiBrushButton,
  VermilionSealButton,
} from './ParchmentUI';
import { R38FeatureGate } from './R38FeatureGate';

/* =========================================================
   1. MTranslatorView (Cổng Dịch giả, Marketplace, Case UI, Stats)
   ========================================================= */
export const TranslatorPortalView: React.FC<{
  jobs: TranslationJob[];
  onBack: () => void;
}> = ({ jobs, onBack }) => {
  const { t } = useI18n();
  const [tab, setTab] = useState<'marketplace' | 'workspace' | 'stats'>('marketplace');
  const [langFilter, setLangFilter] = useState<string>('all');

  const openJobs = jobs.filter(
    (j) =>
      j.status === 'Mở nhận' &&
      (langFilter === 'all' || j.targetLang === langFilter)
  );
  const myJobs = jobs.filter((j) => j.status === 'Đang dịch' || j.status === 'Chờ duyệt' || j.status === 'Đã nghiệm thu');

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
      <ScreenHeader
        title="Cổng Dịch Giả InkBay (Translator Portal)"
        subtitle="Bản xem trước marketplace và workspace; chưa có hợp đồng dịch hay escrow do máy chủ xác nhận."
        onBack={onBack}
        backLabel="Quay lại Hồ sơ"
      />

      <R38FeatureGate title={t('wallet.translatorCenter')} />

      <ParchmentScrollBox className="p-3 text-[12px] leading-relaxed text-[var(--theme-danger)]">
        Danh sách, trạng thái và mức thưởng bên dưới là dữ liệu mẫu local. Không thể nhận offer, nộp bản dịch,
        nghiệm thu hoặc ghi nhận thu nhập cho đến khi các thao tác được máy chủ xác thực.
      </ParchmentScrollBox>

      <InkSegmentedTabs
        tabs={[
          { key: 'marketplace', label: `Sàn nhận dịch (${openJobs.length})` },
          { key: 'workspace', label: `Bàn dịch của tôi (${myJobs.length})` },
          { key: 'stats', label: 'Thống kê & Thu nhập' },
        ]}
        activeKey={tab}
        onChange={(k) => setTab(k as typeof tab)}
      />

      {tab === 'marketplace' && (
        <div className="space-y-3">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <InkBrushButton
              variant="lang"
              active={langFilter === 'all'}
              onClick={() => setLangFilter('all')}
            >
              Tất cả đích
            </InkBrushButton>
            {['English', '한국어', '日本語', 'Français'].map((l, idx) => (
              <InkBrushButton
                key={l}
                variant="lang"
                shapeSeed={idx + 1}
                active={langFilter === l}
                onClick={() => setLangFilter(l)}
              >
                {l}
              </InkBrushButton>
            ))}
          </div>

          {openJobs.length === 0 ? (
            <ParchmentScrollBox className="p-4 text-[14px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              Không có gói dịch mở nhận nào khớp ngôn ngữ đã chọn.
            </ParchmentScrollBox>
          ) : (
            openJobs.map((job) => (
              <ParchmentScrollBox key={job.id} className="space-y-2.5 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-serif-literary text-[16px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {job.storyTitle} · {job.chapterTitle}
                    </p>
                    <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {job.sourceLang} → <strong>{job.targetLang}</strong> · {job.wordCount} từ
                    </p>
                  </div>
                  <span className="font-mono-web3 text-[14px] font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                    +{job.bountyInk} INK
                  </span>
                </div>
                <p className="rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/15 bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))]/70 p-2.5 font-serif-literary text-[13px] italic text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
                  &ldquo;{job.sourceExcerpt}&rdquo;
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--theme-danger)]">Offer mẫu · chưa có hạn, scope hay escrow xác nhận</span>
                  <VermilionSealButton
                    disabled
                  >
                    <span>Chưa thể nhận offer</span>
                  </VermilionSealButton>
                </div>
              </ParchmentScrollBox>
            ))
          )}
        </div>
      )}

      {tab === 'workspace' && (
        <div className="space-y-3">
          {myJobs.map((job) => (
            <ParchmentScrollBox key={job.id} className="space-y-2.5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-serif-literary text-[16px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    {job.storyTitle} · {job.chapterTitle}
                  </p>
                  <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                    {job.sourceLang} → {job.targetLang} · Thưởng {job.bountyInk} INK
                  </p>
                </div>
                <SealStampBadge text={`Mẫu · ${job.status}`} />
              </div>
              <p className="text-[11px] text-[var(--theme-danger)]">
                Dữ liệu workspace minh họa; không có offer, deadline hoặc nghiệm thu thực.
              </p>
            </ParchmentScrollBox>
          ))}
          {myJobs.length === 0 && (
            <ParchmentScrollBox className="p-4 text-[13px] text-[var(--theme-warning)]">
              Chưa có workspace do máy chủ xác nhận.
            </ParchmentScrollBox>
          )}
        </div>
      )}

      {tab === 'stats' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <ParchmentScrollBox className="p-4">
              <p className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-warning))]">Offer mẫu local</p>
              <p className="font-mono-web3 mt-1 text-[22px] font-bold text-[var(--inkwash-2d5a3b,var(--theme-success))]">
                {jobs.length}
              </p>
            </ParchmentScrollBox>
            <ParchmentScrollBox className="p-4">
              <p className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-warning))]">Thu nhập đã xác minh</p>
              <p className="font-mono-web3 mt-1 text-[22px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                —
              </p>
            </ParchmentScrollBox>
            <ParchmentScrollBox className="p-4">
              <p className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-warning))]">Escrow</p>
              <p className="font-mono-web3 mt-1 text-[22px] font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                Chưa có
              </p>
            </ParchmentScrollBox>
          </div>
          <ParchmentScrollBox className="p-4 text-[13.5px] text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
            Chỉ dữ liệu thanh toán và nghiệm thu do máy chủ xác nhận mới có thể xuất hiện ở đây. Không có khoản
            INK nào được cộng từ dữ liệu local.
          </ParchmentScrollBox>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   2. MAssessmentView + MLanguageExamView + MTranslatorCertView
      + MReviewerCertView + MModeratorCertView + CertificateDetailsSheet
   ========================================================= */
export const AssessmentAndCertsView: React.FC<{
  certs: CertRecord[];
  onBack: () => void;
}> = ({ certs, onBack }) => {
  const [activeTrack, setActiveTrack] = useState<CertTrack | null>(null);
  const [selectedLangPair, setSelectedLangPair] = useState<{
    sourceLanguage: 'vi';
    targetLanguage: ContentLanguageCode;
  }>({ sourceLanguage: 'vi', targetLanguage: 'en' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examResult, setExamResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [inspectCert, setInspectCert] = useState<CertRecord | null>(null);
  const [certFilter, setCertFilter] = useState<'all' | 'active' | 'available'>('all');
  const hasLanguageCertificate = certs.some(
    (cert) => cert.track === 'language_exam' && cert.certified
  );
  const trackOrder: CertTrack[] = ['language_exam', 'moderator', 'reviewer', 'translator'];
  const visibleCerts = [...certs]
    .sort((a, b) => trackOrder.indexOf(a.track) - trackOrder.indexOf(b.track))
    .filter((cert) => {
      if (certFilter === 'active') return cert.certified;
      if (certFilter === 'available') return !cert.certified;
      return true;
    });

  const trackQuestions = activeTrack
    ? EXAM_QUESTIONS.filter((q) => q.track === activeTrack)
    : [];

  /* Sub-Screen: Interactive Exam (MLanguageExamView / MTranslatorCertView / MReviewerCertView / MModeratorCertView) */
  if (activeTrack) {
    const certMeta = certs.find((c) => c.track === activeTrack);
    return (
      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
        <ScreenHeader
          title={certMeta?.title || 'Kỳ Khảo Thí Chứng Chỉ'}
          subtitle="Nội dung kỳ thi minh họa; thao tác và cấp quyền đang khóa đến khi backend xác thực."
          onBack={() => {
            setActiveTrack(null);
            setExamResult(null);
            setAnswers({});
          }}
          backLabel="Quay lại Trung tâm Khảo thí"
        />

        <R38FeatureGate title="Kỳ thi và cấp chứng chỉ" />

        {activeTrack === 'language_exam' && (
          <ParchmentScrollBox className="p-4">
            <label className="mb-2 block text-[13px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Chọn cặp ngôn ngữ khảo thí (WorldLanguages)
            </label>
            <select
              value={selectedLangPair.targetLanguage}
              onChange={(e) =>
                setSelectedLangPair({
                  sourceLanguage: 'vi',
                  targetLanguage: e.target.value as ContentLanguageCode,
                })
              }
              className="ink-choice-field w-full rounded border border-[var(--theme-border)] bg-[var(--theme-bg-surface-raised)] px-3 py-2 text-[13.5px] text-[var(--theme-text-primary)]"
            >
              {WORLD_LANGUAGES.filter((l) => l.code !== 'vi').map((l) => (
                <option key={l.code} value={l.code}>
                  VI → {l.native} ({l.code.toUpperCase()})
                </option>
              ))}
            </select>
          </ParchmentScrollBox>
        )}

        {examResult && (
          <ParchmentScrollBox className="space-y-2 p-4">
            <div className="flex items-center justify-between">
              <p className="font-serif-literary text-[18px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Kết quả: {examResult.score}/100 điểm
              </p>
              <SealStampBadge text={examResult.passed ? 'ĐẠT ẤN CHỨNG CHỈ' : 'CHƯA ĐẠT'} size="md" />
            </div>
            <p className="text-[13.5px] text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
              {examResult.passed
                ? 'Đã ghi nhận kết quả chứng chỉ trong hồ sơ sandbox local.'
                : 'Bạn cần đạt ít nhất 60 điểm. Hãy xem lại giải thích bên dưới và thử lại.'}
            </p>
          </ParchmentScrollBox>
        )}

        <div className="space-y-4">
          {trackQuestions.map((q, idx) => (
            <ParchmentScrollBox key={q.id} className="space-y-2.5 p-4">
              <p className="font-serif-literary text-[15.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Câu {idx + 1}. {q.prompt}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => (
                  <label
                    key={optIdx}
                    className={`flex items-center gap-2.5 rounded border px-3 py-2 text-[13.5px] transition-colors cursor-pointer ${
                      answers[q.id] === optIdx
                        ? 'border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))]/10 font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]'
                        : 'border-[var(--inkwash-2a241e,var(--theme-border))]/20 bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))]/70 text-[var(--inkwash-2c2620,var(--theme-text-primary))]'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === optIdx}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      disabled
                      className="accent-[var(--theme-focus)]"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {examResult && (
                <p className="border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-2 text-[12.5px] text-[var(--inkwash-2d5a3b,var(--theme-success))]">
                  Giải thích: {q.explanation}
                </p>
              )}
            </ParchmentScrollBox>
          ))}

          <div className="flex justify-end gap-2">
            <SumiBrushButton
              onClick={() => {
                setAnswers({});
                setExamResult(null);
              }}
            >
              Làm lại
            </SumiBrushButton>
            <VermilionSealButton type="button" disabled>
              <CheckCircle2 className="h-4 w-4" />
              <span>Kỳ thi chưa khả dụng</span>
            </VermilionSealButton>
          </div>
        </div>
      </div>
    );
  }

  /* Hub: MAssessmentView */
  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
      <ScreenHeader
        title="Chứng chỉ của tôi"
        subtitle="Hoàn thành chứng chỉ ngôn ngữ trước khi mở các kỳ thi vai trò."
        onBack={onBack}
        backLabel="Quay lại Hồ sơ"
      />

      <R38FeatureGate title="Chứng chỉ và phân quyền" />

      <ParchmentScrollBox className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-serif-literary text-[16px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Trạng thái chứng chỉ mẫu
            </p>
            <p className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
              {certs.filter((cert) => cert.certified).length} / {certs.length} đã cấp trong sandbox
            </p>
          </div>
          <SealStampBadge text="Mẫu local · chưa xác minh" />
        </div>
        <div className="flex gap-2">
          {([
            ['all', 'Tất cả'],
            ['active', 'Đã cấp'],
            ['available', 'Chưa cấp'],
          ] as const).map(([filter, label]) => (
            <button
              key={filter}
              type="button"
              onClick={() => setCertFilter(filter)}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                certFilter === filter
                  ? 'border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] text-[var(--inkwash-fff8ed,var(--theme-text-on-strong))]'
                  : 'border-[var(--inkwash-8e8475,var(--theme-border))]/50 bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))] text-[var(--inkwash-42392f,var(--theme-text-primary))] hover:border-[var(--inkwash-8e1711,var(--theme-border-accent))]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </ParchmentScrollBox>

      <div className="space-y-3">
        {visibleCerts.length === 0 && (
          <ParchmentScrollBox className="p-4 text-[13px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            Chưa có chứng chỉ nào trong bộ lọc này.
          </ParchmentScrollBox>
        )}
        {visibleCerts.map((cert) => {
          const unlocked = cert.track === 'language_exam' || hasLanguageCertificate;
          const status = cert.certified ? 'Đã cấp' : unlocked ? 'Có thể thi' : 'Đang khóa';
          return (
            <ParchmentScrollBox
              key={cert.track}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                    cert.certified
                      ? 'border-[var(--inkwash-9a7736,var(--theme-border-accent))] bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))] text-[var(--inkwash-72571e,var(--theme-warning))]'
                      : unlocked
                        ? 'border-[var(--inkwash-8e1711,var(--theme-border-accent))]/40 bg-[var(--inkwash-a41d17,var(--theme-bg-accent))]/5 text-[var(--inkwash-8e1711,var(--theme-danger))]'
                        : 'border-[var(--inkwash-8e8475,var(--theme-border))]/40 bg-[var(--inkwash-e6dfd1,var(--theme-bg-surface-raised))] text-[var(--inkwash-756d60,var(--theme-text-muted))]'
                  }`}
                >
                  <Award className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-serif-literary text-[15.5px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {cert.title}
                    </h2>
                    <SealStampBadge text={`Mẫu · ${status}`} />
                  </div>
                  <p className="mt-1 text-[12px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                    {cert.certified
                      ? `Điểm ${cert.score ?? 0}/100 · ${cert.certCode ?? 'Chứng chỉ sandbox'}`
                      : cert.track === 'language_exam'
                        ? 'Chứng chỉ nền tảng · hoàn thành để mở các kỳ thi vai trò'
                        : 'Hoàn thành chứng chỉ ngôn ngữ trước khi đăng ký'}
                  </p>
                  {cert.languagePair && (
                    <p className="mt-1 text-[11.5px] text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      Phạm vi: {cert.languagePair.sourceLanguage.toUpperCase()} →{' '}
                      {cert.languagePair.targetLanguage.toUpperCase()}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                <SumiBrushButton onClick={() => setInspectCert(cert)}>Chi tiết</SumiBrushButton>
                <VermilionSealButton onClick={() => setInspectCert(cert)}>
                  Xem điều kiện
                </VermilionSealButton>
              </div>
            </ParchmentScrollBox>
          );
        })}
      </div>

      {/* CertificateDetailsSheet */}
      {inspectCert && (
        <ParchmentModalShell
          title={inspectCert.certified ? 'Văn bằng chứng chỉ' : 'Chi tiết chứng chỉ'}
          subtitle={inspectCert.title}
          onClose={() => setInspectCert(null)}
          maxWidthClass="max-w-md"
          headerRight={
            <SealStampBadge
              text={inspectCert.certified ? 'Mẫu local' : 'Chưa xác minh'}
              size="md"
            />
          }
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-3 p-4">
              <p className="text-[13px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
                {inspectCert.track === 'language_exam'
                  ? 'Đánh giá năng lực ngôn ngữ và là chứng chỉ nền tảng để mở các kỳ thi vai trò.'
                  : inspectCert.track === 'moderator'
                    ? 'Đánh giá kiến thức xử lý báo cáo, bằng chứng và quy tắc cộng đồng.'
                    : inspectCert.track === 'reviewer'
                      ? 'Đánh giá năng lực thẩm định chất lượng và độ trung thực của bản dịch.'
                      : 'Đánh giá quy trình dịch, biên tập và nghiệm thu nội dung.'}
              </p>
              {inspectCert.certified ? (
                <div className="space-y-1 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3 text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                  <p>Điểm khảo thí: <strong>{inspectCert.score}/100</strong></p>
                  <p>Ngày cấp: {inspectCert.issuedAt || 'Chưa ghi nhận'}</p>
                  <p className="font-mono-web3 text-[11px]">Mã sandbox: {inspectCert.certCode || 'Chưa cấp'}</p>
                </div>
              ) : !hasLanguageCertificate && inspectCert.track !== 'language_exam' ? (
                <p className="rounded border border-[var(--inkwash-9a7736,var(--theme-border-accent))]/40 bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))]/60 p-3 text-[12.5px] text-[var(--inkwash-5e4d2d,var(--theme-warning))]">
                  Hoàn thành chứng chỉ ngôn ngữ trước để mở kỳ thi này.
                </p>
              ) : (
                <p className="text-[12px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                  Bản mô tả kỳ thi; chưa thể thi hoặc được cấp chứng chỉ trong bản xem trước.
                </p>
              )}
            </ParchmentScrollBox>
            {inspectCert.certified && (
              <p className="text-center text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                Kết quả chỉ được lưu trong sandbox local, không phải chứng chỉ chính thức.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setInspectCert(null)}>Đóng</SumiBrushButton>
              <VermilionSealButton disabled>
                Kỳ thi chưa khả dụng
              </VermilionSealButton>
            </div>
          </div>
        </ParchmentModalShell>
      )}
    </div>
  );
};

/* =========================================================
   3. AssessmentCenterView (Trung tâm đánh giá)
   ========================================================= */
export const AssessmentCenterView: React.FC<{
  certs: CertRecord[];
  onBack: () => void;
}> = ({ certs, onBack }) => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<'overview' | 'cases' | 'rank' | 'stats'>('overview');
  const [showHelp, setShowHelp] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState('');
  const reviewerCert = certs.find((cert) => cert.track === 'reviewer');
  const tabs = [
    { key: 'overview', label: 'Tổng quan' },
    { key: 'cases', label: 'Ca của tôi' },
    { key: 'rank', label: 'Cấp bậc' },
    { key: 'stats', label: 'Thống kê' },
  ] as const;

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
      <ScreenHeader
        title="Trung tâm đánh giá"
        onBack={onBack}
        backLabel="Quay lại"
        rightSlot={
          <SumiBrushButton onClick={() => setShowHelp(true)} className="!min-h-[34px] !px-3 !text-[12px]">
            Cách hoạt động
          </SumiBrushButton>
        }
      />

      <R38FeatureGate title={t('wallet.reviewerCenter')} />

      <div className="flex rounded-xl border-2 border-[var(--theme-border)] bg-[var(--theme-bg-warning)] p-1 shadow-[0_3px_0_rgba(39,30,20,0.2)]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            aria-pressed={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`min-h-[36px] flex-1 rounded-lg px-2 text-[12px] font-semibold transition-colors sm:text-[13px] ${
              activeTab === tab.key
                ? 'bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] text-[var(--inkwash-fff8ed,var(--theme-text-on-strong))] shadow-sm'
                : 'text-[var(--inkwash-2a241e,var(--theme-text-primary))] hover:bg-[var(--inkwash-f4e7d4,var(--theme-bg-surface-raised))]/45'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
                Bản dịch ứng tuyển
              </h2>
              <span className="mt-1 inline-flex rounded bg-[var(--inkwash-f0cbb4,var(--theme-bg-surface-raised))] px-2 py-1 text-[12px] font-semibold text-[var(--inkwash-9b2420,var(--theme-danger))]">
                0 bản
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRefreshMessage('Danh sách local đã được làm mới.')}
              className="rounded px-3 py-2 text-[13px] font-medium text-[var(--inkwash-3d352c,var(--theme-text-primary))] hover:bg-[var(--inkwash-e6d9c2,var(--theme-bg-surface-raised))]/70"
            >
              Làm mới
            </button>
          </div>
          <ParchmentScrollBox className="p-3.5">
            <p className="font-serif-literary text-[13px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Chưa có bản dịch nào được gửi lên
            </p>
            <p className="mt-1 text-[13px] text-[var(--inkwash-756b5e,var(--theme-text-muted))]">
              Bản dịch thử của dịch giả ứng tuyển sẽ xuất hiện ở đây ngay khi được gửi.
            </p>
          </ParchmentScrollBox>
          {refreshMessage && <p className="text-right text-[11px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">{refreshMessage}</p>}
        </section>
      )}

      {activeTab === 'cases' && (
        <section className="space-y-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">Ca của tôi</h2>
          <ParchmentScrollBox className="p-3.5">
            <p className="font-serif-literary text-[13px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Chưa có ca đánh giá được giao
            </p>
            <p className="mt-1 text-[13px] text-[var(--inkwash-756b5e,var(--theme-text-muted))]">
              Ca được phân công sẽ xuất hiện tại đây trong bản kết nối đầy đủ.
            </p>
          </ParchmentScrollBox>
        </section>
      )}

      {activeTab === 'rank' && (
        <section className="space-y-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">Cấp bậc Reviewer</h2>
          <ParchmentScrollBox className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-serif-literary text-[15px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                {reviewerCert?.certified ? reviewerCert.rankName || 'Reviewer đã chứng nhận' : 'Chưa có chứng chỉ Reviewer'}
              </p>
              <p className="mt-1 text-[12px] text-[var(--inkwash-756b5e,var(--theme-text-muted))]">
                {reviewerCert?.certified
                  ? `Điểm chứng chỉ: ${reviewerCert.score ?? 0}/100`
                  : 'Hoàn thành chứng chỉ Reviewer để mở các ca đánh giá.'}
              </p>
            </div>
            <SealStampBadge text={reviewerCert?.certified ? 'Đã chứng nhận' : 'Chưa mở khóa'} />
          </ParchmentScrollBox>
        </section>
      )}

      {activeTab === 'stats' && (
        <section className="space-y-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">Thống kê</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Ca đã nhận', '0'],
              ['Ca đã hoàn tất', '0'],
              ['Điểm đánh giá', '—'],
              ['Thời gian phản hồi', '—'],
            ].map(([label, value]) => (
              <ParchmentScrollBox key={label} className="p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wide text-[var(--inkwash-756b5e,var(--theme-text-muted))]">{label}</p>
                <p className="mt-1 font-mono-web3 text-[21px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{value}</p>
              </ParchmentScrollBox>
            ))}
          </div>
        </section>
      )}

      {showHelp && (
        <ParchmentModalShell
          title="Cách hoạt động của Trung tâm đánh giá"
          subtitle="Quy trình dành cho Reviewer"
          onClose={() => setShowHelp(false)}
          maxWidthClass="max-w-md"
        >
          <ParchmentScrollBox className="space-y-2 p-4 text-[13px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
            <p>Bản dịch ứng tuyển và ca được giao sẽ hiển thị trong các tab tương ứng.</p>
            <p>
              Bản dựng hiện tại chỉ có giao diện minh họa; chưa kết nối hệ thống phân ca, chấm điểm
              hoặc cập nhật cấp bậc Reviewer.
            </p>
          </ParchmentScrollBox>
        </ParchmentModalShell>
      )}
    </div>
  );
};

/* =========================================================
   4. MReportCenterView (Trung tâm Báo cáo & Xử lý vi phạm)
   ========================================================= */
const REPORT_CENTER_CATEGORIES = [
  'Nội dung cấm',
  'Đạo nhái',
  'Vi phạm bản quyền',
  'Nguồn giả / mạo danh',
  'Lý do khác',
] as const;

type ReportCenterCategory = (typeof REPORT_CENTER_CATEGORIES)[number];

const getReportCenterCategory = (category: ViolationReport['category']): ReportCenterCategory => {
  switch (category) {
    case 'Đạo văn / Sao chép':
      return 'Đạo nhái';
    case 'Dịch máy kém chất lượng':
      return 'Lý do khác';
    case 'Nội dung vi phạm':
      return 'Nội dung cấm';
    case 'Gian lận Stake':
      return 'Nguồn giả / mạo danh';
    default:
      return category;
  }
};

export const ReportCenterView: React.FC<{
  reports: ViolationReport[];
  onCreateReport: (
    storyTitle: string,
    targetType: ViolationReport['targetType'],
    category: ViolationReport['category'],
    reason: string,
    lane: ModerationLane
  ) => void;
  onBack: () => void;
}> = ({ reports, onCreateReport, onBack }) => {
  const { t } = useI18n();
  const [showNewModal, setShowNewModal] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | ReportCenterCategory>('all');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [processReportId, setProcessReportId] = useState<string | null>(null);
  const [storyTitle, setStoryTitle] = useState('');
  const [targetType, setTargetType] = useState<ViolationReport['targetType']>('Truyện');
  const [category, setCategory] = useState<ReportCenterCategory>('Lý do khác');
  const [lane, setLane] = useState<ModerationLane>('P2');
  const [reason, setReason] = useState('');
  const filteredReports = reports.filter(
    (report) =>
      activeCategory === 'all' || getReportCenterCategory(report.category) === activeCategory
  );
  const selectedReport = reports.find((report) => report.id === selectedReportId) || null;
  const processReport = reports.find((report) => report.id === processReportId) || null;

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
      <ScreenHeader
        title="Trung tâm tố cáo"
        onBack={onBack}
        backLabel="Quay lại"
        rightSlot={
          <SumiBrushButton onClick={() => setShowHelp(true)} className="!min-h-[34px] !px-3 !text-[12px]">
            Cách hoạt động
          </SumiBrushButton>
        }
      />

      <R38FeatureGate title={t('wallet.moderationCenter')} />

      <nav aria-label="Lọc hồ sơ tố cáo" className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <InkBrushButton active={activeCategory === 'all'} onClick={() => setActiveCategory('all')}>
          Tất cả
        </InkBrushButton>
        {REPORT_CENTER_CATEGORIES.map((item) => (
          <InkBrushButton
            key={item}
            active={activeCategory === item}
            onClick={() => setActiveCategory(item)}
          >
            {item}
          </InkBrushButton>
        ))}
      </nav>

      <ParchmentScrollBox className="space-y-2 p-3.5 text-[12px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
        <p><strong>P0:</strong> miễn phí, không có paid-priority lane. <strong>P1:</strong> lane rights/copyright riêng.</p>
        <p>
          <strong>P2:</strong> cần tối thiểu 20 KDV active trước khi nhận cọc/mở collection; mức cọc
          là 20 INK và cần 10 supporters hợp lệ trong 720 giờ UTC liên tục tính từ thời điểm máy chủ ghi nhận bắt đầu. Đóng tạm do thiếu năng lực không đặt lại hạn. Panel 7 người (4 T1, 2 T2, 1 T3), quorum 5; chỉ 5 phiếu
          cùng hướng mới đủ kết luận, còn 3–2 là deadlock.
        </p>
        <p>
          Thời hạn appeal, khoản cọc riêng 100 INK và điều kiện hoàn tiền phải theo disposition
          cụ thể do máy chủ trả về. Bản xem trước này không có bộ đếm thời hạn hay settlement thật.
        </p>
      </ParchmentScrollBox>

      <section aria-labelledby="p2-workflow-preview-title" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="p2-workflow-preview-title"
            className="font-serif-literary text-[18px] font-medium text-[var(--theme-warning)]"
          >
            Luồng P2 · trạng thái và bảo vệ
          </h2>
          <span className="rounded bg-[var(--theme-bg-surface-raised)] px-2 py-1 text-[10px] font-semibold text-[var(--theme-warning)]">
            Tham chiếu thiết kế · không phải hồ sơ đang chạy
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <ParchmentScrollBox className="space-y-2.5 p-3.5">
            <h3 className="text-[13px] font-bold text-[var(--theme-warning)]">1. Gửi tố cáo và theo dõi hồ sơ</h3>
            <p className="text-[12px] leading-relaxed text-[var(--theme-warning)]">
              Trước khi gửi, người tố cáo xem lại đối tượng, lý do và bằng chứng sẽ được chia sẻ.
              Biên nhận chỉ xác nhận đã tiếp nhận, không khẳng định có vi phạm.
            </p>
            <p className="text-[11.5px] leading-relaxed text-[var(--theme-warning)]">
              Trạng thái có thể có: nháp · đã gửi · cần bổ sung · rà soát danh tính · trùng/không hợp lệ · chờ rà soát năng lực.
              Đây là danh sách trạng thái, không phản ánh tiến độ hồ sơ nào.
            </p>
            <p className="rounded bg-[var(--theme-bg-surface-raised)] p-2 text-[11px] leading-relaxed text-[var(--theme-danger)]">
              Không công khai nhãn “vi phạm” trước khi quyết định cuối cùng và kháng nghị đã kết thúc.
              Danh tính và bằng chứng chỉ hiển thị theo quyền được cấp.
            </p>
            <p className="text-[11px] leading-relaxed text-[var(--theme-warning)]">
              Gửi P1/P2 không tự tạo yêu cầu gỡ bỏ pháp lý và không ghi trực tiếp vào ledger.
            </p>
          </ParchmentScrollBox>

          <ParchmentScrollBox className="space-y-2.5 p-3.5">
            <h3 className="text-[13px] font-bold text-[var(--theme-warning)]">2. Điều kiện nhận cọc và gom ủng hộ</h3>
            <p className="text-[12px] leading-relaxed text-[var(--theme-warning)]">
              Chỉ mở khi rà soát danh tính hoàn tất và đủ năng lực panel. Trước đó, trạng thái chờ năng lực
              hoặc rà soát danh tính không thu cọc, không khởi động đồng hồ.
            </p>
            <ul className="space-y-1 text-[11.5px] text-[var(--theme-warning)]">
              <li>• Cọc P2: 20 INK; thời điểm bắt đầu và hạn do máy chủ ghi nhận.</li>
              <li>• Cần 10 người ủng hộ hợp lệ trong 720 giờ UTC liên tục.</li>
              <li>• Ủng hộ là yêu cầu được xem xét, không phải bỏ phiếu kết tội.</li>
              <li>• Không hiển thị danh tính người ủng hộ nếu policy không cho phép.</li>
            </ul>
            <p className="rounded bg-[var(--theme-bg-surface-raised)] p-2 text-[11px] leading-relaxed text-[var(--theme-danger)]">
              Chưa có dữ liệu máy chủ thì không hiển thị số đã đạt, thời gian còn lại hoặc nút góp ủng hộ.
            </p>
          </ParchmentScrollBox>

          <ParchmentScrollBox className="space-y-2.5 p-3.5">
            <h3 className="text-[13px] font-bold text-[var(--theme-warning)]">3. Hội đồng và kết quả</h3>
            <p className="text-[12px] leading-relaxed text-[var(--theme-warning)]">
              Hội đồng gồm 7 người (4 T1, 2 T2, 1 T3); quorum 5. Chỉ 5 phiếu hợp lệ cùng hướng mới tạo
              kết quả theo merits. Phiếu trắng, từ chối vì xung đột, không phản hồi hoặc bị vô hiệu không
              được tính thành phiếu kết luận.
            </p>
            <p className="text-[11.5px] leading-relaxed text-[var(--theme-warning)]">
              Các kết quả riêng biệt: có vi phạm / không vi phạm (có thể kháng nghị), deadlock, thiếu quorum,
              không đủ bằng chứng. Thiếu năng lực không phải là kết luận merits.
            </p>
          </ParchmentScrollBox>

          <ParchmentScrollBox className="space-y-2.5 p-3.5">
            <h3 className="text-[13px] font-bold text-[var(--theme-warning)]">4. Kháng nghị và hoàn cọc</h3>
            <p className="text-[12px] leading-relaxed text-[var(--theme-warning)]">
              Máy chủ phải trả về quyền/thời hạn kháng nghị, thời gian grace, hold đang mở và disposition
              hoàn tiền. Cọc P2 20 INK và cọc kháng nghị 100 INK là hai nghĩa vụ riêng.
            </p>
            <p className="text-[11.5px] leading-relaxed text-[var(--theme-warning)]">
              Trạng thái tiền: đang giữ · đủ điều kiện hoàn · đang xử lý · đã hoàn. Rút tố cáo sau khi panel
              bắt đầu chỉ thay đổi standing; không tự động hoàn cọc.
            </p>
            <p className="rounded bg-[var(--theme-bg-surface-raised)] p-2 text-[11px] leading-relaxed text-[var(--theme-danger)]">
              Không tự tạo đồng hồ appeal cho kết thúc không có quyền appeal; thiếu-support phải nhận
              disposition hoàn tiền rõ ràng từ máy chủ.
            </p>
          </ParchmentScrollBox>

          <ParchmentScrollBox className="space-y-2.5 p-3.5 sm:col-span-2">
            <h3 className="text-[13px] font-bold text-[var(--theme-warning)]">5. Đóng do thiếu năng lực và mở lại</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded border border-[var(--theme-border-accent)]/15 bg-[var(--theme-bg-surface-raised)]/70 p-2.5">
                <p className="text-[12px] font-semibold text-[var(--theme-warning)]">Đóng tạm</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--theme-warning)]">
                  Cọc và lineage được giữ; tạo attempt kế tiếp nhưng giữ nguyên thời điểm bắt đầu, hạn 720 giờ
                  và policy version. Không thu cọc lần hai, không cấp quyền hoàn lần hai, không khởi động lại đồng hồ.
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[var(--theme-danger)]">
                  Trước khi tiếp tục: dựng lại snapshot và xác minh lại điều kiện của từng người ủng hộ; loại người
                  không còn hợp lệ và phải đạt lại ngưỡng trước khi lập panel.
                </p>
              </div>
              <div className="rounded border border-[var(--theme-border-accent)]/15 bg-[var(--theme-bg-surface-raised)]/70 p-2.5">
                <p className="text-[12px] font-semibold text-[var(--theme-warning)]">Đóng cuối cùng / không đủ ủng hộ</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--theme-warning)]">
                  Chỉ hoàn đúng một lần theo disposition máy chủ. Sau khi hoàn tất và hết cooldown 168 giờ,
                  lần mở mới dùng attempt, lineage, khoản cọc và snapshot ủng hộ mới.
                </p>
              </div>
            </div>
          </ParchmentScrollBox>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
            Hồ sơ theo lưu trình
          </h2>
          <span className="rounded bg-[var(--inkwash-f0cbb4,var(--theme-bg-surface-raised))] px-2 py-1 text-[12px] font-semibold text-[var(--inkwash-9b2420,var(--theme-danger))]">
            {reports.length} hồ sơ local
          </span>
        </div>
        <VermilionSealButton
          onClick={() => setShowNewModal(true)}
          className="!min-h-[36px] !px-3 !py-1.5 !text-[12px]"
        >
          Tạo hồ sơ mẫu
        </VermilionSealButton>
      </div>

      <div className="space-y-4">
        {filteredReports.map((rep) => {
          const laneLabel = rep.lane || 'Chưa xác định';
          const steps = [
            {
              title: 'P0 · miễn phí',
              detail: 'Không có paid-priority lane.',
            },
            {
              title: 'P1 · quyền tác giả',
              detail: 'Lane riêng cho rights/copyright.',
            },
            {
              title: 'P2 · policy/content',
              detail: '20 KDV active trước khi nhận cọc; 10 supporters trong 720 giờ UTC từ thời điểm bắt đầu do máy chủ ghi nhận. Đóng tạm không đặt lại hạn.',
            },
            {
              title: 'Panel',
              detail: '7 KDV (4 T1, 2 T2, 1 T3), quorum 5; cần 5 phiếu cùng hướng.',
            },
            {
              title: 'Appeal',
              detail: 'Thời hạn và điều kiện hoàn theo disposition do máy chủ trả về; khoản 100 INK tách biệt với cọc P2.',
            },
          ];

          return (
            <article
              key={rep.id}
              className="overflow-hidden rounded-[18px] border-[3px] border-[var(--inkwash-2a241e,var(--theme-border))] bg-gradient-to-br from-[var(--inkwash-dfc18e,var(--theme-gradient-start))] via-[var(--inkwash-d5b078,var(--theme-gradient-middle))] to-[var(--inkwash-bd8d50,var(--theme-gradient-end))] shadow-[0_5px_15px_rgba(54,39,19,0.2)]"
            >
              <header className="flex items-center gap-2.5 border-b border-[var(--inkwash-2a241e,var(--theme-border))]/15 bg-[var(--inkwash-fff7e8,var(--theme-bg-surface-raised))]/20 px-3 py-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/50 bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))] font-serif-literary text-[14px] font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                  {rep.reporter.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif-literary text-[14px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    @{rep.reporter}
                  </p>
                  <p className="truncate text-[12px] text-[var(--inkwash-6b6256,var(--theme-text-muted))]">
                    {rep.targetType} · Người gửi tố cáo
                  </p>
                </div>
                <SealStampBadge text="Mô phỏng local" />
              </header>

              <div className="space-y-3 px-3 py-3">
                <div className="rounded bg-[var(--inkwash-fbf2df,var(--theme-bg-surface-raised))] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--inkwash-8a5817,var(--theme-warning))]">
                  Hồ sơ minh họa trong trình duyệt · chưa gửi đến moderation service
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded bg-[var(--inkwash-fbf2df,var(--theme-bg-surface-raised))] px-2 py-1 text-[11px] font-medium text-[var(--inkwash-3d352c,var(--theme-text-primary))]">
                    {getReportCenterCategory(rep.category)}
                  </span>
                  <span className="rounded bg-[var(--inkwash-fbf2df,var(--theme-bg-surface-raised))]/75 px-2 py-1 text-[11px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                    Lane: {laneLabel}
                  </span>
                  <span className="rounded bg-[var(--inkwash-fbf2df,var(--theme-bg-surface-raised))]/75 px-2 py-1 text-[11px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                    {rep.targetType === 'Truyện' ? 'Cả bộ truyện' : 'Mục liên quan'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    {
                      title: 'P2 CAPACITY',
                      value: '≥20 KDV',
                      note: 'Active trước khi nhận cọc',
                    },
                    {
                      title: 'SUPPORTERS',
                      value: '10 cần đạt',
                      note: 'Trong 720 giờ UTC của máy chủ',
                    },
                    {
                      title: 'PANEL',
                      value: '7 · quorum 5',
                      note: '5 phiếu cùng hướng',
                    },
                  ].map((stat) => (
                    <div
                      key={stat.title}
                      className="rounded-[15px] border-2 border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-c79a5e,var(--theme-bg-warning))]/45 px-2.5 py-2"
                    >
                      <p className="text-[9.5px] font-semibold tracking-[0.06em] text-[var(--inkwash-675844,var(--theme-text-primary))]">
                        {stat.title}
                      </p>
                      <p className="font-mono-web3 mt-0.5 text-[16px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                        {stat.value}
                      </p>
                      <p className="text-[10px] text-[var(--inkwash-6b6256,var(--theme-text-muted))]">{stat.note}</p>
                    </div>
                  ))}
                </div>

                <ol className="space-y-1.5 border-l-2 border-[var(--inkwash-85683e,var(--theme-border-accent))]/35 pl-3">
                  {steps.map((step) => (
                    <li key={step.title} className="relative flex items-start justify-between gap-2">
                      <span className="absolute -left-[18px] mt-1.5 h-2.5 w-2.5 rounded-full border border-[var(--inkwash-795f38,var(--theme-border-accent))] bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))]" />
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{step.title}</p>
                        <p className="text-[11.5px] text-[var(--inkwash-756b5e,var(--theme-text-muted))]">{step.detail}</p>
                      </div>
                      <span className="shrink-0 rounded bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))]/75 px-2 py-1 text-[10px] font-semibold text-[var(--inkwash-756b5e,var(--theme-text-muted))]">
                        R3.8 · Bản xem trước
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-2">
                  <p className="font-serif-literary text-[12.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    {rep.storyTitle}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12px] text-[var(--inkwash-6b6256,var(--theme-text-muted))]">{rep.reason}</p>
                  <p className="mt-1 text-[11px] text-[var(--inkwash-756b5e,var(--theme-text-muted))]">
                    {rep.createdAt} · Chưa có quyết định hoặc sanction
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <VermilionSealButton
                    onClick={() => setProcessReportId(rep.id)}
                    className="!min-h-[36px] flex-1 !py-1.5 !text-[12px]"
                  >
                    Xem quy tắc minh họa
                  </VermilionSealButton>
                  <SumiBrushButton
                    onClick={() => setSelectedReportId(rep.id)}
                    className="!min-h-[36px] !py-1.5 !text-[12px]"
                  >
                    Chi tiết
                  </SumiBrushButton>
                </div>
              </div>
            </article>
          );
        })}
        {filteredReports.length === 0 && (
          <ParchmentScrollBox className="p-4 text-[13px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            Không có hồ sơ trong nhóm này.
          </ParchmentScrollBox>
        )}
      </div>

      {showHelp && (
        <ParchmentModalShell
          title="Cách hoạt động"
          subtitle="R3.8 · bản xem trước, không phải hồ sơ vận hành"
          onClose={() => setShowHelp(false)}
          maxWidthClass="max-w-lg"
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-2 p-4 text-[12.5px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
              <p>
                P0 miễn phí, không có paid-priority lane. P1 dành riêng cho rights/copyright. P2 cần
                tối thiểu 20 KDV active trước khi nhận cọc/mở collection; mức cọc là 20 INK và cần
                10 supporters hợp lệ trong 720 giờ UTC liên tục tính từ thời điểm máy chủ ghi nhận.
                Đóng tạm vì thiếu năng lực giữ nguyên hạn ban đầu.
              </p>
              <p>
                Panel có 7 người (4 T1, 2 T2, 1 T3), quorum 5 và cần 5 phiếu cùng hướng. Tỷ số 3–2 là
                deadlock, không phải kết luận. Thời hạn appeal và điều kiện hoàn khoản cọc riêng 100
                INK phải theo disposition do máy chủ trả về; không suy ra từ một bộ đếm chung.
              </p>
            </ParchmentScrollBox>
            <p className="text-[11.5px] leading-relaxed text-[var(--inkwash-75110c,var(--theme-danger))]">
              Các hồ sơ, năng lực panel và kết quả trong màn hình đều là dữ liệu local; không thu
              cọc, xác minh eligibility, bỏ phiếu hoặc settlement.
            </p>
          </div>
        </ParchmentModalShell>
      )}

      {processReport && (
        <ParchmentModalShell
          title="Lưu trình xử lý"
          subtitle={processReport.storyTitle}
          onClose={() => setProcessReportId(null)}
          maxWidthClass="max-w-lg"
          headerRight={<SealStampBadge text="Mô phỏng local" />}
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-2 p-4 text-[12.5px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
              <p><strong>Lane:</strong> {processReport.lane || 'Chưa xác định trong dữ liệu mẫu'}.</p>
              <p><strong>P2 capacity:</strong> 20 KDV active trước cọc; 10 supporters hợp lệ trong 720 giờ UTC từ thời điểm bắt đầu do máy chủ ghi nhận; đóng tạm không đặt lại hạn.</p>
              <p><strong>Panel:</strong> 7 KDV, quorum 5; 5 phiếu cùng hướng mới đủ kết luận. 3–2 là deadlock.</p>
              <p><strong>Appeal:</strong> thời hạn và hoàn cọc theo disposition cụ thể do máy chủ trả về; 100 INK tách biệt với cọc P2.</p>
            </ParchmentScrollBox>
            <p className="text-[11.5px] text-[var(--inkwash-75110c,var(--theme-danger))]">
              Đây là policy reference, không phải tiến độ thực của hồ sơ. Bản xem thử không có panel
              hoặc quyết định có thẩm quyền.
            </p>
          </div>
        </ParchmentModalShell>
      )}

      {selectedReport && (
        <ParchmentModalShell
          title="Chi tiết hồ sơ"
          subtitle={selectedReport.storyTitle}
          onClose={() => setSelectedReportId(null)}
          maxWidthClass="max-w-lg"
          headerRight={<SealStampBadge text="Mô phỏng local" />}
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-2 p-4 text-[13px] text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
              <p>Người gửi: <strong>@{selectedReport.reporter}</strong></p>
              <p>Lane: {selectedReport.lane || 'Chưa xác định trong dữ liệu mẫu'}</p>
              <p>Đối tượng: {selectedReport.targetType} · {getReportCenterCategory(selectedReport.category)}</p>
              <p className="leading-relaxed">{selectedReport.reason}</p>
              <p className="border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-2 text-[12px]">
                Không có phiếu, finding, sanction hoặc trạng thái xử lý từ backend trong bản demo.
              </p>
            </ParchmentScrollBox>
          </div>
        </ParchmentModalShell>
      )}

      {showNewModal && (
        <ParchmentModalShell
          title="Tạo hồ sơ minh họa"
          subtitle="Chỉ lưu trong trình duyệt · không gửi đến moderation service"
          onClose={() => setShowNewModal(false)}
          maxWidthClass="max-w-md"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!storyTitle.trim() || !reason.trim()) return;
              onCreateReport(storyTitle.trim(), targetType, category, reason.trim(), lane);
              setStoryTitle('');
              setReason('');
              setLane('P2');
              setShowNewModal(false);
            }}
            className="space-y-3.5"
          >
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Tên truyện / đối tượng
              </label>
              <input
                type="text"
                value={storyTitle}
                onChange={(e) => setStoryTitle(e.target.value)}
                placeholder="Ví dụ: Cửu Thiên Mặc Đạo - Chương 2"
                className="w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-3 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Lane xử lý
              </label>
              <select
                value={lane}
                onChange={(e) => setLane(e.target.value as ModerationLane)}
                className="ink-choice-field w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-2.5 py-2 text-[13px]"
              >
                <option value="P0">P0 · miễn phí</option>
                <option value="P1">P1 · quyền tác giả</option>
                <option value="P2">P2 · policy/content</option>
              </select>
              <p className="mt-1 text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                P2 chỉ nhận cọc sau khi đủ 20 KDV active; demo không thu cọc.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">Loại</label>
                <select
                  value={targetType}
                  onChange={(e) => setTargetType(e.target.value as ViolationReport['targetType'])}
                  className="ink-choice-field w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-2.5 py-2 text-[13px]"
                >
                  <option value="Truyện">Truyện</option>
                  <option value="Bản dịch">Bản dịch</option>
                  <option value="Bình luận">Bình luận</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">Lỗi</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReportCenterCategory)}
                  className="ink-choice-field w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-2.5 py-2 text-[13px]"
                >
                  {REPORT_CENTER_CATEGORIES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Mô tả chi tiết &amp; bằng chứng
              </label>
              <textarea
                rows={4}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ghi rõ chương, đoạn văn hoặc liên kết đối chiếu..."
                className="w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-3 py-2 text-[13.5px]"
              />
            </div>
            <section
              aria-live="polite"
              aria-label="Bản xem trước hồ sơ mẫu"
              className="space-y-1 rounded border border-[var(--theme-border-accent)]/15 bg-[var(--theme-bg-surface-raised)] p-3 text-[11.5px] leading-relaxed text-[var(--theme-warning)]"
            >
              <p className="font-semibold text-[var(--theme-warning)]">Bản xem trước sẽ lưu cục bộ</p>
              <p>{targetType} · {getReportCenterCategory(category)} · {lane}</p>
              <p>{reason.trim() || 'Chưa có mô tả hoặc tham chiếu bằng chứng.'}</p>
              <p>Không tải tệp lên; không gửi nội dung đến moderation service.</p>
            </section>
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setShowNewModal(false)}>Hủy</SumiBrushButton>
              <VermilionSealButton type="submit">Lưu hồ sơ mẫu</VermilionSealButton>
            </div>
          </form>
        </ParchmentModalShell>
      )}
    </div>
  );
};

/* =========================================================
   4. MSimulationLabView (Phòng Mô phỏng Kinh tế Tokenomics)
   ========================================================= */
type SandboxRole = 'Độc giả' | 'Tác giả' | 'Dịch giả' | 'Kiểm duyệt' | 'Reviewer';

const buildSandboxAccounts = (): { name: string; role: SandboxRole }[] => {
  const groups: { role: SandboxRole; count: number; prefix: string }[] = [
    { role: 'Độc giả', count: 14, prefix: 'reader' },
    { role: 'Tác giả', count: 12, prefix: 'author' },
    { role: 'Dịch giả', count: 12, prefix: 'translator' },
    { role: 'Kiểm duyệt', count: 11, prefix: 'moderator' },
    { role: 'Reviewer', count: 12, prefix: 'reviewer' },
  ];

  return groups.flatMap(({ role, count, prefix }) =>
    Array.from({ length: count }, (_, index) => ({
      name: index === 0 && prefix === 'reader' ? 'reader_tuan' : `${prefix}_${String(index + 1).padStart(2, '0')}`,
      role,
    }))
  );
};

const SANDBOX_ACCOUNTS = buildSandboxAccounts();

const REVENUE_SPLIT_BUCKETS = [
  { key: 'creator', label: 'Nhóm tác giả / beneficiaries', bps: 7000, share: '70%' },
  { key: 'reader', label: 'Quỹ bảo vệ độc giả', bps: 2000, share: '20%' },
  { key: 'operations', label: 'Vận hành nền tảng', bps: 400, share: '4%' },
  { key: 'infrastructure', label: 'Hạ tầng', bps: 150, share: '1.5%' },
  { key: 'contingency', label: 'Dự phòng', bps: 50, share: '0.5%' },
  { key: 'moderator', label: 'Quỹ kiểm duyệt', bps: 300, share: '3%' },
  { key: 'referral', label: 'Quỹ giới thiệu', bps: 100, share: '1%' },
] as const;

const allocateNetRevenueAtoms = (totalInk: number) => {
  const totalAtoms = totalInk * 100;
  const allocations = REVENUE_SPLIT_BUCKETS.map((bucket, index) => {
    const numerator = totalAtoms * bucket.bps;
    return {
      ...bucket,
      index,
      atoms: Math.floor(numerator / 10_000),
      remainder: numerator % 10_000,
    };
  });
  const unallocatedAtoms = totalAtoms - allocations.reduce((sum, item) => sum + item.atoms, 0);

  allocations
    .slice()
    .sort((a, b) => b.remainder - a.remainder || a.index - b.index)
    .slice(0, unallocatedAtoms)
    .forEach((item) => {
      const allocation = allocations[item.index];
      allocation.atoms += 1;
    });

  return allocations;
};

const formatInkAtoms = (atoms: number) =>
  `${Math.floor(atoms / 100).toLocaleString('vi-VN')},${String(atoms % 100).padStart(2, '0')}`;

export const SimulationLabView: React.FC<{
  onBack: () => void;
  onOpenReports: () => void;
  onOpenAssessment: () => void;
}> = ({ onBack, onOpenReports, onOpenAssessment }) => {
  const [roleFilter, setRoleFilter] = useState<'Tất cả' | SandboxRole>('Tất cả');
  const [accountSearch, setAccountSearch] = useState('');
  const [selectedUsername, setSelectedUsername] = useState<string | null>(null);
  const [netEligibleRevenueInk, setNetEligibleRevenueInk] = useState(10_000);
  const revenueAllocations = allocateNetRevenueAtoms(netEligibleRevenueInk);
  const filteredAccounts = SANDBOX_ACCOUNTS.filter((account) => {
    if (roleFilter !== 'Tất cả' && account.role !== roleFilter) return false;
    if (accountSearch.trim()) {
      return account.name.toLowerCase().includes(accountSearch.trim().toLowerCase());
    }
    return true;
  });
  const selectedAccount = SANDBOX_ACCOUNTS.find((account) => account.name === selectedUsername);

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
      <ScreenHeader
        title="Phòng mô phỏng cơ chế R2"
        subtitle="Dữ liệu local để xem giao diện; không phát sinh INK, stake, quyền hạn hoặc thanh toán thật."
        onBack={onBack}
        backLabel="Quay lại Hồ sơ"
      />

      <ParchmentScrollBox className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-literary text-[17px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Chọn danh tính mô phỏng
            </h2>
            <p className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
              61 danh tính local để xem cơ chế; không phải đăng nhập Pi · đang chọn:{' '}
              <strong>{selectedUsername || 'Chưa chọn'}</strong>
            </p>
          </div>
          <SealStampBadge text={`${SANDBOX_ACCOUNTS.length} tài khoản`} />
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--inkwash-6d6253,var(--theme-text-muted))]" />
          <input
            type="text"
            value={accountSearch}
            onChange={(event) => setAccountSearch(event.target.value)}
            placeholder="Tìm tài khoản sandbox..."
            aria-label="Tìm tài khoản sandbox"
            className="w-full rounded-full border border-[var(--inkwash-cbb793,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] py-2 pl-9 pr-3 text-[13.5px] outline-none focus:ring-2 focus:ring-[var(--inkwash-a41d17,var(--theme-focus))]/40"
          />
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {(['Tất cả', 'Độc giả', 'Tác giả', 'Dịch giả', 'Kiểm duyệt', 'Reviewer'] as const).map(
            (role) => (
              <InkBrushButton
                key={role}
                variant="genre"
                active={roleFilter === role}
                onClick={() => setRoleFilter(role)}
              >
                {role}
              </InkBrushButton>
            )
          )}
        </div>

        <div className="max-h-64 overflow-y-auto rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/10 bg-[var(--inkwash-f8f1df,var(--theme-bg-surface-raised))]/45 p-2">
          {filteredAccounts.length === 0 ? (
            <p className="p-3 text-[13px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">Không tìm thấy tài khoản phù hợp.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filteredAccounts.map((account) => {
                const isSelected = selectedUsername === account.name;
                return (
                  <button
                    key={account.name}
                    type="button"
                    onClick={() => setSelectedUsername(account.name)}
                    className={`flex items-center justify-between rounded border px-3 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))]/10'
                        : 'border-[var(--inkwash-2a241e,var(--theme-border))]/15 bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] hover:border-[var(--inkwash-9a7736,var(--theme-border-accent))]'
                    }`}
                  >
                    <span>
                      <span className="block font-serif-literary text-[14px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                        @{account.name}
                      </span>
                      <span className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">{account.role}</span>
                    </span>
                    {isSelected && <SealStampBadge text="Đang dùng" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {selectedAccount && (selectedAccount.role === 'Kiểm duyệt' || selectedAccount.role === 'Reviewer') && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[var(--inkwash-9a7736,var(--theme-border-accent))]/35 bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))]/65 p-3">
            <div>
              <p className="font-serif-literary text-[14px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                Công cụ theo vai trò: {selectedAccount.role}
              </p>
              <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                Chỉ đổi danh tính demo trên giao diện; không cấp chứng chỉ hoặc quyền vận hành.
              </p>
            </div>
            {selectedAccount.role === 'Kiểm duyệt' ? (
              <VermilionSealButton onClick={onOpenReports}>
                Mở Trung tâm tố cáo
              </VermilionSealButton>
            ) : (
              <VermilionSealButton onClick={onOpenAssessment}>
                Mở Trung tâm đánh giá
              </VermilionSealButton>
            )}
          </div>
        )}

      </ParchmentScrollBox>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ParchmentScrollBox className="space-y-4 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-[var(--inkwash-8e1711,var(--theme-danger))]" />
            <h2 className="font-serif-literary text-[17px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Net Eligible Revenue đầu vào
            </h2>
          </div>
          <div className="flex justify-between text-[13px]">
            <span>Sau thuế và phí bên thứ ba</span>
            <strong className="font-mono-web3 text-[var(--inkwash-8e1711,var(--theme-danger))]">
              {netEligibleRevenueInk.toLocaleString('vi-VN')} INK
            </strong>
          </div>
          <input
            type="range"
            min="0"
            max="1000000"
            step="100"
            value={netEligibleRevenueInk}
            onChange={(event) => setNetEligibleRevenueInk(Number(event.target.value))}
            aria-label="Net Eligible Revenue giả lập"
            className="w-full accent-[var(--inkwash-a41d17,var(--theme-focus))]"
          />
          <p className="text-[12px] leading-relaxed text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            Đây không phải doanh thu gộp hay dự báo thu nhập. Input chỉ dùng kiểm tra cách chia
            bucket direct paid unlock; không tạo số dư hoặc payout.
          </p>
          <div className="rounded border border-[var(--inkwash-9a7736,var(--theme-border-accent))]/30 bg-[var(--inkwash-eee3cb,var(--theme-bg-surface-raised))]/55 p-3 text-[12px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
            <strong>Stake policy:</strong> 7–180 ngày với multiplier 1×, 1.5×, 2× hoặc 3× theo
            kỳ hạn đủ điều kiện. Không có APY hoặc lợi nhuận cố định.
          </div>
        </ParchmentScrollBox>

        <ParchmentScrollBox className="space-y-3.5 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[var(--inkwash-9a7736,var(--theme-warning))]" />
            <h2 className="font-serif-literary text-[17px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              Mở khóa trả phí trực tiếp · phân bổ R2
            </h2>
          </div>
          <div className="space-y-2">
            {revenueAllocations.map((bucket) => (
              <div key={bucket.key} className="flex items-start justify-between gap-3 text-[12.5px]">
                <span className="text-[var(--inkwash-3a332b,var(--theme-text-primary))]">
                  {bucket.label} <strong>({bucket.share})</strong>
                </span>
                <strong className="shrink-0 font-mono-web3 text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                  {formatInkAtoms(bucket.atoms)} INK
                </strong>
              </div>
            ))}
          </div>
          <p className="border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-2 text-[11.5px] leading-relaxed text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            Tổng phân bổ bằng 100%. Referral 1% là một bucket trong split, không bị trừ lần hai từ
            platform fee. Kết quả này chỉ là số học local.
          </p>
        </ParchmentScrollBox>
      </div>
    </div>
  );
};
