import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Clock,
  Coins,
  Copy,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import {
  CertRecord,
  Story,
  TransactionRecord,
  TranslationJob,
  ContentLanguageCode,
  ViolationReport,
} from '../types';
import { STAKING_BACKEND_CONNECTED } from '../demoGates';
import { useI18n } from '../i18n';
import {
  fromTestnetDepositStatus,
  type WalletOperationState,
} from '../walletOperationState';
import {
  DarkInkCard,
  GoldenBrushButton,
  InkBrushButton,
  ParchmentModalShell,
  ParchmentScrollBox,
  SealStampBadge,
  SoftCreamCard,
  SumiBrushButton,
  VermilionSealButton,
} from './ParchmentUI';
import { R38FeatureGate } from './R38FeatureGate';
import { WalletOperationStatusCard } from './WalletOperationStatusCard';

interface WalletViewsProps {
  username: string | null;
  inkBalance: number;
  piBalance: number;
  testInkBalance: number;
  testInkBalanceStatus: 'not_loaded' | 'loading' | 'ready' | 'error';
  depositStatus:
    | 'idle'
    | 'starting'
    | 'awaiting_payment'
    | 'pending'
    | 'cancelled'
    | 'error'
    | 'completed';
  depositMessage: string | null;
  depositBusy: boolean;
  pendingPiPaymentId: string | null;
  vaultLockedInk: number;
  waitlistUnlockInk: number;
  waitlistDaysRemaining: number;
  stories: Story[];
  certs: CertRecord[];
  translationJobs: TranslationJob[];
  reports: ViolationReport[];
  nativeLanguage: ContentLanguageCode | null;
  userStakes: Record<string, number>;
  transactions: TransactionRecord[];
  onConnectPi: () => void;
  onDepositTestInk: () => void;
  onClaimFaucet: () => void;
  onUnstake: (storyId: string, amount: number) => void;
  onLockVault: (inkAmount: number) => boolean;
  onRequestVaultUnlock: () => void;
  onGoToStudio: () => void;
  onGoToTranslatorCenter: () => void;
  onGoToReports: () => void;
  onGoToAssessment: () => void;
}

type SourceFilterKey =
  | 'all'
  | 'unlock_invite'
  | 'tip_pi'
  | 'deposit_review_report'
  | 'stake_terms';

type StatusFilterKey =
  | 'all'
  | 'available'
  | 'locked_by_policy'
  | 'pending_review'
  | 'refunded'
  | 'revoked'
  | 'completed'
  | 'staking';

const SOURCE_FILTERS = [
  { key: 'all', messageKey: 'wallet.allSources' },
  { key: 'unlock_invite', messageKey: 'wallet.unlockInvite' },
  { key: 'tip_pi', messageKey: 'wallet.tipsPi' },
  { key: 'deposit_review_report', messageKey: 'wallet.depositsReviewsReports' },
  { key: 'stake_terms', messageKey: 'wallet.stakePolicy' },
] as const;

const STATUS_FILTERS = [
  { key: 'all', messageKey: 'wallet.allStatuses' },
  { key: 'available', messageKey: 'wallet.statusAvailable' },
  { key: 'locked_by_policy', messageKey: 'wallet.statusLocked' },
  { key: 'pending_review', messageKey: 'wallet.statusPending' },
  { key: 'refunded', messageKey: 'wallet.statusRefunded' },
  { key: 'revoked', messageKey: 'wallet.statusRevoked' },
  { key: 'completed', messageKey: 'wallet.statusCompleted' },
  { key: 'staking', messageKey: 'wallet.statusStaking' },
] as const;

const resolveSourceCategory = (tx: TransactionRecord): Exclude<SourceFilterKey, 'all'> => {
  if (tx.sourceCategory) return tx.sourceCategory;
  if (tx.type === 'unlock' || tx.type === 'reward') return 'unlock_invite';
  if (tx.type === 'tip' || tx.type === 'pi_deposit' || tx.type === 'pi_withdraw' || tx.type === 'faucet') {
    return 'tip_pi';
  }
  if (tx.type === 'publish' || tx.type === 'translation') return 'deposit_review_report';
  return 'stake_terms';
};

const resolveLedgerStatus = (tx: TransactionRecord): Exclude<StatusFilterKey, 'all'> => {
  if (tx.ledgerStatus) return tx.ledgerStatus;
  if (tx.type === 'stake') return 'staking';
  if (tx.status === 'Escrow') return 'locked_by_policy';
  if (tx.status === 'Đang chờ 30 ngày') return 'pending_review';
  if (tx.type === 'faucet' || tx.type === 'pi_deposit' || tx.type === 'unstake') return 'available';
  return 'completed';
};

const InkDiamondIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12 2L22 12L12 22L2 12L12 2Z"
      stroke="var(--inkwash-cbb692,var(--theme-text-primary))"
      strokeWidth="1.6"
      fill="var(--inkwash-cbb692,var(--theme-text-primary))"
      fillOpacity="0.22"
    />
    <path d="M12 6L18 12L12 18L6 12L12 6Z" fill="var(--inkwash-cbb692,var(--theme-text-primary))" />
  </svg>
);

export const WalletViews: React.FC<WalletViewsProps> = ({
  username,
  inkBalance,
  piBalance,
  testInkBalance,
  testInkBalanceStatus,
  depositStatus,
  depositMessage,
  depositBusy,
  pendingPiPaymentId,
  vaultLockedInk,
  waitlistUnlockInk,
  waitlistDaysRemaining,
  stories,
  certs,
  translationJobs,
  reports,
  nativeLanguage,
  userStakes,
  transactions,
  onConnectPi,
  onDepositTestInk,
  onClaimFaucet,
  onUnstake,
  onLockVault,
  onRequestVaultUnlock,
  onGoToStudio,
  onGoToTranslatorCenter,
  onGoToReports,
  onGoToAssessment,
}) => {
  const { t, formatNumber } = useI18n();
  const operationState: WalletOperationState | null = fromTestnetDepositStatus(
    depositStatus,
    Boolean(pendingPiPaymentId)
  );
  const [hideBalance, setHideBalance] = useState(false);
  const [sourceFilter, setSourceFilter] = useState<SourceFilterKey>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilterKey>('all');

  // Modals / Sheets
  const [showLockedDetailModal, setShowLockedDetailModal] = useState(false);
  const [roleDetailKey, setRoleDetailKey] = useState<
    null | 'author' | 'translator' | 'moderator' | 'reviewer' | 'ambassador'
  >(null);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const [showVaultSheet, setShowVaultSheet] = useState(false);
  const [vaultLockInput, setVaultLockInput] = useState('50');
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const showMsg = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3500);
  };

  // Author & Ecosystem Computed Metrics
  const myStories = stories.filter(
    (s) => s.id.startsWith('custom-') || (username && s.author === username)
  );
  const escrow180Ink = myStories.filter((s) => !s.isDraft).length * 1000;
  const totalStakedInk = Object.values(userStakes).reduce((acc, v) => acc + v, 0);
  const totalLockedInk = escrow180Ink + totalStakedInk + vaultLockedInk + waitlistUnlockInk;
  const totalAssetsInk = inkBalance + totalLockedInk;

  const lockedItems: { label: string; amount: number; tag: string }[] = [
    ...(escrow180Ink > 0
      ? [
          {
            label: t('wallet.lockedWork'),
            amount: escrow180Ink,
            tag: t('wallet.roleAuthor'),
          },
        ]
      : []),
    ...(totalStakedInk > 0
      ? [
          {
            label: t('wallet.lockedStake'),
            amount: totalStakedInk,
            tag: t('wallet.statusStaking'),
          },
        ]
      : []),
    ...(vaultLockedInk > 0
      ? [{ label: t('wallet.lockedVault'), amount: vaultLockedInk, tag: t('wallet.vault') }]
      : []),
    ...(waitlistUnlockInk > 0
      ? [
          {
            label: t('wallet.lockedWaitlist', {
              days: formatNumber(waitlistDaysRemaining),
            }),
            amount: waitlistUnlockInk,
            tag: t('wallet.waitlist'),
          },
        ]
      : []),
  ];

  const translatorCert = certs.find((c) => c.track === 'translator');
  const modCert = certs.find((c) => c.track === 'moderator');
  const reviewerCert = certs.find((c) => c.track === 'reviewer');
  const nativeCode = nativeLanguage?.toUpperCase() ?? '—';
  const activeTransCount = translationJobs.filter((j) => j.status === 'Đang dịch').length;
  const pendingReportsCount = reports.filter((r) => r.status === 'Chờ thẩm định').length;
  const referralCode = username
    ? `${username.slice(0, 4).toUpperCase()}${username.length}9n`
    : 'Awe19n';

  // Ledger Filtering
  const filteredTransactions = transactions.filter((tx) => {
    const src = resolveSourceCategory(tx);
    const st = resolveLedgerStatus(tx);
    if (sourceFilter !== 'all' && src !== sourceFilter) return false;
    if (statusFilter !== 'all' && st !== statusFilter) return false;
    return true;
  });

  const netAvailableDelta = filteredTransactions.reduce((sum, tx) => {
    const st = resolveLedgerStatus(tx);
    if (st === 'locked_by_policy' || st === 'staking') return sum;
    return sum + tx.amountInk;
  }, 0);

  const netLockedDelta = filteredTransactions.reduce((sum, tx) => {
    if (typeof tx.lockedDeltaInk === 'number') return sum + tx.lockedDeltaInk;
    const st = resolveLedgerStatus(tx);
    if (st === 'locked_by_policy' || st === 'staking') return sum + Math.abs(tx.amountInk);
    return sum;
  }, 0);

  const activeSourceLabel = t(
    SOURCE_FILTERS.find((f) => f.key === sourceFilter)?.messageKey ?? 'wallet.allSources'
  );
  const activeStatusLabel = t(
    STATUS_FILTERS.find((f) => f.key === statusFilter)?.messageKey ?? 'wallet.allStatuses'
  );

  const displayInk = (val: number) => (hideBalance ? '••••••' : `${formatNumber(val)} INK`);

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-5 px-4 pt-2 pb-28 sm:px-8">
      {/* Page Title */}
      <h1 className="font-serif-literary text-[26px] font-medium tracking-tight text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
        {t('wallet.title')}
      </h1>

      {feedback && (
        <SoftCreamCard className="p-3 text-[13.5px] font-medium text-[var(--inkwash-8e1711,var(--theme-danger))]">
          {feedback}
        </SoftCreamCard>
      )}

      {operationState && (
        <WalletOperationStatusCard
          state={operationState}
          reference={pendingPiPaymentId}
          onRefresh={operationState === 'unknown' ? onDepositTestInk : undefined}
        />
      )}

      {/* 1. Top Dark Charcoal Sumi-Ink Hero Card (Matches Screenshot 1) */}
      <DarkInkCard className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium tracking-[0.07em] text-[var(--inkwash-cbb692,var(--theme-text-secondary))] uppercase">
              {t('wallet.totalAssets')}
            </p>
            <div className="mt-2 flex items-center gap-2.5">
              <InkDiamondIcon className="h-5 w-5 shrink-0" />
              <span className="font-mono-web3 text-[28px] font-semibold tracking-tight text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
                {hideBalance ? '••••••' : formatNumber(totalAssetsInk)}
              </span>
              <span className="text-[13px] font-medium text-[var(--inkwash-cbb692,var(--theme-text-secondary))]">INK</span>
            </div>
          </div>

          <GoldenBrushButton
            onClick={() => setHideBalance((h) => !h)}
            className="w-auto min-h-[32px] px-3 py-1 text-[12.5px]"
          >
            {hideBalance ? (
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                <span>{t('wallet.showBalance')}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <EyeOff className="h-3.5 w-3.5" />
                <span>{t('wallet.hideBalance')}</span>
              </span>
            )}
          </GoldenBrushButton>
        </div>

        <div className="border-t border-white/15" />

        <div>
          <p className="text-[11px] font-medium tracking-[0.07em] text-[var(--inkwash-b4a895,var(--theme-text-secondary))] uppercase">
            {t('wallet.simulatedAvailable')}
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <InkDiamondIcon className="h-4.5 w-4.5 shrink-0" />
            <span className="font-mono-web3 text-[22px] font-semibold text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))]">
              {hideBalance ? '••••' : formatNumber(inkBalance)}
            </span>
            <span className="text-[12px] font-medium text-[var(--inkwash-cbb692,var(--theme-text-secondary))]">INK</span>
          </div>
        </div>

        {/* Locked Balance Inner Box */}
        <div className="space-y-1.5 rounded-xl border border-white/10 bg-[var(--inkwash-231f19,var(--theme-bg-surface-strong))]/75 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium tracking-[0.06em] text-[var(--inkwash-b4a895,var(--theme-text-secondary))] uppercase">
              {t('wallet.lockedBalance')}
            </p>
            <GoldenBrushButton
              onClick={() => setShowLockedDetailModal(true)}
              className="w-auto min-h-[30px] px-3 py-1 text-[12px]"
            >
              {t('wallet.viewDetails')}
            </GoldenBrushButton>
          </div>
          <p className="font-mono-web3 text-[20px] font-semibold text-[var(--inkwash-cbb692,var(--theme-text-secondary))]">
            {displayInk(totalLockedInk)}
          </p>
          <p className="text-[12px] text-[var(--inkwash-b4a895,var(--theme-text-secondary))]">
            {t('wallet.lockedSummary', { count: formatNumber(lockedItems.length) })}
          </p>
        </div>
      </DarkInkCard>

      <section className="space-y-3" aria-labelledby="r38-wallet-workflows">
        <h2
          id="r38-wallet-workflows"
          className="font-serif-literary text-[19px] font-medium text-[var(--theme-warning)]"
        >
          {t('r38.workspace.wallet')}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <R38FeatureGate title={`${t('r38.workspace.wallet')} · Intake / Payout`}>
            <p>
              Intake chỉ nhận U2A; Payout chỉ thực hiện A2U đã được phép. Hai số dư custody không phải
              INK khả dụng của người dùng và không được bù trừ hoặc dùng thay nhau.
            </p>
            <p>
              Replenishment chỉ chuyển principal giữa hai ví, không mint INK hay tăng backing. Luồng vận hành
              cần hai approver độc lập, requester không được tự duyệt và phải có đối soát nguồn/đích.
            </p>
          </R38FeatureGate>
          <R38FeatureGate title={t('r38.module.a2u')}>
            <p>{t('r38.module.a2u.detail')}</p>
            <p>
              Trước khi reserve, phải xác nhận lại địa chỉ nhận và network. Nếu địa chỉ thay đổi, cần rà soát
              lại; không dùng xác nhận cũ cho người nhận mới.
            </p>
          </R38FeatureGate>
          <R38FeatureGate title={t('r38.module.residual')}>
            <p>{t('r38.module.residual.detail')}</p>
            <p>
              Residual được giữ theo source lot; không tự hết hạn hoặc bị tịch thu. Chỉ chuyển đổi khi đủ
              ngưỡng 1.000 stroops và đối soát phía máy chủ hoàn tất.
            </p>
          </R38FeatureGate>
          <R38FeatureGate title={t('r38.module.claims')}>
            <p>{t('r38.module.claims.detail')}</p>
            <p>
              Chi tiết phải tách số đủ điều kiện, đã reserve, đã trả và còn lại theo từng source lot. Không
              tính eligibility, số tiền hoặc ngày trả ở client.
            </p>
            <p>
              Trạng thái có thể gồm: nháp, đã gửi, đang rà soát, claim một phần đang mở, đã reserve, trả một
              phần, UNKNOWN, đã trả/đóng, tranh chấp/hold hoặc không đủ điều kiện. Tạo claim không tự thu hồi
              quyền đọc; UNKNOWN vẫn giữ reservation và chỉ được xử lý bằng evidence có thẩm quyền.
            </p>
            <p>
              Batch chỉ gộp các claim tương thích về scope, currency, source type, settlement currency và
              policy version. Nếu nguồn hiện bằng 0 nhưng nghĩa vụ còn, claim tiếp tục mở; không hứa ngày trả.
            </p>
          </R38FeatureGate>
          <R38FeatureGate title={t('r38.module.recovery')}>
            <p>
              UNKNOWN không tự chuyển thành thành công/thất bại theo timeout; reservation vẫn được giữ cho
              đến khi có evidence đối soát. SAFE_READ_ONLY_HOLD khóa money flow cho đến khi được xử lý đúng quyền.
            </p>
            <p>
              Restore chỉ mở money flow sau chuỗi: quarantine, xác minh backup, replay tombstone/revocation,
              thu hồi session, reconcile ledger/wallet và hai phê duyệt độc lập. Thiếu bất kỳ bằng chứng nào thì
              tiếp tục giữ gate; chi tiết nhạy cảm không hiển thị cho người dùng cuối.
            </p>
          </R38FeatureGate>
        </div>
        <R38FeatureGate title="Chi tiết claim · dữ liệu do máy chủ cung cấp">
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              ['Mã claim / purchase unit', 'Chưa có dữ liệu server'],
              ['Scope / entitlement / source journal', 'Chưa có dữ liệu server'],
              ['Eligible cap / đã trả / đã reserve', 'Chưa có dữ liệu server'],
              ['Còn lại / nguồn tương thích / lần rà soát tiếp theo', 'Chưa có dữ liệu server'],
            ].map(([label, value]) => (
              <div key={label} className="rounded border border-[var(--theme-border-accent)]/10 bg-[var(--theme-bg-surface-raised)] p-2">
                <p className="text-[10px] font-semibold text-[var(--theme-warning)]">{label}</p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--theme-warning)]">{value}</p>
              </div>
            ))}
          </div>
          <p>
            Chỉ phân bổ trong giới hạn source cap, theo thứ tự tất định; không có ưu tiên do gửi trước hoặc
            refresh. Một phần đã trả không làm mất phần còn lại, và claim không tự thu hồi entitlement.
          </p>
        </R38FeatureGate>
      </section>

      <section aria-labelledby="r38-status-center" className="space-y-3">
        <h2
          id="r38-status-center"
          className="font-serif-literary text-[19px] font-medium text-[var(--theme-warning)]"
        >
          Trạng thái cần theo dõi · R3.8
        </h2>
        <R38FeatureGate title="Chưa kết nối nguồn trạng thái có thẩm quyền">
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              ['UNKNOWN', 'Số tiền còn reserve · evidence mới nhất · lần reconcile tiếp theo'],
              ['Địa chỉ nhận thay đổi', 'Địa chỉ cũ/mới được che · xác minh cần làm · xác nhận chưa gửi payout'],
              ['Claim / refund', 'Paid · reserved · remaining · trạng thái hold và lần rà soát tiếp theo'],
              ['P2 appeal', 'Quyền appeal · hạn chính xác từ server · disposition/refund status'],
              ['Successor attempt', 'Deadline gốc · tiền cọc được giữ hay đã hoàn · supporter revalidation'],
              ['Rights review', 'Edition/manifest/resource/market bị ảnh hưởng · trạng thái truy cập'],
            ].map(([title, detail]) => (
              <div key={title} className="rounded border border-[var(--theme-border-accent)]/10 bg-[var(--theme-bg-surface-raised)] p-2.5">
                <p className="text-[11px] font-semibold text-[var(--theme-warning)]">{title}</p>
                <p className="mt-0.5 text-[10.5px] leading-relaxed text-[var(--theme-warning)]">{detail}</p>
              </div>
            ))}
          </div>
          <p>
            Không hiển thị “0 hoạt động” thay cho nguồn dữ liệu chưa kết nối. Xem thông báo không đóng hold,
            không giải phóng reservation và không thay thế evidence/reconcile.
          </p>
        </R38FeatureGate>
      </section>

      {/* 2. Section: Kiếm INK (Matches Screenshots 1 & 2) */}
      <section className="space-y-3">
        <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-warning))]">{t('wallet.earnInk')}</h2>

        {/* Role 1: Trở thành tác giả */}
        <ParchmentScrollBox className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              {t('wallet.roleAuthor')}
            </h3>
            <span className="ink-choice-field inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-[var(--inkwash-1f6a43,var(--theme-success))] bg-[var(--inkwash-d9ece0,var(--theme-bg-surface-raised))]">
              {t('wallet.demoUnverified')}
            </span>
          </div>
          <p className="text-[13px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('wallet.authorDesc')}
          </p>
          <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.authorStats', {
              amount: formatNumber(escrow180Ink),
              stories: formatNumber(myStories.length),
              reports: formatNumber(pendingReportsCount),
            })}
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <GoldenBrushButton onClick={() => setRoleDetailKey('author')}>
              {t('wallet.viewRoleDetails')}
            </GoldenBrushButton>
            <VermilionSealButton onClick={onGoToStudio} className="w-full">
              {t('wallet.authorCenter')}
            </VermilionSealButton>
          </div>
        </ParchmentScrollBox>

        {/* Role 2: Trở thành dịch giả */}
        <ParchmentScrollBox className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-8e1711,var(--theme-danger))]">
              {t('wallet.roleTranslator')}
            </h3>
            <span
              className="ink-choice-field inline-flex items-center rounded-full bg-[var(--inkwash-eae2d1,var(--theme-bg-surface-raised))] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--inkwash-4e463c,var(--theme-text-primary))]"
            >
              {translatorCert?.certified ? t('wallet.demoUnverified') : t('wallet.noDemoCert')}
            </span>
          </div>
          <p className="text-[13px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('wallet.translatorDesc')}
          </p>
          <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.translatorStats', {
              cert: translatorCert?.certified ? t('wallet.demoUnverified') : t('wallet.noDemoCert'),
              pairs: formatNumber(translatorCert?.certified ? 1 : 0),
              jobs: formatNumber(activeTransCount),
            })}
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <GoldenBrushButton onClick={() => setRoleDetailKey('translator')}>
              {t('wallet.viewRoleDetails')}
            </GoldenBrushButton>
            <VermilionSealButton onClick={onGoToTranslatorCenter} className="w-full">
              {t('wallet.translatorCenter')}
            </VermilionSealButton>
          </div>
        </ParchmentScrollBox>

        {/* Role 3: Trở thành người kiểm duyệt */}
        <ParchmentScrollBox className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-7c5c22,var(--theme-text-primary))]">
              {t('wallet.roleModerator')}
            </h3>
            <span
              className="ink-choice-field inline-flex items-center rounded-full bg-[var(--inkwash-eae2d1,var(--theme-bg-surface-raised))] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--inkwash-4e463c,var(--theme-text-primary))]"
            >
              {modCert?.certified ? t('wallet.demoUnverified') : t('wallet.noDemoCert')}
            </span>
          </div>
          <p className="text-[13px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('wallet.moderatorDesc')}
          </p>
          <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.nativeCredential', { language: nativeCode })}
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <GoldenBrushButton onClick={() => setRoleDetailKey('moderator')}>
              {t('wallet.viewRoleDetails')}
            </GoldenBrushButton>
            <VermilionSealButton onClick={onGoToReports} className="w-full">
              {t('wallet.moderationCenter')}
            </VermilionSealButton>
          </div>
        </ParchmentScrollBox>

        {/* Role 4: Trở thành người đánh giá */}
        <ParchmentScrollBox className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-1f6a43,var(--theme-success))]">
              {t('wallet.roleReviewer')}
            </h3>
            <span
              className={`ink-choice-field inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                reviewerCert?.certified
                  ? 'bg-[var(--inkwash-d9ece0,var(--theme-bg-surface-raised))] text-[var(--inkwash-1f6a43,var(--theme-success))]'
                  : 'bg-[var(--inkwash-eae2d1,var(--theme-bg-surface-raised))] text-[var(--inkwash-4e463c,var(--theme-text-primary))]'
              }`}
            >
              {reviewerCert?.certified ? t('wallet.demoUnverified') : t('wallet.noDemoCert')}
            </span>
          </div>
          <p className="text-[13px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('wallet.reviewerDesc')}
          </p>
          <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.reviewerCredential', { language: nativeCode })}
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <GoldenBrushButton onClick={() => setRoleDetailKey('reviewer')}>
              {t('wallet.viewRoleDetails')}
            </GoldenBrushButton>
            <VermilionSealButton onClick={onGoToAssessment} className="w-full">
              {t('wallet.reviewerCenter')}
            </VermilionSealButton>
          </div>
        </ParchmentScrollBox>

        {/* Role 5: Trở thành đại sứ */}
        <ParchmentScrollBox className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif-literary text-[16px] font-medium text-[var(--inkwash-7c5c22,var(--theme-text-primary))]">
              {t('wallet.roleAmbassador')}
            </h3>
            <span className="ink-choice-field inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-[var(--inkwash-1f6a43,var(--theme-success))] bg-[var(--inkwash-d9ece0,var(--theme-bg-surface-raised))]">
              {t('wallet.open')}
            </span>
          </div>
          <p className="text-[13px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('wallet.ambassadorDesc')}
          </p>
          <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.ambassadorStats', {
              code: referralCode,
              invited: '0',
              available: '0',
              reviewing: '0',
            })}
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <GoldenBrushButton onClick={() => setRoleDetailKey('ambassador')}>
              {t('wallet.viewRoleDetails')}
            </GoldenBrushButton>
            <VermilionSealButton onClick={() => setShowReferralModal(true)} className="w-full">
              {t('wallet.referralCenter')}
            </VermilionSealButton>
          </div>
        </ParchmentScrollBox>
      </section>

      {/* 3. Section: Lịch sử biến động INK (Matches Screenshot 3) */}
      <SoftCreamCard className="space-y-3.5 p-4 sm:p-5">
        <div>
          <h2 className="font-serif-literary text-[19px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
            {t('wallet.history')}
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.historyDisclaimer')}
          </p>
        </div>

        {/* Source Filters */}
        <div className="flex flex-wrap gap-2">
          {SOURCE_FILTERS.map((f, idx) => (
            <InkBrushButton
              key={f.key}
              variant="lang"
              shapeSeed={idx % 3}
              active={sourceFilter === f.key}
              onClick={() => setSourceFilter(f.key)}
            >
              {t(f.messageKey)}
            </InkBrushButton>
          ))}
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((f, idx) => (
            <InkBrushButton
              key={f.key}
              variant="lang"
              shapeSeed={(idx + 1) % 3}
              active={statusFilter === f.key}
              onClick={() => setStatusFilter(f.key)}
            >
              {t(f.messageKey)}
            </InkBrushButton>
          ))}
        </div>

        {/* Summary Statistics */}
        <div className="space-y-1 pt-1 text-[13px]">
          <p className="text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            {t('wallet.transactionCount', { count: formatNumber(filteredTransactions.length) })} ·{' '}
            {activeSourceLabel} · {activeStatusLabel}
          </p>
          <p className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
            {t('wallet.netActivity')}
          </p>
          <p className="font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {t('wallet.statusAvailable')}{' '}
            {netAvailableDelta === 0
              ? t('wallet.unchanged')
              : `${netAvailableDelta > 0 ? '+' : ''}${formatNumber(netAvailableDelta)} INK`}{' '}
            · {t('wallet.statusLocked')}{' '}
            {netLockedDelta === 0
              ? t('wallet.unchanged')
              : `${netLockedDelta > 0 ? '+' : ''}${formatNumber(netLockedDelta)} INK`}
          </p>
        </div>

        {/* Ledger Entries List */}
        {filteredTransactions.length === 0 ? (
          <ParchmentScrollBox className="p-4 text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
            {t('wallet.noTransactions')}
          </ParchmentScrollBox>
        ) : (
          <div className="space-y-2.5">
            {filteredTransactions.map((tx) => {
              const srcKey = resolveSourceCategory(tx);
              const stKey = resolveLedgerStatus(tx);
              const srcLabel = t(
                SOURCE_FILTERS.find((f) => f.key === srcKey)?.messageKey ?? 'wallet.allSources'
              );
              const stLabel = t(
                STATUS_FILTERS.find((f) => f.key === stKey)?.messageKey ?? 'wallet.statusCompleted'
              );
              const piEquiv = Math.abs(tx.amountInk) / 100;
              const transactionLabel =
                tx.id === 'tx-init-1' ? t('wallet.initialLedgerEntry') : tx.label;
              const timestamp =
                tx.timestamp === 'Hôm nay'
                  ? t('common.today')
                  : tx.timestamp === 'Vừa xong'
                    ? t('common.justNow')
                    : tx.timestamp;
              const impactStr =
                tx.impactText ||
                (stKey === 'locked_by_policy'
                  ? `${t('wallet.statusLocked')} · ${t('wallet.statusAvailable')}: ${t('wallet.unchanged')}`
                  : `${t('wallet.statusAvailable')} ${tx.amountInk >= 0 ? `+${formatNumber(tx.amountInk)}` : formatNumber(tx.amountInk)} INK`);

              return (
                <ParchmentScrollBox key={tx.id} className="space-y-1.5 p-3.5 sm:p-4">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded bg-[var(--inkwash-b59763,var(--theme-bg-warning))]/55 px-2 py-0.5 text-[11px] font-medium text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                      {srcLabel}
                    </span>
                    <span className="rounded bg-[var(--inkwash-b59763,var(--theme-bg-warning))]/55 px-2 py-0.5 text-[11px] font-medium text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
                      {stLabel}
                    </span>
                  </div>

                  {tx.subtitle && <p className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">{tx.subtitle}</p>}

                  <p className="text-[14px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-warning))]">{transactionLabel}</p>

                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      {tx.amountInk >= 0 ? `+${formatNumber(tx.amountInk)}` : formatNumber(tx.amountInk)}{' '}
                      INK
                    </span>
                    <span className="text-[12.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                      {t('wallet.simulatedPiValue', { amount: formatNumber(piEquiv) })}
                    </span>
                  </div>

                  <p className="text-[12.5px] text-[var(--inkwash-2c2620,var(--theme-warning))]">
                    {t('wallet.transactionImpact', { detail: impactStr })}
                  </p>

                  <div className="flex items-center justify-between pt-1 text-[12px]">
                    <span className="font-mono-web3 text-[var(--inkwash-5e5446,var(--theme-text-primary))]">
                      {timestamp} · {t('wallet.transactionReference', { reference: tx.reference })}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedTx(tx)}
                      className="font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))] hover:text-[var(--inkwash-8e1711,var(--theme-danger))] cursor-pointer"
                    >
                      {t('wallet.viewDetails')}
                    </button>
                  </div>
                </ParchmentScrollBox>
              );
            })}
          </div>
        )}
      </SoftCreamCard>

      {/* MODAL 1: Chi tiết số dư, tài khoản sandbox và kho INK */}
      {showLockedDetailModal && (
        <ParchmentModalShell
          title={t('wallet.viewDetails')}
          subtitle={`${t('wallet.totalAssets')}: ${formatNumber(totalAssetsInk)} INK`}
          onClose={() => setShowLockedDetailModal(false)}
          maxWidthClass="max-w-lg"
        >
          <div className="space-y-4">
            {/* Locked items breakdown */}
            <div className="space-y-2">
              <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--inkwash-7c5c22,var(--theme-warning))] uppercase">
                {t('wallet.lockedBalance')} ({formatNumber(lockedItems.length)})
              </p>
              {lockedItems.length === 0 ? (
                <ParchmentScrollBox className="p-3.5 text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                  {t('wallet.noLockedAmounts')}
                </ParchmentScrollBox>
              ) : (
                lockedItems.map((item) => (
                  <ParchmentScrollBox
                    key={item.label}
                    className="flex items-center justify-between p-3"
                  >
                    <div>
                      <p className="font-medium text-[13.5px] text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{item.label}</p>
                      <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">{item.tag}</p>
                    </div>
                    <span className="font-mono-web3 font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                      {formatNumber(item.amount)} INK
                    </span>
                  </ParchmentScrollBox>
                ))
              )}
            </div>

            {/* Active Story Stakes (allows Unstake) */}
            {totalStakedInk > 0 && (
              <div className="space-y-2">
                <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--inkwash-7c5c22,var(--theme-warning))] uppercase">
                  {t('wallet.statusStaking')}
                </p>
                {Object.entries(userStakes)
                  .filter(([, amt]) => amt > 0)
                  .map(([storyId, amt]) => {
                    const story = stories.find((s) => s.id === storyId);
                    if (!story) return null;
                    return (
                      <ParchmentScrollBox
                        key={storyId}
                        className="flex items-center justify-between gap-2 p-3"
                      >
                        <div>
                          <p className="font-serif-literary text-[14px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                            {story.title}
                          </p>
                          <p className="theme-stake-badge font-mono-web3 text-[12px] text-[var(--inkwash-8e1711,var(--theme-danger))]">
                            {formatNumber(amt)} INK
                          </p>
                        </div>
                        <SumiBrushButton
                          onClick={() => onUnstake(storyId, amt)}
                          disabled={!STAKING_BACKEND_CONNECTED}
                        >
                          {t('wallet.unstake')}
                        </SumiBrushButton>
                      </ParchmentScrollBox>
                    );
                  })}
              </div>
            )}

            {/* Tài khoản và thao tác sandbox local */}
            <div className="space-y-2 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3">
              <p className="text-[12px] font-semibold tracking-[0.05em] text-[var(--inkwash-7c5c22,var(--theme-warning))] uppercase">
                {t('wallet.vault')} · INK
              </p>

              <ParchmentScrollBox className="space-y-3 border border-[var(--theme-border-accent)]/20 bg-[var(--theme-bg-surface-raised)] p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--theme-danger)] uppercase">
                      {t('wallet.testnetSeparate')}
                    </p>
                    <p className="mt-1 font-mono-web3 text-[21px] font-semibold text-[var(--theme-warning)]">
                      {testInkBalanceStatus === 'loading'
                        ? 'Đang tải...'
                        : formatNumber(testInkBalance)}{' '}
                      <span className="text-[12px] text-[var(--theme-warning)]">test-INK</span>
                    </p>
                  </div>
                  <Coins className="mt-1 h-5 w-5 shrink-0 text-[var(--theme-danger)]" aria-hidden="true" />
                </div>
                <p className="text-[12px] leading-relaxed text-[var(--theme-warning)]">
                  {t('wallet.testnetDescription')}
                </p>
                {operationState === 'failed' && depositMessage ? (
                  <p
                    role="alert"
                    className="text-[12px] leading-relaxed text-[var(--theme-danger)]"
                  >
                    {depositMessage}
                  </p>
                ) : testInkBalanceStatus === 'error' ? (
                  <p role="status" className="text-[12px] text-[var(--theme-danger)]">
                    {t('wallet.serverBalanceError')}
                  </p>
                ) : testInkBalanceStatus === 'not_loaded' ? (
                  <p className="text-[12px] text-[var(--theme-warning)]">
                    {t('wallet.loginToLoadTestnet')}
                  </p>
                ) : null}
                {operationState !== 'unknown' && (
                  <VermilionSealButton
                    onClick={onDepositTestInk}
                    disabled={depositBusy}
                    className="w-full"
                  >
                    <Coins className="h-4 w-4" />
                    <span>
                      {depositBusy
                        ? t('wallet.processing')
                        : t('wallet.deposit100TestInk')}
                    </span>
                  </VermilionSealButton>
                )}
              </ParchmentScrollBox>

              {!username && (
                <VermilionSealButton onClick={() => void onConnectPi()}>
                  {t('auth.loginPi')}
                </VermilionSealButton>
              )}

              <div className="grid grid-cols-2 gap-2">
                <VermilionSealButton
                  onClick={() => {
                    onClaimFaucet();
                    showMsg(t('wallet.faucetSuccess', { amount: formatNumber(100) }));
                  }}
                >
                  <Coins className="h-4 w-4" />
                  <span>{t('wallet.addDemoInk')}</span>
                </VermilionSealButton>
                <SumiBrushButton
                  onClick={() => {
                    setShowLockedDetailModal(false);
                    setShowVaultSheet(true);
                  }}
                >
                  <Lock className="h-4 w-4" />
                  <span>{t('wallet.vault')}</span>
                </SumiBrushButton>
              </div>
            </div>
          </div>
        </ParchmentModalShell>
      )}

      {/* MODAL 2: Chi tiết từng vai trò Kiếm INK */}
      {roleDetailKey && (
        <ParchmentModalShell
          title={
            {
              author: 'Chi tiết · Trở thành tác giả',
              translator: 'Chi tiết · Trở thành dịch giả',
              moderator: 'Chi tiết · Trở thành người kiểm duyệt',
              reviewer: 'Chi tiết · Trở thành người đánh giá',
              ambassador: 'Chi tiết · Trở thành đại sứ',
            }[roleDetailKey]
          }
          subtitle={t('wallet.historyDisclaimer')}
          onClose={() => setRoleDetailKey(null)}
          maxWidthClass="max-w-md"
        >
          <div className="space-y-3 text-[13.5px] leading-relaxed text-[var(--inkwash-2c2620,var(--theme-text-primary))]">
            {roleDetailKey === 'author' && (
              <ParchmentScrollBox className="p-4">
                Tác giả/beneficiaries nhận tổng 70% Net Eligible Revenue theo snapshot đã đồng ý;
                phần creator group được phân bổ theo hợp đồng. Tip là giao dịch riêng. Ký quỹ xuất bản
                là 1.000 INK trong 180 ngày theo policy áp dụng.
              </ParchmentScrollBox>
            )}
            {roleDetailKey === 'translator' && (
              <ParchmentScrollBox className="p-4">
                Hồ sơ ứng tuyển dùng khoản 200 INK gồm 170 INK refundable escrow và 30 INK evaluator
                pool. Translator contract escrow là 500 INK/180 ngày, chỉ reserve khi offer được chấp
                nhận và contract activation đủ điều kiện.
              </ParchmentScrollBox>
            )}
            {roleDetailKey === 'moderator' && (
              <ParchmentScrollBox className="p-4">
                P2 cần tối thiểu 20 KDV active đúng ngôn ngữ trước khi nhận cọc/mở collection; mức
                cọc là 20 INK và cần 10 supporters hợp lệ trong 720 giờ UTC liên tục tính từ thời
                điểm máy chủ ghi nhận bắt đầu. Đóng tạm do thiếu năng lực không đặt lại hạn. Panel gồm
                7 KDV, quorum 5; 5 phiếu hợp lệ cùng hướng mới đủ kết luận.
              </ParchmentScrollBox>
            )}
            {roleDetailKey === 'reviewer' && (
              <ParchmentScrollBox className="p-4">
                Các lane đánh giá có chứng chỉ, rubric, eligibility, panel và appeal riêng. Reviewer
                không tự ghi sổ cái và không được trả thưởng theo việc ứng viên đạt hay trượt.
              </ParchmentScrollBox>
            )}
            {roleDetailKey === 'ambassador' && (
              <ParchmentScrollBox className="p-4">
                Referral là một bucket 1% nằm trong split 10.000 bps của direct paid unlock đủ điều
                kiện; reward giữ 30 ngày theo từng unlock và earning window là 12 tháng lịch UTC.
              </ParchmentScrollBox>
            )}
          </div>
        </ParchmentModalShell>
      )}

      {/* MODAL 3: Trung tâm giới thiệu (Ambassador Referral) */}
      {showReferralModal && (
        <ParchmentModalShell
          title={t('wallet.referralCenter')}
          subtitle={t('wallet.referralSubtitle')}
          onClose={() => setShowReferralModal(false)}
          maxWidthClass="max-w-md"
        >
          <div className="space-y-3.5">
            <ParchmentScrollBox className="space-y-2 p-4">
              <p className="text-[11.5px] font-semibold tracking-[0.06em] text-[var(--inkwash-7c5c22,var(--theme-warning))] uppercase">
                {t('wallet.referralCodeLabel')}
              </p>
              <div className="flex items-center justify-between gap-2 rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/25 bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))] px-3.5 py-2.5">
                <span className="font-mono-web3 text-[18px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                  {referralCode}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(referralCode);
                    setCopiedCode(true);
                    window.setTimeout(() => setCopiedCode(false), 2000);
                  }}
                  className="inline-flex items-center gap-1 rounded bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] px-3 py-1.5 text-[12px] font-semibold text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))] cursor-pointer"
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>                  {copiedCode ? t('wallet.copied') : t('wallet.copyCode')}</span>
                </button>
              </div>
              <p className="text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                Earning window 12 tháng lịch UTC; mỗi khoản referral có hold 30 ngày. Đây là quy tắc
                tham khảo, chưa ghi nhận hoặc thanh toán trong bản demo.
              </p>
            </ParchmentScrollBox>
          </div>
        </ParchmentModalShell>
      )}

      {/* MODAL 4: Vault & Waitlist 30d */}
      {showVaultSheet && (
        <ParchmentModalShell
          title={t('wallet.vault')}
          subtitle={t('wallet.vaultModalSubtitle')}
          onClose={() => setShowVaultSheet(false)}
          maxWidthClass="max-w-md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 rounded border border-[var(--inkwash-2a241e,var(--theme-border))]/20 bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))] p-3 text-center">
              <div>
                <p className="text-[11px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.statusLocked')}</p>
                <p className="font-mono-web3 font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{vaultLockedInk} INK</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.waitlist')}</p>
                <p className="font-mono-web3 font-bold text-[var(--inkwash-9a7736,var(--theme-warning))]">{waitlistUnlockInk} INK</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.remaining')}</p>
                <p className="font-mono-web3 inline-flex items-center gap-1 font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{waitlistUnlockInk > 0 ? `${waitlistDaysRemaining}d` : '0d'}</span>
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const amt = Number(vaultLockInput);
                if (!Number.isFinite(amt) || amt <= 0) return;
                const ok = onLockVault(amt);
                if (!ok) {
                  showMsg(t('wallet.vaultInsufficient'));
                  return;
                }
                setShowVaultSheet(false);
                showMsg(t('wallet.vaultLocked', { amount: formatNumber(amt) }));
              }}
              className="space-y-3"
            >
              <input
                type="number"
                min="10"
                value={vaultLockInput}
                onChange={(e) => setVaultLockInput(e.target.value)}
                aria-label={t('wallet.lockToVault')}
                className="font-mono-web3 w-full rounded border border-[var(--inkwash-2a241e,var(--theme-border))] bg-[var(--inkwash-fbf7ee,var(--theme-bg-surface-raised))] px-3 py-2 text-[14px]"
              />
              <div className="flex flex-wrap justify-end gap-2">
                {vaultLockedInk > 0 && (
                  <SumiBrushButton
                    onClick={() => {
                      onRequestVaultUnlock();
                      setShowVaultSheet(false);
                      showMsg(t('wallet.vaultUnlockRequested'));
                    }}
                  >
                    <Unlock className="h-4 w-4" />
                    <span>{t('wallet.unlock30d')}</span>
                  </SumiBrushButton>
                )}
                <VermilionSealButton type="submit">
                  <Lock className="h-4 w-4" />
                  <span>{t('wallet.lockToVault')}</span>
                </VermilionSealButton>
              </div>
            </form>
          </div>
        </ParchmentModalShell>
      )}

      {/* InkLedgerDetail Modal */}
      {selectedTx && (
        <ParchmentModalShell
          title={t('wallet.simulationDetails')}
          subtitle={`Mã mô phỏng ${selectedTx.reference}`}
          onClose={() => setSelectedTx(null)}
          maxWidthClass="max-w-md"
          headerRight={<SealStampBadge text={t('wallet.simulationLocal')} />}
        >
          <ParchmentScrollBox className="space-y-3 p-4 text-[13.5px]">
            <div>
              <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.ledgerContent')}</p>
              <p className="font-serif-literary font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{selectedTx.label}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3">
              <div>
                <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.ledgerChange')}</p>
                <p className="font-mono-web3 font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                  {selectedTx.amountInk >= 0 ? `+${selectedTx.amountInk}` : selectedTx.amountInk} INK
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.ledgerTime')}</p>
                <p className="font-mono-web3 text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">{selectedTx.timestamp}</p>
              </div>
            </div>
            {selectedTx.note && (
              <div className="border-t border-[var(--inkwash-2a241e,var(--theme-border))]/15 pt-3">
                <p className="text-[11.5px] text-[var(--inkwash-5e5446,var(--theme-warning))]">{t('wallet.ledgerNote')}</p>
                <p className="text-[var(--inkwash-2c2620,var(--theme-text-primary))]">{selectedTx.note}</p>
              </div>
            )}
          </ParchmentScrollBox>
        </ParchmentModalShell>
      )}
    </div>
  );
};
