import React from 'react';
import { Trophy } from 'lucide-react';
import { Story } from '../types';
import { useI18n } from '../i18n';
import {
  ParchmentModalShell,
  ParchmentScrollBox,
  StoryCoverArt,
  VermilionSealButton,
} from './ParchmentUI';

interface StakeLeaderboardModalProps {
  stories: Story[];
  userStakes: Record<string, number>;
  inkBalance: number;
  onClose: () => void;
  onSelectStory: (story: Story) => void;
  onQuickStake: (storyId: string, amount: number) => boolean;
  onLoadSampleStories: () => void;
}

export const StakeLeaderboardModal: React.FC<StakeLeaderboardModalProps> = ({
  stories,
  userStakes,
  inkBalance,
  onClose,
  onSelectStory,
  onQuickStake,
  onLoadSampleStories,
}) => {
  const { t, formatNumber } = useI18n();
  const ranked = [...stories].sort(
    (a, b) =>
      b.stakedInk + (userStakes[b.id] || 0) - (a.stakedInk + (userStakes[a.id] || 0))
  );

  return (
    <ParchmentModalShell
      title={t('leaderboard.title')}
      subtitle={`${t('leaderboard.available', { amount: formatNumber(inkBalance) })} · ${t('leaderboard.subtitle')}`}
      onClose={onClose}
      headerRight={<Trophy className="h-5 w-5 text-[var(--inkwash-9a7736,var(--theme-warning))]" />}
    >
      <div className="space-y-2.5">
        {ranked.length === 0 ? (
          <ParchmentScrollBox className="space-y-3 p-4">
            <p className="text-[14px] text-[var(--inkwash-231f1a,var(--theme-text-primary))]">
              {t('leaderboard.empty')}
            </p>
            <VermilionSealButton onClick={onLoadSampleStories}>
              {t('leaderboard.loadSamples')}
            </VermilionSealButton>
          </ParchmentScrollBox>
        ) : (
          ranked.map((story, idx) => {
            const myStake = userStakes[story.id] || 0;
            const total = story.stakedInk + myStake;
            return (
              <ParchmentScrollBox
                key={story.id}
                className="flex items-center justify-between gap-3 p-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectStory(story);
                  }}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                >
                  <span className="font-mono-web3 w-7 shrink-0 text-[15px] font-bold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                    #{idx + 1}
                  </span>
                  <div className="w-11 shrink-0">
                    <StoryCoverArt
                      variant={story.coverVariant}
                      sealText={story.sealText}
                      title={story.title}
                      format={story.format}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif-literary truncate text-[15px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {story.title}
                    </p>
                    <p className="text-[12px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {story.author} · {t('leaderboard.discount')}
                      {myStake > 0
                        ? ` · ${t('leaderboard.yours', { amount: formatNumber(myStake) })}`
                        : ''}
                    </p>
                  </div>
                </button>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="theme-stake-badge font-mono-web3 text-[13px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                    {formatNumber(total)} INK
                  </span>
                  <VermilionSealButton
                    onClick={() => onQuickStake(story.id, 25)}
                    className="!min-h-[32px] !px-3 !py-1 !text-[11.5px]"
                  >
                    +25 INK
                  </VermilionSealButton>
                </div>
              </ParchmentScrollBox>
            );
          })
        )}
      </div>
    </ParchmentModalShell>
  );
};
