/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_STORIES,
  INITIAL_TRANSACTIONS,
} from './data/stories';
import {
  INITIAL_CERTIFICATIONS,
  INITIAL_COMMENTS,
  INITIAL_REPORTS,
  INITIAL_TRANSLATION_JOBS,
} from './data/ecosystemData';
import {
  AppSettings,
  CertRecord,
  ModerationLane,
  NotificationItem,
  Story,
  StoryChapter,
  StoryComment,
  StoryFormat,
  StoryGenre,
  TabKey,
  TransactionRecord,
  TranslationJob,
  ContentLanguageCode,
  ViolationReport,
} from './types';
import { DEFAULT_APP_SETTINGS, readAppSettings } from './language';
import { I18nProvider, translate } from './i18n';
import {
  APP_THEME_STORAGE_KEY,
  applyAppTheme,
  readAppTheme,
  type AppTheme,
} from './theme';
import {
  BENEFICIARY_DISCOUNT_ENABLED,
  MARKET_POLICY_APPROVED,
  STAKING_BACKEND_CONNECTED,
} from './demoGates';
import { authenticatePiUser, type PiAuthScope, type PiPayment } from './piSdk';
import {
  createDepositIntent,
  createDepositPaymentCallbacks,
  fetchTestInkBalance,
  getDepositPaymentData,
  PiPaymentsApiError,
  recoverPiPayment,
} from './piPayments';
import {
  BottomScrollNav,
  HeaderBar,
  InkMountainBackdrop,
  InkSvgFilters,
} from './components/ScrollChrome';
import { DiscoverView } from './components/DiscoverView';
import { StoryReaderModal } from './components/StoryReaderModal';
import { StakeLeaderboardModal } from './components/StakeLeaderboardModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { BookshelfView } from './components/BookshelfView';
import { StudioViews } from './components/StudioViews';
import { WalletViews } from './components/WalletViews';
import { ProfileSubScreen, ProfileView } from './components/ProfileView';
import EnvironmentBanner from './components/EnvironmentBanner';

const makeDemoReference = () =>
  `DEMO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

type TestnetDepositStatus =
  | 'idle'
  | 'starting'
  | 'awaiting_payment'
  | 'pending'
  | 'cancelled'
  | 'error'
  | 'completed';

type TestInkBalanceStatus = 'not_loaded' | 'loading' | 'ready' | 'error';

const PENDING_PI_PAYMENT_STORAGE_KEY = 'inkbay_pending_pi_payment_id';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('kham_pha');
  const [username, setUsername] = useState<string | null>(null);
  const [piAccessToken, setPiAccessToken] = useState<string | null>(null);
  const [piAuthScopes, setPiAuthScopes] = useState<readonly PiAuthScope[]>([]);
  const [testInkBalance, setTestInkBalance] = useState(0);
  const [testInkBalanceStatus, setTestInkBalanceStatus] =
    useState<TestInkBalanceStatus>('not_loaded');
  const [pendingPiPaymentId, setPendingPiPaymentId] = useState<string | null>(() =>
    sessionStorage.getItem(PENDING_PI_PAYMENT_STORAGE_KEY)
  );
  const [depositStatus, setDepositStatus] = useState<TestnetDepositStatus>(
    pendingPiPaymentId ? 'pending' : 'idle'
  );
  const [depositMessage, setDepositMessage] = useState<string | null>(null);
  useEffect(() => {
    if (pendingPiPaymentId) {
      sessionStorage.setItem(PENDING_PI_PAYMENT_STORAGE_KEY, pendingPiPaymentId);
    } else {
      sessionStorage.removeItem(PENDING_PI_PAYMENT_STORAGE_KEY);
    }
  }, [pendingPiPaymentId]);
  const [authorBio, setAuthorBio] = useState<string>(() => {
    return localStorage.getItem('inkbay_author_bio') || 'Tác giả trên InkBay.';
  });
  const [inkBalance, setInkBalance] = useState<number>(() => {
    const saved = localStorage.getItem('inkbay_ink_balance');
    return saved !== null ? Number(saved) : 0;
  });
  const [piBalance, setPiBalance] = useState<number>(() => {
    const saved = localStorage.getItem('inkbay_pi_balance');
    return saved !== null ? Number(saved) : 25;
  });
  const [vaultLockedInk, setVaultLockedInk] = useState<number>(() => {
    const saved = localStorage.getItem('inkbay_vault_locked');
    return saved !== null ? Number(saved) : 0;
  });
  const [waitlistUnlockInk, setWaitlistUnlockInk] = useState<number>(() => {
    const saved = localStorage.getItem('inkbay_waitlist_unlock');
    return saved !== null ? Number(saved) : 0;
  });
  const [stories, setStories] = useState<Story[]>(() => {
    try {
      const saved = localStorage.getItem('inkbay_stories');
      return saved ? JSON.parse(saved) : INITIAL_STORIES;
    } catch {
      return INITIAL_STORIES;
    }
  });
  const [userStakes, setUserStakes] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('inkbay_user_stakes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('inkbay_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [readStoryIds, setReadStoryIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('inkbay_read_story_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [unlockedChapterIds, setUnlockedChapterIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('inkbay_unlocked_chapters');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [comments, setComments] = useState<StoryComment[]>(INITIAL_COMMENTS);
  const [translationJobs, setTranslationJobs] =
    useState<TranslationJob[]>(INITIAL_TRANSLATION_JOBS);
  const [certs, setCerts] = useState<CertRecord[]>(() => {
    try {
      const saved = localStorage.getItem('inkbay_certs');
      return saved ? JSON.parse(saved) : INITIAL_CERTIFICATIONS;
    } catch {
      return INITIAL_CERTIFICATIONS;
    }
  });
  const [reports, setReports] = useState<ViolationReport[]>(INITIAL_REPORTS);
  const [myReportIds, setMyReportIds] = useState<string[]>([]);
  const [settingsRead] = useState(() =>
    readAppSettings(localStorage.getItem('inkbay_settings'))
  );
  const [settings, setSettings] = useState<AppSettings>(settingsRead.settings);
  const [appTheme, setAppTheme] = useState<AppTheme>(() => readAppTheme());
  const [inviteRedeemed, setInviteRedeemed] = useState<boolean>(() => {
    return localStorage.getItem('inkbay_invite_redeemed') === 'true';
  });

  // Discover Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState<'all' | StoryFormat>('all');
  const [genreFilter, setGenreFilter] = useState<'all' | StoryGenre>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | ContentLanguageCode>('all');

  // Modals
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [showStakeLeaderboard, setShowStakeLeaderboard] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [profileSubScreenHint, setProfileSubScreenHint] = useState<ProfileSubScreen>('main');
  const [studioSubModeHint, setStudioSubModeHint] = useState<
    'default' | 'translator_center' | 'works'
  >('default');

  useEffect(() => {
    localStorage.setItem('inkbay_author_bio', authorBio);
  }, [authorBio]);

  useEffect(() => {
    localStorage.setItem('inkbay_ink_balance', String(inkBalance));
  }, [inkBalance]);

  useEffect(() => {
    localStorage.setItem('inkbay_pi_balance', String(piBalance));
  }, [piBalance]);

  useEffect(() => {
    localStorage.setItem('inkbay_vault_locked', String(vaultLockedInk));
  }, [vaultLockedInk]);

  useEffect(() => {
    localStorage.setItem('inkbay_waitlist_unlock', String(waitlistUnlockInk));
  }, [waitlistUnlockInk]);

  useEffect(() => {
    localStorage.setItem('inkbay_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('inkbay_user_stakes', JSON.stringify(userStakes));
  }, [userStakes]);

  useEffect(() => {
    localStorage.setItem('inkbay_bookmarks', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  useEffect(() => {
    localStorage.setItem('inkbay_read_story_ids', JSON.stringify(readStoryIds));
  }, [readStoryIds]);

  useEffect(() => {
    localStorage.setItem('inkbay_unlocked_chapters', JSON.stringify(unlockedChapterIds));
  }, [unlockedChapterIds]);

  useEffect(() => {
    localStorage.setItem('inkbay_certs', JSON.stringify(certs));
  }, [certs]);

  useEffect(() => {
    localStorage.setItem('inkbay_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    document.documentElement.lang = settings.appLanguage;
  }, [settings.appLanguage]);

  const selectedStory = stories.find((s) => s.id === selectedStoryId) || null;
  const unreadCount = notifications.filter((n) => !n.read).length;
  const myReports = reports.filter((r) => myReportIds.includes(r.id));

  const pushTx = (
    type: TransactionRecord['type'],
    label: string,
    amountInk: number,
    extra?: { amountPi?: number; status?: TransactionRecord['status']; note?: string }
  ) => {
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        label,
        amountInk,
        amountPi: extra?.amountPi,
        status: extra?.status || 'Hoàn tất',
        note: extra?.note,
        timestamp: 'Vừa xong',
        reference: makeDemoReference(),
      },
      ...prev,
    ]);
  };

  const pushNotification = (title: string, detail: string) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title,
        detail,
        time: 'Vừa xong',
        read: false,
      },
      ...prev,
    ]);
  };

  useEffect(() => {
    const hasInvalidSettings = settingsRead.repairs.some(
      (repair) =>
        repair === 'INVALID_JSON' ||
        repair === 'INVALID_SETTINGS' ||
        repair === 'UNSUPPORTED_APP_LANGUAGE',
    );
    if (!hasInvalidSettings) return;

    console.warn('InkBay settings were repaired:', settingsRead.repairs);
    pushNotification(
      translate(settings.appLanguage, 'settings.repairedTitle'),
      translate(settings.appLanguage, 'settings.repairedDetail'),
    );
  }, []);

  const handleLoadSampleStories = () => {
    setStories(INITIAL_STORIES);
    pushNotification(
      'Đã đồng bộ 6 bộ truyện Web3 mẫu',
      'Kho truyện chữ và truyện tranh đa ngôn ngữ đã sẵn sàng trong mục Khám phá.'
    );
  };

  const refreshTestInkBalance = async (accessToken: string) => {
    setTestInkBalanceStatus('loading');
    try {
      const balance = await fetchTestInkBalance(accessToken);
      setTestInkBalance(balance);
      setTestInkBalanceStatus('ready');
    } catch {
      setTestInkBalanceStatus('error');
    }
  };

  const applyPaymentRecovery = async (
    accessToken: string,
    paymentId: string
  ): Promise<boolean> => {
    const recovery = await recoverPiPayment(accessToken, paymentId);
    if (recovery.status === 'pending') {
      setPendingPiPaymentId(paymentId);
      setDepositStatus('pending');
      setDepositMessage('Pi chưa xác nhận giao dịch. Số dư test-INK chưa được cộng.');
      return false;
    }

    setTestInkBalance(recovery.balance);
    setTestInkBalanceStatus('ready');
    setPendingPiPaymentId(null);
    setDepositStatus('completed');
    setDepositMessage('Giao dịch đã được máy chủ xác minh và ghi có test-INK.');
    return true;
  };

  const getDepositErrorMessage = (error: unknown) => {
    if (error instanceof PiPaymentsApiError && error.status === 401) {
      return 'Phiên Pi chưa được máy chủ xác thực. Hãy đăng nhập lại rồi thử tiếp.';
    }
    if (error instanceof PiPaymentsApiError && error.status !== undefined && error.status >= 500) {
      return 'Máy chủ thanh toán chưa sẵn sàng. Số dư test-INK chưa thay đổi.';
    }
    return error instanceof Error
      ? error.message
      : 'Không thể hoàn tất yêu cầu nạp. Số dư test-INK chưa thay đổi.';
  };

  const handleConnectPi = async () => {
    const incompletePaymentRef: { payment: PiPayment | null } = { payment: null };
    try {
      const auth = await authenticatePiUser((payment) => {
        incompletePaymentRef.payment = payment;
      }, ['username']);
      setUsername(auth.user.username);
      setPiAccessToken(auth.accessToken);
      setPiAuthScopes(['username']);
      await refreshTestInkBalance(auth.accessToken);
      pushNotification(
        'Đăng nhập Pi thành công',
        'Số dư Testnet đã được tải.'
      );

      const incompletePayment = incompletePaymentRef.payment;
      if (incompletePayment) {
        if (!incompletePayment.identifier) {
          setDepositStatus('error');
          setDepositMessage('Không lấy được mã giao dịch đang chờ để đối soát.');
          return;
        }
        setPendingPiPaymentId(incompletePayment.identifier);
        try {
          await applyPaymentRecovery(auth.accessToken, incompletePayment.identifier);
        } catch (error) {
          setDepositStatus('error');
          setDepositMessage(getDepositErrorMessage(error));
        }
      }
    } catch (error) {
      pushNotification(
        'Không thể đăng nhập Pi',
        error instanceof Error ? error.message : 'Không thể hoàn tất đăng nhập. Vui lòng thử lại.'
      );
    }
  };

  const handleDepositTestInk = async () => {
    if (depositStatus === 'starting' || depositStatus === 'awaiting_payment') return;

    setDepositStatus('starting');
    setDepositMessage('Đang kết nối Pi và chuẩn bị kiểm tra thanh toán Testnet.');
    let accessToken = piAccessToken;
    const incompletePaymentRef: { payment: PiPayment | null } = { payment: null };

    try {
      if (!accessToken || !piAuthScopes.includes('payments')) {
        const auth = await authenticatePiUser((payment) => {
          incompletePaymentRef.payment = payment;
        }, ['username', 'payments']);
        accessToken = auth.accessToken;
        setUsername(auth.user.username);
        setPiAccessToken(accessToken);
        setPiAuthScopes(['username', 'payments']);
      }

      if (!accessToken) {
        throw new Error('Pi chưa cấp phiên đăng nhập cho yêu cầu này.');
      }

      await refreshTestInkBalance(accessToken);
      const incompletePayment = incompletePaymentRef.payment;
      const unresolvedPaymentId = incompletePayment?.identifier || pendingPiPaymentId;
      if (incompletePayment && !incompletePayment.identifier) {
        throw new Error('Không lấy được mã giao dịch đang chờ để đối soát.');
      }
      if (unresolvedPaymentId) {
        setPendingPiPaymentId(unresolvedPaymentId);
        await applyPaymentRecovery(accessToken, unresolvedPaymentId);
        return;
      }

      const created = await createDepositIntent(accessToken);
      const pi = window.Pi;
      if (!pi) {
        throw new Error('Không thể kết nối Pi. Hãy mở lại ứng dụng bằng Pi Browser.');
      }

      const callbacks = createDepositPaymentCallbacks(accessToken, {
        onCompleted: (result) => {
          setTestInkBalance(result.balance);
          setTestInkBalanceStatus('ready');
          setPendingPiPaymentId(null);
          setDepositStatus('completed');
          setDepositMessage('Giao dịch đã được máy chủ xác minh và ghi có test-INK.');
          pushNotification(
            'Đã nạp test-INK',
            `Số dư test-INK đã được cập nhật từ backend: ${result.balance}.`
          );
        },
        onCancelled: () => {
          setPendingPiPaymentId(null);
          setDepositStatus('cancelled');
          setDepositMessage('Bạn đã hủy thanh toán. Số dư test-INK không thay đổi.');
        },
        onError: (error, payment) => {
          if (payment?.identifier) setPendingPiPaymentId(payment.identifier);
          setDepositStatus('error');
          setDepositMessage(getDepositErrorMessage(error));
        },
      });

      setDepositStatus('awaiting_payment');
      setDepositMessage('Hãy xác nhận thanh toán 1,01 Test-Pi trong Pi Browser.');
      pi.createPayment(getDepositPaymentData(created), callbacks);
    } catch (error) {
      setDepositStatus('error');
      setDepositMessage(getDepositErrorMessage(error));
    }
  };

  const handleUpdateProfile = (bio: string) => {
    setAuthorBio(bio);
  };

  const handleUpdateTheme = (theme: AppTheme) => {
    applyAppTheme(theme);
    localStorage.setItem(APP_THEME_STORAGE_KEY, theme);
    setAppTheme(theme);
  };

  const handleClaimFaucet = () => {
    setInkBalance((b) => b + 100);
    pushTx('faucet', 'Nhận INK thử nghiệm từ Faucet local', 100, {
      note: 'Faucet mô phỏng local',
    });
    pushNotification(
      '+100 INK thử nghiệm đã về ví',
      'Bạn vừa nhận 100 INK thử nghiệm để stake hoặc mở khóa chương bản quyền.'
    );
  };

  const handleStakeStory = (storyId: string, amount: number): boolean => {
    if (!STAKING_BACKEND_CONNECTED) {
      pushNotification('GATE_DISABLED', 'Stake chưa được kết nối với backend có thẩm quyền.');
      return false;
    }
    if (inkBalance < amount || amount <= 0) return false;
    const target = stories.find((s) => s.id === storyId);
    if (!target || (username && target.author === username)) return false;
    setInkBalance((b) => b - amount);
    setUserStakes((prev) => ({
      ...prev,
      [storyId]: (prev[storyId] || 0) + amount,
    }));
    pushTx('stake', `Stake hộ đạo "${target.title}"`, -amount);
    return true;
  };

  const handleUnstake = (storyId: string, amount: number) => {
    if (!STAKING_BACKEND_CONNECTED) {
      pushNotification('GATE_DISABLED', 'Rút stake cần kiểm tra kỳ hạn và trạng thái từ backend.');
      return;
    }
    const target = stories.find((s) => s.id === storyId);
    setUserStakes((prev) => {
      const next = { ...prev };
      delete next[storyId];
      return next;
    });
    setInkBalance((b) => b + amount);
    pushTx('unstake', `Rút stake từ "${target?.title || storyId}"`, amount);
  };

  const handleLockVault = (inkAmount: number): boolean => {
    if (inkBalance < inkAmount || inkAmount <= 0) return false;
    setInkBalance((b) => b - inkAmount);
    setVaultLockedInk((v) => v + inkAmount);
    pushTx('vault_lock', `Khóa ${inkAmount} INK vào Kho Vault`, -inkAmount);
    return true;
  };

  const handleRequestVaultUnlock = () => {
    if (vaultLockedInk <= 0) return;
    const amt = vaultLockedInk;
    setVaultLockedInk(0);
    setWaitlistUnlockInk((w) => w + amt);
    pushTx('vault_lock', `Đăng ký rút ${amt} INK khỏi Vault (Waitlist 30d)`, 0, {
      status: 'Đang chờ 30 ngày',
      note: 'Waitlist30DaysLogic đã ghi nhận chu kỳ mở khóa',
    });
  };

  const handleUnlockChapter = (storyId: string, chapter: StoryChapter): boolean => {
    const targetStory = stories.find((story) => story.id === storyId);
    if (targetStory?.lifecycleStatus === 'WIND_DOWN' && chapter.inkCost > 0) {
      pushNotification('WIND_DOWN', 'Không nhận bán mới trong thời gian kết thúc tác phẩm.');
      return false;
    }
    if (chapter.inkCost > 0 && !MARKET_POLICY_APPROVED) {
      pushNotification('GATE_DISABLED', 'Paid unlock chưa khả dụng khi market policy chưa được phê duyệt.');
      return false;
    }
    const hasActiveStake = (userStakes[storyId] || 0) > 0;
    const effectiveCost = hasActiveStake && BENEFICIARY_DISCOUNT_ENABLED
      ? Math.ceil(chapter.inkCost * 0.85)
      : chapter.inkCost;
    if (inkBalance < effectiveCost) return false;
    setInkBalance((b) => b - effectiveCost);
    setUnlockedChapterIds((prev) =>
      prev.includes(chapter.id) ? prev : [...prev, chapter.id]
    );
    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? {
              ...s,
              chapters: s.chapters.map((c) =>
                c.id === chapter.id ? { ...c, mintedCount: c.mintedCount + 1 } : c
              ),
            }
          : s
      )
    );
    pushTx(
      'unlock',
      `Mở khóa & đúc ấn ${chapter.title}${hasActiveStake ? ' (giảm 15% vì đang stake)' : ''}`,
      -effectiveCost
    );
    return true;
  };

  const handleTipAuthor = (story: Story, amount: number): boolean => {
    if (inkBalance < amount) return false;
    setInkBalance((b) => b - amount);
    pushTx('tip', `Tặng tác giả ${story.author} (${story.title})`, -amount);
    return true;
  };

  const handleToggleBookmark = (storyId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId]
    );
  };

  const handlePublishStory = (newStory: Story) => {
    if (!newStory.isDraft) {
      if (!MARKET_POLICY_APPROVED) {
        pushNotification('GATE_DISABLED', 'Market policy chưa được phê duyệt; chỉ có thể lưu bản nháp.');
        return;
      }
      if (inkBalance < 1000) {
        pushNotification('Không đủ INK ký quỹ', 'Xuất bản cần 1.000 INK ký quỹ trong 180 ngày.');
        return;
      }
      setInkBalance((b) => b - 1000);
      pushTx('publish', `Mô phỏng ký quỹ "${newStory.title}" (180 ngày)`, -1000, {
        status: 'Escrow',
        note: 'Ký quỹ bảo chứng bản quyền tác phẩm',
      });
    } else {
      pushTx('publish', `Lưu bản nháp "${newStory.title}"`, 0);
    }
    setStories((prev) => [newStory, ...prev]);
    pushNotification(
      newStory.isDraft ? 'Đã lưu bản nháp' : 'Xuất bản thành công',
      newStory.isDraft
        ? `Bản nháp "${newStory.title}" đã được lưu trong mục Sáng tác → Tác phẩm.`
        : `Tác phẩm "${newStory.title}" đã xuất hiện trên bảng Khám phá InkBay.`
    );
  };

  const handleUpdateStory = (storyId: string, patch: Partial<Story>) => {
    setStories((prev) => prev.map((s) => (s.id === storyId ? { ...s, ...patch } : s)));
  };

  const handleAddChapter = (
    storyId: string,
    chapter: StoryChapter,
    nextStatus?: Story['status']
  ) => {
    const targetStory = stories.find((story) => story.id === storyId);
    if (!targetStory) {
      pushNotification('Không tìm thấy tác phẩm', 'Không thể lưu chương vì tác phẩm không còn tồn tại.');
      return;
    }
    if (targetStory?.lifecycleStatus === 'WIND_DOWN' && !chapter.isDraft) {
      pushNotification('WIND_DOWN', 'Không thể phát hành chương mới trong thời gian kết thúc tác phẩm.');
      return;
    }
    if (!chapter.isDraft && !MARKET_POLICY_APPROVED) {
      pushNotification('GATE_DISABLED', 'Không thể phát hành chương khi market policy chưa được phê duyệt.');
      return;
    }
    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? {
              ...s,
              status: nextStatus || s.status,
              chapters: [...s.chapters, chapter],
            }
          : s
      )
    );
    pushTx('publish', chapter.isDraft ? `Lưu nháp ${chapter.title}` : `Đăng ${chapter.title}`, 0);
  };

  const handleRequestWindDown = (storyId: string) => {
    const target = stories.find((s) => s.id === storyId);
    if (!target) {
      pushNotification('Không tìm thấy tác phẩm', 'Không thể cập nhật lifecycle cho tác phẩm này.');
      return;
    }
    if (target.lifecycleStatus === 'WIND_DOWN') {
      pushNotification('WIND_DOWN', 'Tác phẩm đã ở trạng thái wind-down trong bản demo.');
      return;
    }
    setStories((prev) =>
      prev.map((story) =>
        story.id === storyId ? { ...story, lifecycleStatus: 'WIND_DOWN' } : story
      )
    );
    pushNotification(
      'Đã yêu cầu wind-down (demo)',
      `Tác phẩm "${target.title}" được giữ lại cùng chapter lineage, quyền đọc và hồ sơ liên quan. Việc đóng bán/settlement cần backend.`
    );
  };

  const handleUpdateChapter = (
    storyId: string,
    chapterId: string,
    patch: Partial<StoryChapter>
  ) => {
    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? {
              ...s,
              chapters: s.chapters.map((c) => (c.id === chapterId ? { ...c, ...patch } : c)),
            }
          : s
      )
    );
  };

  const handleAddComment = (storyId: string, content: string) => {
    const newComment: StoryComment = {
      id: `cmt-${Date.now()}`,
      storyId,
      author: username || 'DocGiaPi',
      roleTag: Object.values(userStakes).some((v) => v > 0) ? 'Hộ Đạo Giả' : undefined,
      content,
      timestamp: 'Vừa xong',
      likes: 0,
    };
    setComments((prev) => [newComment, ...prev]);
  };

  const handleLikeComment = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  const handleClaimTranslationJob = (jobId: string) => {
    setTranslationJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, status: 'Đang dịch', translatorName: username || 'Bạn (Sandbox)' }
          : j
      )
    );
  };

  const handleSubmitTranslationJob = (
    jobId: string,
    translatedText: string,
    aiAssisted: boolean
  ) => {
    setTranslationJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, status: 'Chờ duyệt', draftTranslation: translatedText, aiAssisted }
          : j
      )
    );
  };

  const handleCreateTranslationJob = (
    storyId: string,
    storyTitle: string,
    sourceLang: ContentLanguageCode,
    targetLang: ContentLanguageCode,
    bountyInk: number,
    chapterTitle: string,
    sourceExcerpt: string
  ) => {
    const newJob: TranslationJob = {
      id: `job-${Date.now()}`,
      storyId,
      storyTitle,
      chapterNumber: 1,
      chapterTitle,
      sourceLang,
      targetLang,
      bountyInk,
      wordCount: Math.max(120, sourceExcerpt.trim().split(/\s+/).length * 4),
      status: 'Mở nhận',
      sourceExcerpt,
    };
    setTranslationJobs((prev) => [newJob, ...prev]);
    pushNotification(
      'Đã đăng tin tuyển dịch giả',
      `${storyTitle} (${sourceLang} → ${targetLang}) · chia sẻ ${bountyInk} INK.`
    );
  };

  const handleApproveTranslationJob = (jobId: string) => {
    const job = translationJobs.find((j) => j.id === jobId);
    setTranslationJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: 'Đã nghiệm thu' } : j))
    );
    if (job) {
      setInkBalance((b) => b + job.bountyInk);
      pushTx('translation', `Nghiệm thu bản dịch ${job.targetLang} (${job.storyTitle})`, job.bountyInk);
    }
  };

  const handleCreateReport = (
    storyTitle: string,
    targetType: ViolationReport['targetType'],
    category: ViolationReport['category'],
    reason: string,
    lane: ModerationLane
  ) => {
    const id = `rep-${Date.now()}`;
    const newRep: ViolationReport = {
      id,
      storyTitle,
      targetType,
      lane,
      category,
      reporter: username || 'DocGiaPi',
      reporterCount: 0,
      reason,
      status: 'Chờ thẩm định',
      votesForPenalty: 0,
      votesAgainst: 0,
      penaltyInk: 0,
      createdAt: 'Vừa xong',
    };
    setReports((prev) => [newRep, ...prev]);
    setMyReportIds((prev) => [id, ...prev]);
    pushNotification(
      'Đã thêm hồ sơ mô phỏng',
      `Báo cáo về "${storyTitle}" chỉ được lưu local; chưa gửi tới hệ thống kiểm duyệt.`
    );
  };

  const handleRedeemInvite = (code: string): boolean => {
    if (inviteRedeemed || code.length < 4) return false;
    setInviteRedeemed(true);
    localStorage.setItem('inkbay_invite_redeemed', 'true');
    pushTx('reward', `Liên kết mã mời ${code.toUpperCase()}`, 0, {
      note: 'Mã demo local. Referral 1% là bucket trong split direct paid unlock đủ điều kiện; earning window 12 tháng UTC, hold 30 ngày mỗi unlock.',
    });
    return true;
  };

  const handleResetLocalData = () => {
    localStorage.clear();
    setUsername(null);
    setPiAccessToken(null);
    setAuthorBio('Tác giả trên InkBay.');
    setInkBalance(0);
    setPiBalance(25);
    setVaultLockedInk(0);
    setWaitlistUnlockInk(0);
    setStories(INITIAL_STORIES);
    setUserStakes({});
    setBookmarkedIds([]);
    setReadStoryIds([]);
    setUnlockedChapterIds([]);
    setCerts(INITIAL_CERTIFICATIONS);
    setSettings(DEFAULT_APP_SETTINGS);
    setInviteRedeemed(false);
    pushNotification('Đã khôi phục dữ liệu mặc định', 'Toàn bộ sổ cái thử nghiệm đã được làm mới.');
  };

  return (
    <I18nProvider language={settings.appLanguage}>
      <div className="inkbay-app-shell parchment-canvas relative flex min-h-screen w-full flex-col">
      <EnvironmentBanner />
      {/* SVG brush & paper grain filters */}
      <InkSvgFilters />
      {/* Ink-wash mountain, pine & stream landscape backdrop (Ảnh 1) */}
      <InkMountainBackdrop />

      <svg
        className="paper-grain-overlay pointer-events-none fixed inset-0 z-0 h-full w-full opacity-45"
        aria-hidden="true"
      >
        <rect width="100%" height="100%" filter="url(#paperGrain)" />
      </svg>

      {activeTab === 'kham_pha' && (
        <HeaderBar
          inkBalance={inkBalance}
          unreadCount={unreadCount}
          onOpenWallet={() => setActiveTab('vi')}
          onOpenNotifications={() => setShowNotifications(true)}
          onLogoClick={() => setActiveTab('kham_pha')}
        />
      )}

      {/* Main Content Area */}
      <main className="inkbay-main-content relative z-10 flex-1">
        {activeTab === 'kham_pha' && (
          <DiscoverView
            username={username}
            stories={stories}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            formatFilter={formatFilter}
            onFormatChange={setFormatFilter}
            genreFilter={genreFilter}
            onGenreChange={setGenreFilter}
            languageFilter={languageFilter}
            onLanguageChange={setLanguageFilter}
            onSelectStory={(story) => setSelectedStoryId(story.id)}
            onOpenStakeLeaderboard={() => setShowStakeLeaderboard(true)}
            onConnectPi={handleConnectPi}
            userStakes={userStakes}
          />
        )}

        {activeTab === 'tu_sach' && (
          <BookshelfView
            username={username}
            stories={stories}
            bookmarkedIds={bookmarkedIds}
            unlockedChapterIds={unlockedChapterIds}
            userStakes={userStakes}
            readStoryIds={readStoryIds}
            onSelectStory={(story) => setSelectedStoryId(story.id)}
            onGoExplore={() => setActiveTab('kham_pha')}
          />
        )}

        {activeTab === 'sang_tac' && (
          <StudioViews
            username={username}
            inkBalance={inkBalance}
            stories={stories}
            certs={certs}
            translationJobs={translationJobs}
            myReports={myReports}
            comments={comments}
            initialSubModeHint={studioSubModeHint}
            onConsumeSubModeHint={() => setStudioSubModeHint('default')}
            onPublishStory={handlePublishStory}
            onUpdateStory={handleUpdateStory}
            onRequestWindDown={handleRequestWindDown}
            onAddChapter={handleAddChapter}
            onUpdateChapter={handleUpdateChapter}
            onAddComment={handleAddComment}
            onCreateTranslationJob={handleCreateTranslationJob}
            onClaimTranslationJob={handleClaimTranslationJob}
            onSubmitTranslationJob={handleSubmitTranslationJob}
            onApproveTranslationJob={handleApproveTranslationJob}
            onSubmitNewReport={handleCreateReport}
          />
        )}

        {activeTab === 'vi' && (
          <WalletViews
            username={username}
            inkBalance={inkBalance}
            piBalance={piBalance}
            testInkBalance={testInkBalance}
            testInkBalanceStatus={testInkBalanceStatus}
            depositStatus={depositStatus}
            depositMessage={depositMessage}
            depositBusy={depositStatus === 'starting' || depositStatus === 'awaiting_payment'}
            pendingPiPaymentId={pendingPiPaymentId}
            vaultLockedInk={vaultLockedInk}
            waitlistUnlockInk={waitlistUnlockInk}
            waitlistDaysRemaining={waitlistUnlockInk > 0 ? 29 : 0}
            stories={stories}
            certs={certs}
            translationJobs={translationJobs}
            reports={reports}
            nativeLanguage={null}
            userStakes={userStakes}
            transactions={transactions}
            onConnectPi={handleConnectPi}
            onDepositTestInk={() => void handleDepositTestInk()}
            onClaimFaucet={handleClaimFaucet}
            onUnstake={handleUnstake}
            onLockVault={handleLockVault}
            onRequestVaultUnlock={handleRequestVaultUnlock}
            onGoToStudio={() => {
              setStudioSubModeHint('default');
              setActiveTab('sang_tac');
            }}
            onGoToTranslatorCenter={() => {
              setStudioSubModeHint('translator_center');
              setActiveTab('sang_tac');
            }}
            onGoToReports={() => {
              setProfileSubScreenHint('reports');
              setActiveTab('ho_so');
            }}
            onGoToAssessment={() => {
              setProfileSubScreenHint('assessment');
              setActiveTab('ho_so');
            }}
          />
        )}

        {activeTab === 'ho_so' && (
          <ProfileView
            username={username}
            authorBio={authorBio}
            inkBalance={inkBalance}
            followedAuthorsCount={bookmarkedIds.length}
            readingCount={readStoryIds.length}
            streakDays={readStoryIds.length > 0 ? 1 : 0}
            certs={certs}
            translationJobs={translationJobs}
            reports={reports}
            settings={settings}
            theme={appTheme}
            onUpdateTheme={handleUpdateTheme}
            initialSubScreen={profileSubScreenHint}
            onConsumeSubScreenHint={() => setProfileSubScreenHint('main')}
            onConnectPi={handleConnectPi}
            onDisconnectPi={() => {
              setUsername(null);
              setPiAccessToken(null);
            }}
            onUpdateProfile={handleUpdateProfile}
            onGoToTab={(tab) => setActiveTab(tab)}
            onCreateReport={handleCreateReport}
            onRedeemInvite={handleRedeemInvite}
            onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
            onResetLocalData={handleResetLocalData}
          />
        )}
      </main>

      {/* Bottom Wooden Scroll Navigation Bar */}
      <BottomScrollNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Story Detail, Reader, Comic Reader, Chat, Origin & Staking Modal */}
      {selectedStory && (
        <StoryReaderModal
          story={selectedStory}
          allStories={stories}
          username={username}
          inkBalance={inkBalance}
          userStake={userStakes[selectedStory.id] || 0}
          isBookmarked={bookmarkedIds.includes(selectedStory.id)}
          unlockedChapterIds={unlockedChapterIds}
          comments={comments.filter((c) => c.storyId === selectedStory.id)}
          showAiWarningSetting={settings.showAiTranslationWarning}
          defaultComicMode={settings.comicMode}
          defaultNovelTheme={settings.novelTheme}
          defaultNovelFontSize={settings.novelFontSize}
          defaultNovelLineHeight={settings.novelLineHeight}
          comicAntiCopyWatermark={settings.comicAntiCopyWatermark}
          onClose={() => setSelectedStoryId(null)}
          onSelectOtherStory={(story) => setSelectedStoryId(story.id)}
          onToggleBookmark={handleToggleBookmark}
          onStakeStory={handleStakeStory}
          onUnlockChapter={handleUnlockChapter}
          onTipAuthor={handleTipAuthor}
          onAddComment={handleAddComment}
          onLikeComment={handleLikeComment}
          onGoToWallet={() => {
            setSelectedStoryId(null);
            setActiveTab('vi');
          }}
        />
      )}

      {/* Top Stake Leaderboard Modal */}
      {showStakeLeaderboard && (
        <StakeLeaderboardModal
          stories={stories}
          userStakes={userStakes}
          inkBalance={inkBalance}
          onClose={() => setShowStakeLeaderboard(false)}
          onSelectStory={(story) => setSelectedStoryId(story.id)}
          onQuickStake={handleStakeStory}
          onLoadSampleStories={handleLoadSampleStories}
        />
      )}

      {/* Notifications Drawer */}
      {showNotifications && (
        <NotificationsDrawer
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
        />
      )}
      </div>
    </I18nProvider>
  );
}
