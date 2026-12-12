import { useI18n } from '../i18n';

export default function EnvironmentBanner() {
  const { t } = useI18n();

  return (
    <aside
      role="status"
      aria-live="polite"
      className="inkbay-environment-banner theme-environment-banner sticky top-0 z-50 border-b border-[var(--inkwash-8f6e3c,var(--theme-border-accent))] bg-[var(--inkwash-f3e8d2,var(--theme-bg-surface-raised))] px-3 pb-2 text-center text-sm text-[var(--inkwash-3d3021,var(--theme-warning))]"
    >
      <strong className="mr-1">{t('environment.preview')}</strong>
      <span>{t('environment.notice')}</span>
    </aside>
  );
}
