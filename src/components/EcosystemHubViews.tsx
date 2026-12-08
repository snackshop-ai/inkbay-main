import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  FlaskConical,
  Globe2,
  Scale,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  CertRecord,
  CertTrack,
  TranslationJob,
  ViolationReport,
} from '../types';
import { EXAM_QUESTIONS, WORLD_LANGUAGES } from '../data/ecosystemData';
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

/* =========================================================
   1. MTranslatorView (Cổng Dịch giả, Marketplace, Case UI, Stats)
   ========================================================= */
export const TranslatorPortalView: React.FC<{
  jobs: TranslationJob[];
  onClaimJob: (jobId: string) => void;
  onSubmitJob: (jobId: string, translatedText: string, aiAssisted: boolean) => void;
  onBack: () => void;
}> = ({ jobs, onClaimJob, onSubmitJob, onBack }) => {
  const [tab, setTab] = useState<'marketplace' | 'workspace' | 'stats'>('marketplace');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [activeJob, setActiveJob] = useState<TranslationJob | null>(null);
  const [draftText, setDraftText] = useState('');
  const [aiAssisted, setAiAssisted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const openJobs = jobs.filter(
    (j) =>
      j.status === 'Mở nhận' &&
      (langFilter === 'all' || j.targetLang === langFilter)
  );
  const myJobs = jobs.filter((j) => j.status === 'Đang dịch' || j.status === 'Chờ duyệt' || j.status === 'Đã nghiệm thu');
  const completedCount = jobs.filter((j) => j.status === 'Đã nghiệm thu').length;
  const earnedInk = jobs
    .filter((j) => j.status === 'Đã nghiệm thu')
    .reduce((acc, j) => acc + j.bountyInk, 0);

  const showMsg = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3200);
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
      <ScreenHeader
        title="Cổng Dịch Giả InkBay (Translator Portal)"
        subtitle="Nhận gói dịch đa ngôn ngữ, làm việc trên bảng đối chiếu và nhận thưởng INK qua Escrow."
        onBack={onBack}
        backLabel="Quay lại Hồ sơ"
      />

      {feedback && (
        <ParchmentScrollBox className="p-3 text-[13.5px] font-medium text-[#2d5a3b]">
          {feedback}
        </ParchmentScrollBox>
      )}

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
            <ParchmentScrollBox className="p-4 text-[14px] text-[#4e463c]">
              Không có gói dịch mở nhận nào khớp ngôn ngữ đã chọn.
            </ParchmentScrollBox>
          ) : (
            openJobs.map((job) => (
              <ParchmentScrollBox key={job.id} className="space-y-2.5 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-serif-literary text-[16px] font-bold text-[#1e1b18]">
                      {job.storyTitle} · {job.chapterTitle}
                    </p>
                    <p className="text-[12.5px] text-[#4e463c]">
                      {job.sourceLang} → <strong>{job.targetLang}</strong> · {job.wordCount} từ
                    </p>
                  </div>
                  <span className="font-mono-web3 text-[14px] font-bold text-[#8e1711]">
                    +{job.bountyInk} INK
                  </span>
                </div>
                <p className="rounded border border-[#2a241e]/15 bg-[#fbf7ee]/70 p-2.5 font-serif-literary text-[13px] italic text-[#3a332b]">
                  &ldquo;{job.sourceExcerpt}&rdquo;
                </p>
                <div className="flex justify-end">
                  <VermilionSealButton
                    onClick={() => {
                      onClaimJob(job.id);
                      setTab('workspace');
                      showMsg(`Đã nhận gói dịch "${job.chapterTitle}" (${job.targetLang}).`);
                    }}
                  >
                    <Globe2 className="h-4 w-4" />
                    <span>Nhận dịch ngay</span>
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
                  <p className="font-serif-literary text-[16px] font-bold text-[#1e1b18]">
                    {job.storyTitle} · {job.chapterTitle}
                  </p>
                  <p className="text-[12.5px] text-[#4e463c]">
                    {job.sourceLang} → {job.targetLang} · Thưởng {job.bountyInk} INK
                  </p>
                </div>
                <SealStampBadge text={job.status} />
              </div>

              {job.status === 'Đang dịch' && (
                <div className="flex justify-end">
                  <VermilionSealButton
                    onClick={() => {
                      setActiveJob(job);
                      setDraftText(job.draftTranslation || '');
                      setAiAssisted(Boolean(job.aiAssisted));
                    }}
                  >
                    Mở bàn dịch đối chiếu
                  </VermilionSealButton>
                </div>
              )}
            </ParchmentScrollBox>
          ))}
        </div>
      )}

      {tab === 'stats' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <ParchmentScrollBox className="p-4">
              <p className="text-[12px] text-[#5e5446]">Tổng thưởng đã nhận</p>
              <p className="font-mono-web3 mt-1 text-[22px] font-bold text-[#2d5a3b]">
                {earnedInk} INK
              </p>
            </ParchmentScrollBox>
            <ParchmentScrollBox className="p-4">
              <p className="text-[12px] text-[#5e5446]">Chương đã nghiệm thu</p>
              <p className="font-mono-web3 mt-1 text-[22px] font-bold text-[#1e1b18]">
                {completedCount}
              </p>
            </ParchmentScrollBox>
            <ParchmentScrollBox className="p-4">
              <p className="text-[12px] text-[#5e5446]">Đang thực hiện</p>
              <p className="font-mono-web3 mt-1 text-[22px] font-bold text-[#8e1711]">
                {jobs.filter((j) => j.status === 'Đang dịch').length}
              </p>
            </ParchmentScrollBox>
          </div>
          <ParchmentScrollBox className="p-4 text-[13.5px] text-[#3a332b]">
            Hệ thống TranslatorStatsEngine tự động cộng thưởng INK vào Ví ngay khi Tác giả hoặc
            Reviewer phê duyệt bản dịch.
          </ParchmentScrollBox>
        </div>
      )}

      {/* TranslationCaseUI Modal */}
      {activeJob && (
        <ParchmentModalShell
          title={`Bàn dịch đối chiếu · ${activeJob.targetLang}`}
          subtitle={`${activeJob.storyTitle} · ${activeJob.chapterTitle}`}
          onClose={() => setActiveJob(null)}
          maxWidthClass="max-w-2xl"
        >
          <div className="space-y-4">
            <div className="rounded border border-[#2a241e]/25 bg-[#f7efe0] p-3.5">
              <p className="mb-1 text-[11px] font-semibold tracking-wide text-[#5e5446]">
                NGUYÊN TÁC ({activeJob.sourceLang})
              </p>
              <p className="font-serif-literary text-[14.5px] leading-relaxed text-[#1e1b18]">
                {activeJob.sourceExcerpt}
              </p>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1e1b18]">
                Bản dịch của bạn ({activeJob.targetLang})
              </label>
              <textarea
                rows={5}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Nhập bản dịch hoàn chỉnh tại đây..."
                className="font-serif-literary w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-3 py-2.5 text-[14.5px] leading-relaxed text-[#1e1b18]"
              />
            </div>

            <label className="flex items-start gap-2.5 rounded border border-[#2a241e]/20 bg-[#f6ebd5] p-3 text-[12.5px] text-[#3a332b] cursor-pointer">
              <input
                type="checkbox"
                checked={aiAssisted}
                onChange={(e) => setAiAssisted(e.target.checked)}
                className="mt-0.5 accent-[#a41d17]"
              />
              <span>
                Khai báo minh bạch: Bản dịch có sử dụng công cụ AI hỗ trợ dịch nháp và đã được tôi
                biên tập lại thủ công.
              </span>
            </label>

            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setActiveJob(null)}>Lưu nháp &amp; Đóng</SumiBrushButton>
              <VermilionSealButton
                onClick={() => {
                  if (!draftText.trim()) return;
                  onSubmitJob(activeJob.id, draftText.trim(), aiAssisted);
                  setActiveJob(null);
                  showMsg('Đã nộp bản dịch lên hàng chờ nghiệm thu Escrow!');
                }}
              >
                <Send className="h-4 w-4" />
                <span>Nộp duyệt nghiệm thu</span>
              </VermilionSealButton>
            </div>
          </div>
        </ParchmentModalShell>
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
  onCompleteExam: (track: CertTrack, score: number, passed: boolean, language?: string) => void;
  onBack: () => void;
}> = ({ certs, onCompleteExam, onBack }) => {
  const [activeTrack, setActiveTrack] = useState<CertTrack | null>(null);
  const [selectedLangPair, setSelectedLangPair] = useState('Tiếng Việt ↔ English');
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

  const handleGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrack) return;
    let correct = 0;
    trackQuestions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / Math.max(1, trackQuestions.length)) * 100);
    const passed = score >= 60;
    setExamResult({ score, passed });
    onCompleteExam(
      activeTrack,
      score,
      passed,
      activeTrack === 'language_exam' ? selectedLangPair : undefined
    );
  };

  /* Sub-Screen: Interactive Exam (MLanguageExamView / MTranslatorCertView / MReviewerCertView / MModeratorCertView) */
  if (activeTrack) {
    const certMeta = certs.find((c) => c.track === activeTrack);
    return (
      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-3 pb-28 sm:px-8">
        <ScreenHeader
          title={certMeta?.title || 'Kỳ Khảo Thí Chứng Chỉ'}
          subtitle="Đạt tối thiểu 60/100 điểm để được đóng ấn chứng nhận trên hồ sơ InkBay."
          onBack={() => {
            setActiveTrack(null);
            setExamResult(null);
            setAnswers({});
          }}
          backLabel="Quay lại Trung tâm Khảo thí"
        />

        {activeTrack === 'language_exam' && (
          <ParchmentScrollBox className="p-4">
            <label className="mb-2 block text-[13px] font-semibold text-[#1e1b18]">
              Chọn cặp ngôn ngữ khảo thí (WorldLanguages)
            </label>
            <select
              value={selectedLangPair}
              onChange={(e) => setSelectedLangPair(e.target.value)}
              className="ink-choice-field w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-3 py-2 text-[13.5px] text-[#1e1b18]"
            >
              {WORLD_LANGUAGES.filter((l) => l.code !== 'vi').map((l) => (
                <option key={l.code} value={`Tiếng Việt ↔ ${l.name}`}>
                  Tiếng Việt ↔ {l.name} ({l.native})
                </option>
              ))}
            </select>
          </ParchmentScrollBox>
        )}

        {examResult && (
          <ParchmentScrollBox className="space-y-2 p-4">
            <div className="flex items-center justify-between">
              <p className="font-serif-literary text-[18px] font-bold text-[#1e1b18]">
                Kết quả: {examResult.score}/100 điểm
              </p>
              <SealStampBadge text={examResult.passed ? 'ĐẠT ẤN CHỨNG CHỈ' : 'CHƯA ĐẠT'} size="md" />
            </div>
            <p className="text-[13.5px] text-[#3a332b]">
              {examResult.passed
                ? 'Đã ghi nhận kết quả chứng chỉ trong hồ sơ sandbox local.'
                : 'Bạn cần đạt ít nhất 60 điểm. Hãy xem lại giải thích bên dưới và thử lại.'}
            </p>
          </ParchmentScrollBox>
        )}

        <form onSubmit={handleGrade} className="space-y-4">
          {trackQuestions.map((q, idx) => (
            <ParchmentScrollBox key={q.id} className="space-y-2.5 p-4">
              <p className="font-serif-literary text-[15.5px] font-semibold text-[#1e1b18]">
                Câu {idx + 1}. {q.prompt}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => (
                  <label
                    key={optIdx}
                    className={`flex items-center gap-2.5 rounded border px-3 py-2 text-[13.5px] transition-colors cursor-pointer ${
                      answers[q.id] === optIdx
                        ? 'border-[#8e1711] bg-[#a41d17]/10 font-medium text-[#1e1b18]'
                        : 'border-[#2a241e]/20 bg-[#fbf7ee]/70 text-[#2c2620]'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === optIdx}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className="accent-[#a41d17]"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              {examResult && (
                <p className="border-t border-[#2a241e]/15 pt-2 text-[12.5px] text-[#2d5a3b]">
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
            <VermilionSealButton type="submit">
              <CheckCircle2 className="h-4 w-4" />
              <span>Nộp bài &amp; Chấm điểm</span>
            </VermilionSealButton>
          </div>
        </form>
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

      <ParchmentScrollBox className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-serif-literary text-[16px] font-bold text-[#1e1b18]">
              Chứng chỉ hiệu lực
            </p>
            <p className="text-[12px] text-[#5e5446]">
              {certs.filter((cert) => cert.certified).length} / {certs.length} đã cấp trong sandbox
            </p>
          </div>
          <SealStampBadge text={hasLanguageCertificate ? 'Ngôn ngữ đã xác nhận' : 'Bắt đầu từ ngôn ngữ'} />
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
                  ? 'border-[#8e1711] bg-[#a41d17] text-[#fff8ed]'
                  : 'border-[#8e8475]/50 bg-[#f7efde] text-[#42392f] hover:border-[#8e1711]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </ParchmentScrollBox>

      <div className="space-y-3">
        {visibleCerts.length === 0 && (
          <ParchmentScrollBox className="p-4 text-[13px] text-[#5e5446]">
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
                      ? 'border-[#9a7736] bg-[#eee3cb] text-[#72571e]'
                      : unlocked
                        ? 'border-[#8e1711]/40 bg-[#a41d17]/5 text-[#8e1711]'
                        : 'border-[#8e8475]/40 bg-[#e6dfd1] text-[#756d60]'
                  }`}
                >
                  <Award className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-serif-literary text-[15.5px] font-bold text-[#1e1b18]">
                      {cert.title}
                    </h2>
                    <SealStampBadge text={status} />
                  </div>
                  <p className="mt-1 text-[12px] text-[#5e5446]">
                    {cert.certified
                      ? `Điểm ${cert.score ?? 0}/100 · ${cert.certCode ?? 'Chứng chỉ sandbox'}`
                      : cert.track === 'language_exam'
                        ? 'Chứng chỉ nền tảng · hoàn thành để mở các kỳ thi vai trò'
                        : 'Hoàn thành chứng chỉ ngôn ngữ trước khi đăng ký'}
                  </p>
                  {cert.language && (
                    <p className="mt-1 text-[11.5px] text-[#7c5c22]">Phạm vi: {cert.language}</p>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                <SumiBrushButton onClick={() => setInspectCert(cert)}>Chi tiết</SumiBrushButton>
                <VermilionSealButton
                  disabled={!unlocked}
                  onClick={() => setInspectCert(cert)}
                  className={!unlocked ? 'opacity-50' : ''}
                >
                  {cert.certified ? 'Thi nâng điểm' : unlocked ? 'Thi ngay' : 'Đang khóa'}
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
              text={inspectCert.certified ? 'Đã cấp' : inspectCert.track === 'language_exam' || hasLanguageCertificate ? 'Có thể thi' : 'Đang khóa'}
              size="md"
            />
          }
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-3 p-4">
              <p className="text-[13px] leading-relaxed text-[#3a332b]">
                {inspectCert.track === 'language_exam'
                  ? 'Đánh giá năng lực ngôn ngữ và là chứng chỉ nền tảng để mở các kỳ thi vai trò.'
                  : inspectCert.track === 'moderator'
                    ? 'Đánh giá kiến thức xử lý báo cáo, bằng chứng và quy tắc cộng đồng.'
                    : inspectCert.track === 'reviewer'
                      ? 'Đánh giá năng lực thẩm định chất lượng và độ trung thực của bản dịch.'
                      : 'Đánh giá quy trình dịch, biên tập và nghiệm thu nội dung.'}
              </p>
              {inspectCert.certified ? (
                <div className="space-y-1 border-t border-[#2a241e]/15 pt-3 text-[12.5px] text-[#4e463c]">
                  <p>Điểm khảo thí: <strong>{inspectCert.score}/100</strong></p>
                  <p>Ngày cấp: {inspectCert.issuedAt || 'Chưa ghi nhận'}</p>
                  <p className="font-mono-web3 text-[11px]">Mã sandbox: {inspectCert.certCode || 'Chưa cấp'}</p>
                </div>
              ) : !hasLanguageCertificate && inspectCert.track !== 'language_exam' ? (
                <p className="rounded border border-[#9a7736]/40 bg-[#eee3cb]/60 p-3 text-[12.5px] text-[#5e4d2d]">
                  Hoàn thành chứng chỉ ngôn ngữ trước để mở kỳ thi này.
                </p>
              ) : (
                <p className="text-[12px] text-[#5e5446]">
                  Bài thi sandbox · đạt tối thiểu 60/100 điểm.
                </p>
              )}
            </ParchmentScrollBox>
            {inspectCert.certified && (
              <p className="text-center text-[11.5px] text-[#5e5446]">
                Kết quả chỉ được lưu trong sandbox local, không phải chứng chỉ chính thức.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setInspectCert(null)}>Đóng</SumiBrushButton>
              {(inspectCert.certified ||
                inspectCert.track === 'language_exam' ||
                hasLanguageCertificate) && (
                  <VermilionSealButton
                    onClick={() => {
                      setAnswers({});
                      setExamResult(null);
                      setActiveTrack(inspectCert.track);
                      setInspectCert(null);
                    }}
                  >
                    {inspectCert.certified ? 'Thi nâng điểm' : 'Bắt đầu thi'}
                  </VermilionSealButton>
                )}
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

      <div className="flex rounded-xl border-2 border-[#2a241e] bg-[#c39a5f] p-1 shadow-[0_3px_0_rgba(39,30,20,0.2)]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            aria-pressed={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`min-h-[36px] flex-1 rounded-lg px-2 text-[12px] font-semibold transition-colors sm:text-[13px] ${
              activeTab === tab.key
                ? 'bg-[#a41d17] text-[#fff8ed] shadow-sm'
                : 'text-[#2a241e] hover:bg-[#f4e7d4]/45'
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
              <h2 className="font-serif-literary text-[19px] font-medium text-[#1c1916]">
                Bản dịch ứng tuyển
              </h2>
              <span className="mt-1 inline-flex rounded bg-[#f0cbb4] px-2 py-1 text-[12px] font-semibold text-[#9b2420]">
                0 bản
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRefreshMessage('Danh sách local đã được làm mới.')}
              className="rounded px-3 py-2 text-[13px] font-medium text-[#3d352c] hover:bg-[#e6d9c2]/70"
            >
              Làm mới
            </button>
          </div>
          <ParchmentScrollBox className="p-3.5">
            <p className="font-serif-literary text-[13px] font-medium text-[#1e1b18]">
              Chưa có bản dịch nào được gửi lên
            </p>
            <p className="mt-1 text-[13px] text-[#756b5e]">
              Bản dịch thử của dịch giả ứng tuyển sẽ xuất hiện ở đây ngay khi được gửi.
            </p>
          </ParchmentScrollBox>
          {refreshMessage && <p className="text-right text-[11px] text-[#5e5446]">{refreshMessage}</p>}
        </section>
      )}

      {activeTab === 'cases' && (
        <section className="space-y-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[#1c1916]">Ca của tôi</h2>
          <ParchmentScrollBox className="p-3.5">
            <p className="font-serif-literary text-[13px] font-medium text-[#1e1b18]">
              Chưa có ca đánh giá được giao
            </p>
            <p className="mt-1 text-[13px] text-[#756b5e]">
              Ca được phân công sẽ xuất hiện tại đây trong bản kết nối đầy đủ.
            </p>
          </ParchmentScrollBox>
        </section>
      )}

      {activeTab === 'rank' && (
        <section className="space-y-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[#1c1916]">Cấp bậc Reviewer</h2>
          <ParchmentScrollBox className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-serif-literary text-[15px] font-semibold text-[#1e1b18]">
                {reviewerCert?.certified ? reviewerCert.rankName || 'Reviewer đã chứng nhận' : 'Chưa có chứng chỉ Reviewer'}
              </p>
              <p className="mt-1 text-[12px] text-[#756b5e]">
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
          <h2 className="font-serif-literary text-[19px] font-medium text-[#1c1916]">Thống kê</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Ca đã nhận', '0'],
              ['Ca đã hoàn tất', '0'],
              ['Điểm đánh giá', '—'],
              ['Thời gian phản hồi', '—'],
            ].map(([label, value]) => (
              <ParchmentScrollBox key={label} className="p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wide text-[#756b5e]">{label}</p>
                <p className="mt-1 font-mono-web3 text-[21px] font-semibold text-[#1e1b18]">{value}</p>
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
          <ParchmentScrollBox className="space-y-2 p-4 text-[13px] leading-relaxed text-[#3a332b]">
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
  isModCertified: boolean;
  onCreateReport: (
    storyTitle: string,
    targetType: ViolationReport['targetType'],
    category: ViolationReport['category'],
    reason: string
  ) => void;
  onVoteReport: (reportId: string, approvePenalty: boolean) => void;
  onBack: () => void;
}> = ({ reports, isModCertified, onCreateReport, onVoteReport, onBack }) => {
  const [showNewModal, setShowNewModal] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | ReportCenterCategory>('all');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [processReportId, setProcessReportId] = useState<string | null>(null);
  const [votedReportIds, setVotedReportIds] = useState<string[]>([]);
  const [storyTitle, setStoryTitle] = useState('');
  const [targetType, setTargetType] = useState<ViolationReport['targetType']>('Truyện');
  const [category, setCategory] = useState<ReportCenterCategory>('Lý do khác');
  const [reason, setReason] = useState('');
  const pendingCount = reports.filter((report) => report.status === 'Chờ thẩm định').length;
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-serif-literary text-[19px] font-medium text-[#1c1916]">
            Hồ sơ theo lưu trình
          </h2>
          <span className="rounded bg-[#f0cbb4] px-2 py-1 text-[12px] font-semibold text-[#9b2420]">
            {pendingCount} vụ
          </span>
        </div>
        <VermilionSealButton
          onClick={() => setShowNewModal(true)}
          className="!min-h-[36px] !px-3 !py-1.5 !text-[12px]"
        >
          Gửi tố cáo
        </VermilionSealButton>
      </div>

      <div className="space-y-4">
        {filteredReports.map((rep) => {
          const reporterCount = rep.reporterCount ?? 1;
          const voteCount = rep.votesForPenalty + rep.votesAgainst;
          const consensus = voteCount
            ? Math.round((Math.max(rep.votesForPenalty, rep.votesAgainst) / voteCount) * 100)
            : 0;
          const collectionComplete = reporterCount >= 5;
          const voteComplete = voteCount >= 10 && consensus >= 90;
          const authorStage = voteComplete && rep.status === 'Chờ thẩm định';
          const steps = [
            {
              title: 'Gom 30 ngày',
              detail: `Ngưỡng 5 người báo cáo · ${reporterCount}/5`,
              complete: collectionComplete,
              current: !collectionComplete,
            },
            {
              title: 'Phiếu C1 · 48h',
              detail: `${voteCount}/10 phiếu · vi phạm ${voteCount ? Math.round((rep.votesForPenalty / voteCount) * 100) : 0}% / không vi phạm ${voteCount ? Math.round((rep.votesAgainst / voteCount) * 100) : 0}%`,
              complete: voteComplete,
              current: collectionComplete && !voteComplete,
            },
            {
              title: 'Tác giả',
              detail: 'Nếu có kết luận: 72h để khiếu nại · cọc 100 INK',
              complete: rep.status !== 'Chờ thẩm định',
              current: authorStage,
            },
            {
              title: 'Xét lại',
              detail: 'C1 dự phòng hoặc C2 & C3 · tối đa 1 lần gia hạn',
              complete: false,
              current: false,
            },
            {
              title: 'Chốt',
              detail: 'Phân bổ theo thiết kế: 20% người báo cáo · 80% kiểm duyệt viên',
              complete: false,
              current: false,
            },
          ];

          return (
            <article
              key={rep.id}
              className="overflow-hidden rounded-[18px] border-[3px] border-[#2a241e] bg-gradient-to-br from-[#dfc18e] via-[#d5b078] to-[#bd8d50] shadow-[0_5px_15px_rgba(54,39,19,0.2)]"
            >
              <header className="flex items-center gap-2.5 border-b border-[#2a241e]/15 bg-[#fff7e8]/20 px-3 py-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#2a241e]/50 bg-[#eee3cb] font-serif-literary text-[14px] font-bold text-[#8e1711]">
                  {rep.reporter.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif-literary text-[14px] font-bold text-[#1e1b18]">
                    @{rep.reporter}
                  </p>
                  <p className="truncate text-[12px] text-[#6b6256]">
                    {rep.targetType} · Người gửi tố cáo
                  </p>
                </div>
                <SealStampBadge text={rep.status} />
              </header>

              <div className="space-y-3 px-3 py-3">
                <div className="rounded bg-[#fbf2df] px-2.5 py-1.5 text-[12px] font-semibold text-[#8a5817]">
                  {rep.status === 'Chờ thẩm định'
                    ? collectionComplete
                      ? 'Đủ ngưỡng gom · đang xét C1'
                      : 'Đang gom báo cáo'
                    : `Hồ sơ ${rep.status.toLocaleLowerCase()} · bản mô phỏng`}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded bg-[#fbf2df] px-2 py-1 text-[11px] font-medium text-[#3d352c]">
                    {getReportCenterCategory(rep.category)}
                  </span>
                  <span className="rounded bg-[#fbf2df]/75 px-2 py-1 text-[11px] text-[#5e5446]">
                    {rep.targetType === 'Truyện' ? 'Cả bộ truyện' : 'Mục liên quan'}
                  </span>
                  <span className="rounded bg-[#fbf2df] px-2 py-1 text-[11px] text-[#8a5817]">
                    Cọc báo cáo 20 INK
                  </span>
                  <span className="rounded bg-[#e1efe4] px-2 py-1 text-[11px] font-medium text-[#236845]">
                    {votedReportIds.includes(rep.id)
                      ? 'Đã bỏ phiếu · không sửa'
                      : voteCount
                        ? 'Đã có phiếu'
                        : 'Chưa có phiếu'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    {
                      title: 'NGƯỜI TỐ CÁO',
                      value: `${reporterCount}/5`,
                      note: 'Ngưỡng mở phiên',
                    },
                    {
                      title: 'PHIẾU C1',
                      value: `${voteCount}/10`,
                      note: '48h · gia hạn tối đa 1 lần',
                    },
                    {
                      title: 'ĐỒNG THUẬN',
                      value: `${consensus}%`,
                      note: 'Ngưỡng ≥ 90% một phía',
                    },
                  ].map((stat) => (
                    <div
                      key={stat.title}
                      className="rounded-[15px] border-2 border-[#2a241e] bg-[#c79a5e]/45 px-2.5 py-2"
                    >
                      <p className="text-[9.5px] font-semibold tracking-[0.06em] text-[#675844]">
                        {stat.title}
                      </p>
                      <p className="font-mono-web3 mt-0.5 text-[16px] font-semibold text-[#1e1b18]">
                        {stat.value}
                      </p>
                      <p className="text-[10px] text-[#6b6256]">{stat.note}</p>
                    </div>
                  ))}
                </div>

                <ol className="space-y-1.5 border-l-2 border-[#85683e]/35 pl-3">
                  {steps.map((step) => (
                    <li key={step.title} className="relative flex items-start justify-between gap-2">
                      <span
                        className={`absolute -left-[18px] mt-1.5 h-2.5 w-2.5 rounded-full border border-[#795f38] ${
                          step.complete
                            ? 'bg-[#2e8060]'
                            : step.current
                              ? 'bg-[#9a7736]'
                              : 'bg-[#eee3cb]'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#1e1b18]">{step.title}</p>
                        <p className="text-[11.5px] text-[#756b5e]">{step.detail}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded px-2 py-1 text-[10px] font-semibold ${
                          step.complete
                            ? 'bg-[#e1efe4] text-[#236845]'
                            : step.current
                              ? 'bg-[#eed9a9] text-[#654c1e]'
                              : 'bg-[#eee3cb]/75 text-[#756b5e]'
                        }`}
                      >
                        {step.complete ? 'Xong' : step.current ? 'Đang ở đây' : 'Tiếp theo'}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="border-t border-[#2a241e]/15 pt-2">
                  <p className="font-serif-literary text-[12.5px] font-semibold text-[#1e1b18]">
                    {rep.storyTitle}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12px] text-[#6b6256]">{rep.reason}</p>
                  <p className="mt-1 text-[11px] text-[#756b5e]">
                    {rep.createdAt} · Mức xử lý dự kiến {rep.penaltyInk} INK
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <VermilionSealButton
                    onClick={() => setProcessReportId(rep.id)}
                    className="!min-h-[36px] flex-1 !py-1.5 !text-[12px]"
                  >
                    Xem lưu trình xử lý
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
          <ParchmentScrollBox className="p-4 text-[13px] text-[#5e5446]">
            Không có hồ sơ trong nhóm này.
          </ParchmentScrollBox>
        )}
      </div>

      {showHelp && (
        <ParchmentModalShell
          title="Cách hoạt động"
          subtitle="Quy trình tố cáo theo thiết kế InkBay"
          onClose={() => setShowHelp(false)}
          maxWidthClass="max-w-lg"
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-2 p-4 text-[12.5px] leading-relaxed text-[#3a332b]">
              <p>Gom báo cáo trong 30 ngày, cần tối thiểu 5 người báo cáo; cọc báo cáo theo thiết kế là 20 INK.</p>
              <p>
                Phiên C1 kéo dài 48 giờ, cần ít nhất 10 phiếu và đồng thuận 90% một phía; có thể gia
                hạn tối đa một lần.
              </p>
              <p>
                Tác giả có 72 giờ để khiếu nại với cọc 100 INK. Quỹ phạt được chia theo thiết kế
                20% cho người báo cáo và 80% cho kiểm duyệt viên.
              </p>
            </ParchmentScrollBox>
            <p className="text-[11.5px] leading-relaxed text-[#75110c]">
              Đây là màn mô phỏng local: hiện không thu cọc, xác minh phiếu hay thực hiện settlement
              trên backend.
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
            <ParchmentScrollBox className="space-y-2 p-4 text-[12.5px] leading-relaxed text-[#3a332b]">
              <p><strong>1. Gom báo cáo:</strong> 30 ngày, ngưỡng 5 người báo cáo.</p>
              <p><strong>2. Hội đồng C1:</strong> 48 giờ, tối thiểu 10 phiếu, đồng thuận 90%; tối đa 1 lần gia hạn.</p>
              <p><strong>3. Tác giả:</strong> 72 giờ để khiếu nại; cọc khiếu nại theo thiết kế là 100 INK.</p>
              <p><strong>4. Xét lại và chốt:</strong> quỹ phạt chia 20% người báo cáo / 80% kiểm duyệt viên.</p>
            </ParchmentScrollBox>
            <p className="text-[11.5px] text-[#75110c]">
              Tiến trình này chỉ minh họa cơ chế, chưa được kết nối backend có thẩm quyền.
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
          headerRight={<SealStampBadge text={selectedReport.status} />}
        >
          <div className="space-y-3">
            <ParchmentScrollBox className="space-y-2 p-4 text-[13px] text-[#3a332b]">
              <p>Người gửi: <strong>@{selectedReport.reporter}</strong></p>
              <p>Đối tượng: {selectedReport.targetType} · {getReportCenterCategory(selectedReport.category)}</p>
              <p className="leading-relaxed">{selectedReport.reason}</p>
              <p className="border-t border-[#2a241e]/15 pt-2 text-[12px]">
                Phiếu vi phạm {selectedReport.votesForPenalty} · Phiếu không vi phạm {selectedReport.votesAgainst} ·
                Mức xử lý dự kiến {selectedReport.penaltyInk} INK
              </p>
            </ParchmentScrollBox>
            {selectedReport.status === 'Chờ thẩm định' && (
              <div className="space-y-2">
                {!isModCertified ? (
                  <p className="flex items-start gap-2 rounded border border-[#a41d17]/25 bg-[#a41d17]/5 p-3 text-[12px] text-[#75110c]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    Cần chứng chỉ Kiểm duyệt viên để bỏ phiếu.
                  </p>
                ) : votedReportIds.includes(selectedReport.id) ? (
                  <p className="text-[12px] text-[#236845]">Đã bỏ phiếu trong phiên này; không thể sửa phiếu.</p>
                ) : (
                  <div className="flex flex-wrap justify-end gap-2">
                    <SumiBrushButton
                      onClick={() => {
                        onVoteReport(selectedReport.id, false);
                        setVotedReportIds((current) => [...current, selectedReport.id]);
                      }}
                    >
                      Không vi phạm
                    </SumiBrushButton>
                    <VermilionSealButton
                      onClick={() => {
                        onVoteReport(selectedReport.id, true);
                        setVotedReportIds((current) => [...current, selectedReport.id]);
                      }}
                    >
                      Xác nhận vi phạm
                    </VermilionSealButton>
                  </div>
                )}
              </div>
            )}
          </div>
        </ParchmentModalShell>
      )}

      {showNewModal && (
        <ParchmentModalShell
          title="Gửi tố cáo"
          subtitle="Tạo hồ sơ trong bản mô phỏng local"
          onClose={() => setShowNewModal(false)}
          maxWidthClass="max-w-md"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!storyTitle.trim() || !reason.trim()) return;
              onCreateReport(storyTitle.trim(), targetType, category, reason.trim());
              setStoryTitle('');
              setReason('');
              setShowNewModal(false);
            }}
            className="space-y-3.5"
          >
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1e1b18]">
                Tên truyện / đối tượng
              </label>
              <input
                type="text"
                value={storyTitle}
                onChange={(e) => setStoryTitle(e.target.value)}
                placeholder="Ví dụ: Cửu Thiên Mặc Đạo - Chương 2"
                className="w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-3 py-2 text-[13.5px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[#1e1b18]">Loại</label>
                <select
                  value={targetType}
                  onChange={(e) => setTargetType(e.target.value as ViolationReport['targetType'])}
                  className="ink-choice-field w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-2.5 py-2 text-[13px]"
                >
                  <option value="Truyện">Truyện</option>
                  <option value="Bản dịch">Bản dịch</option>
                  <option value="Bình luận">Bình luận</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[#1e1b18]">Lỗi</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReportCenterCategory)}
                  className="ink-choice-field w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-2.5 py-2 text-[13px]"
                >
                  {REPORT_CENTER_CATEGORIES.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1e1b18]">
                Mô tả chi tiết &amp; bằng chứng
              </label>
              <textarea
                rows={4}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ghi rõ chương, đoạn văn hoặc liên kết đối chiếu..."
                className="w-full rounded border border-[#2a241e] bg-[#fbf7ee] px-3 py-2 text-[13.5px]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <SumiBrushButton onClick={() => setShowNewModal(false)}>Hủy</SumiBrushButton>
              <VermilionSealButton type="submit">Gửi hồ sơ báo cáo</VermilionSealButton>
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

export const SimulationLabView: React.FC<{
  onBack: () => void;
  currentUsername: string | null;
  onSelectAccount: (name: string) => void;
  onOpenReports: () => void;
  onOpenAssessment: () => void;
}> = ({ onBack, currentUsername, onSelectAccount, onOpenReports, onOpenAssessment }) => {
  const [roleFilter, setRoleFilter] = useState<'Tất cả' | SandboxRole>('Tất cả');
  const [accountSearch, setAccountSearch] = useState('');
  const [selectedUsername, setSelectedUsername] = useState(currentUsername);
  const [stakeAmount, setStakeAmount] = useState(500);
  const [days, setDays] = useState(90);
  const [monthlyReaders, setMonthlyReaders] = useState(1200);
  const [chapterPrice, setChapterPrice] = useState(15);

  const baseApy = 14 + Math.min(10, Math.round(monthlyReaders / 400));
  const stakerReward = (stakeAmount * (baseApy / 100) * days) / 365;
  const grossChapterRevenue = monthlyReaders * 0.18 * chapterPrice;
  const authorShare = grossChapterRevenue * 0.7;
  const translatorShare = grossChapterRevenue * 0.15;
  const stakerPoolShare = grossChapterRevenue * 0.1;
  const burnReserve = grossChapterRevenue * 0.05;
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
        title="Phòng Mô Phỏng Kinh Tế (Simulation Lab)"
        subtitle="Mô hình thử nghiệm độc lập; không phát sinh INK, stake hay thanh toán thật."
        onBack={onBack}
        backLabel="Quay lại Hồ sơ"
      />

      <ParchmentScrollBox className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-literary text-[17px] font-bold text-[#1e1b18]">
              Chọn tài khoản Sandbox
            </h2>
            <p className="text-[12.5px] text-[#5e5446]">
              61 danh tính mô phỏng · tài khoản đang dùng:{' '}
              <strong>{selectedUsername || 'Chưa chọn'}</strong>
            </p>
          </div>
          <SealStampBadge text={`${SANDBOX_ACCOUNTS.length} tài khoản`} />
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d6253]" />
          <input
            type="text"
            value={accountSearch}
            onChange={(event) => setAccountSearch(event.target.value)}
            placeholder="Tìm tài khoản sandbox..."
            aria-label="Tìm tài khoản sandbox"
            className="w-full rounded-full border border-[#cbb793] bg-[#fbf7ee] py-2 pl-9 pr-3 text-[13.5px] outline-none focus:ring-2 focus:ring-[#a41d17]/40"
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

        <div className="max-h-64 overflow-y-auto rounded border border-[#2a241e]/10 bg-[#f8f1df]/45 p-2">
          {filteredAccounts.length === 0 ? (
            <p className="p-3 text-[13px] text-[#5e5446]">Không tìm thấy tài khoản phù hợp.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {filteredAccounts.map((account) => {
                const isSelected = selectedUsername === account.name;
                return (
                  <button
                    key={account.name}
                    type="button"
                    onClick={() => {
                      setSelectedUsername(account.name);
                      onSelectAccount(account.name);
                    }}
                    className={`flex items-center justify-between rounded border px-3 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#8e1711] bg-[#a41d17]/10'
                        : 'border-[#2a241e]/15 bg-[#fbf7ee] hover:border-[#9a7736]'
                    }`}
                  >
                    <span>
                      <span className="block font-serif-literary text-[14px] font-semibold text-[#1e1b18]">
                        @{account.name}
                      </span>
                      <span className="text-[11.5px] text-[#5e5446]">{account.role}</span>
                    </span>
                    {isSelected && <SealStampBadge text="Đang dùng" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {selectedAccount && (selectedAccount.role === 'Kiểm duyệt' || selectedAccount.role === 'Reviewer') && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#9a7736]/35 bg-[#eee3cb]/65 p-3">
            <div>
              <p className="font-serif-literary text-[14px] font-bold text-[#1e1b18]">
                Công cụ theo vai trò: {selectedAccount.role}
              </p>
              <p className="text-[11.5px] text-[#5e5446]">
                Lối tắt mô phỏng; quyền hạn thực tế vẫn cần chứng chỉ hợp lệ.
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
            <FlaskConical className="h-5 w-5 text-[#8e1711]" />
            <h2 className="font-serif-literary text-[17px] font-bold text-[#1e1b18]">
              Tham số đầu vào
            </h2>
          </div>

          <div>
            <div className="flex justify-between text-[13px]">
              <span>Lượng INK Stake</span>
              <strong className="font-mono-web3 text-[#8e1711]">{stakeAmount} INK</strong>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(Number(e.target.value))}
              className="mt-1 w-full accent-[#a41d17]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[13px]">
              <span>Thời gian khóa Stake</span>
              <strong className="font-mono-web3">{days} ngày</strong>
            </div>
            <input
              type="range"
              min="30"
              max="365"
              step="15"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="mt-1 w-full accent-[#a41d17]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[13px]">
              <span>Độc giả trả phí / tháng</span>
              <strong className="font-mono-web3">{monthlyReaders.toLocaleString('en-US')}</strong>
            </div>
            <input
              type="range"
              min="100"
              max="5000"
              step="100"
              value={monthlyReaders}
              onChange={(e) => setMonthlyReaders(Number(e.target.value))}
              className="mt-1 w-full accent-[#a41d17]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[13px]">
              <span>Giá mở khóa trung bình</span>
              <strong className="font-mono-web3">{chapterPrice} INK</strong>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={chapterPrice}
              onChange={(e) => setChapterPrice(Number(e.target.value))}
              className="mt-1 w-full accent-[#a41d17]"
            />
          </div>
        </ParchmentScrollBox>

        <ParchmentScrollBox className="space-y-3.5 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[#9a7736]" />
            <h2 className="font-serif-literary text-[17px] font-bold text-[#1e1b18]">
              Kết quả dự phóng (30 ngày &amp; Kỳ Stake)
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 border-b border-[#2a241e]/15 pb-3">
            <div>
              <p className="text-[12px] text-[#5e5446]">Hệ số mô phỏng</p>
              <p className="font-mono-web3 text-[22px] font-bold text-[#9a7736]">{baseApy}%</p>
            </div>
            <div>
              <p className="text-[12px] text-[#5e5446]">Kết quả mô hình (không trả)</p>
              <p className="font-mono-web3 text-[22px] font-bold text-[#2d5a3b]">
                +{stakerReward.toFixed(1)} INK
              </p>
            </div>
          </div>

          <div className="space-y-2 text-[13.5px]">
            <div className="flex justify-between">
              <span>Phần Tác giả (70%)</span>
              <strong className="font-mono-web3 text-[#1e1b18]">
                {authorShare.toFixed(0)} INK/tháng
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Phần Dịch giả (15%)</span>
              <strong className="font-mono-web3 text-[#1e1b18]">
                {translatorShare.toFixed(0)} INK/tháng
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Bể thưởng Staker (10%)</span>
              <strong className="font-mono-web3 text-[#8e1711]">
                {stakerPoolShare.toFixed(0)} INK/tháng
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Giảm phát / Đốt token (5%)</span>
              <strong className="font-mono-web3 text-[#5e5446]">
                {burnReserve.toFixed(0)} INK/tháng
              </strong>
            </div>
          </div>

          <p className="inline-flex items-center gap-1.5 pt-2 text-[12px] text-[#4e463c]">
            <Sparkles className="h-3.5 w-3.5 text-[#8e1711]" />
            <span>Mô phỏng theo công thức EnSimulationLab của InkBay.</span>
          </p>
        </ParchmentScrollBox>
      </div>
    </div>
  );
};
