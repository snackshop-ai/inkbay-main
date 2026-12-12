import React from 'react';
import { Bell, CheckCheck, X } from 'lucide-react';
import { NotificationItem } from '../types';
import { useI18n } from '../i18n';
import { ParchmentScrollBox } from './ParchmentUI';

interface NotificationsDrawerProps {
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  notifications,
  onClose,
  onMarkAllRead,
}) => {
  const { t } = useI18n();

  return (
    <div
      className="bottom-nav-safe-overlay fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-start sm:justify-end sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t('profile.notifications')}
    >
      <div className="bottom-nav-safe-panel-compact parchment-canvas flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border-2 border-[var(--inkwash-2a241e,var(--theme-border))] shadow-2xl sm:mt-14 sm:rounded-lg">
        <div className="flex items-center justify-between border-b border-[var(--inkwash-2a241e,var(--theme-border))]/20 px-4 py-3">
          <div className="flex items-center gap-2">
            <Bell className="h-4.5 w-4.5 text-[var(--inkwash-1e1b18,var(--theme-text-primary))]" />
            <h2 className="font-serif-literary text-[17px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              {t('profile.notifications')}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--inkwash-8e1711,var(--theme-danger))] hover:underline cursor-pointer"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              <span>{t('notifications.markAllRead')}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--inkwash-1e1b18,var(--theme-bg-surface-strong))]/10 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto p-4">
          {notifications.length === 0 && (
            <p className="py-6 text-center text-[13px] text-[var(--theme-warning)]">
              {t('notifications.empty')}
            </p>
          )}
          {notifications.map((item) => {
            const seededContent =
              item.id === 'n1'
                ? {
                    title: t('notifications.seedWelcomeTitle'),
                    detail: t('notifications.seedWelcomeDetail'),
                  }
                : item.id === 'n2'
                  ? {
                      title: t('notifications.seedSandboxTitle'),
                      detail: t('notifications.seedSandboxDetail'),
                    }
                  : item;
            const time =
              item.time === 'Hôm nay'
                ? t('common.today')
                : item.time === 'Vừa xong'
                  ? t('common.justNow')
                  : item.time;

            return (
              <ParchmentScrollBox
                key={item.id}
                className={`p-3 ${item.read ? 'opacity-80' : 'border-[var(--inkwash-8e1711,var(--theme-border-accent))]'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-serif-literary text-[14.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    {seededContent.title}
                  </p>
                  <span className="shrink-0 text-[11px] text-[var(--inkwash-6d6253,var(--theme-text-muted))]">{time}</span>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--inkwash-3a332b,var(--theme-text-secondary))]">
                  {seededContent.detail}
                </p>
              </ParchmentScrollBox>
            );
          })}
        </div>
      </div>
    </div>
  );
};
