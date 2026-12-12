import React, { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { ContentLanguageCode, Story, StoryFormat } from '../types';
import { WORLD_LANGUAGES } from '../data/ecosystemData';
import { useI18n } from '../i18n';
import {
  DryBrushScrollBorder,
  InkBrushButton,
  ParchmentScrollBox,
  SegmentedInkTrack,
  SoftCreamCard,
  StoryCoverArt,
  VermilionSealButton,
} from './ParchmentUI';

interface BookshelfViewProps {
  username: string | null;
  stories: Story[];
  bookmarkedIds: string[];
  unlockedChapterIds: string[];
  userStakes: Record<string, number>;
  readStoryIds: string[];
  onSelectStory: (story: Story) => void;
  onGoExplore: () => void;
}

export const BookshelfView: React.FC<BookshelfViewProps> = ({
  username,
  stories,
  bookmarkedIds,
  unlockedChapterIds,
  userStakes,
  readStoryIds,
  onSelectStory,
  onGoExplore,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subTab, setSubTab] = useState<'saved' | 'reading' | 'staked' | 'mine'>('saved');
  const [formatFilter, setFormatFilter] = useState<'all' | StoryFormat>('all');
  const [langFilter, setLangFilter] = useState<'all' | ContentLanguageCode>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'title' | 'staked'>('recent');
  const { language, t, formatNumber } = useI18n();

  const savedStories = stories.filter((s) => bookmarkedIds.includes(s.id));
  const readingStories = stories.filter((s) => readStoryIds.includes(s.id));
  const stakedStories = stories.filter((s) => (userStakes[s.id] || 0) > 0);
  const myWorks = stories.filter(
    (s) => s.id.startsWith('custom-') || (username && s.author === username)
  );

  const unlockedInkTotal = stories.reduce((sum, s) => {
    const chSum = s.chapters
      .filter((c) => unlockedChapterIds.includes(c.id))
      .reduce((acc, c) => acc + c.inkCost, 0);
    return sum + chSum;
  }, 0);
  const totalUserStaked = Object.values(userStakes).reduce((acc, v) => acc + v, 0);

  const baseList = {
    saved: savedStories,
    reading: readingStories,
    staked: stakedStories,
    mine: myWorks,
  }[subTab];

  const filteredList = baseList
    .filter((s) => {
      if (formatFilter !== 'all' && s.format !== formatFilter) return false;
      if (
        langFilter !== 'all' &&
        s.originalLanguage !== langFilter &&
        !s.targetLanguages.includes(langFilter)
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        if (!s.title.toLowerCase().includes(q) && !s.author.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return new Intl.Collator(language).compare(a.title, b.title);
      if (sortBy === 'staked') return b.stakedInk - a.stakedInk;
      return 0;
    });

  const sectionLabel = {
    saved: t('bookshelf.saved'),
    reading: t('bookshelf.reading'),
    staked: t('bookshelf.staked'),
    mine: t('bookshelf.mine'),
  }[subTab];

  const lastReadStory = readingStories[0] || null;

  const handleClearFilters = () => {
    setSearchQuery('');
    setFormatFilter('all');
    setLangFilter('all');
    setSortBy('recent');
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-4xl space-y-3.5 px-4 pt-2 pb-28 sm:px-8">
      {/* Page Title */}
      <h1 className="font-serif-literary text-[26px] font-bold tracking-tight text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
        {t('bookshelf.title')}
      </h1>

      {/* Aged Dry-Brush Search Bar */}
      <div className="relative flex min-h-[44px] items-center rounded-full px-4">
        <DryBrushScrollBorder mode="search" />
        <Search className="relative z-10 mr-2.5 h-4.5 w-4.5 shrink-0 text-[var(--inkwash-2b251f,var(--theme-text-primary))]" aria-hidden="true" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('discover.searchPlaceholder')}
          aria-label={t('discover.searchPlaceholder')}
          className="font-serif-literary relative z-10 w-full bg-transparent py-2 text-[14.5px] text-[var(--inkwash-1c1916,var(--theme-text-primary))] placeholder-[var(--inkwash-4e463c,var(--theme-text-primary))] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label={t('common.clear')}
            className="relative z-10 ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--inkwash-3f382f,var(--theme-text-primary))] hover:bg-[var(--inkwash-1e1b18,var(--theme-bg-surface-strong))]/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 3-Column KPI Summary Card */}
      <SoftCreamCard className="grid grid-cols-3 divide-x divide-[var(--inkwash-cbb793,var(--theme-border))]/70 py-3 text-center">
        <div className="px-2">
          <p className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
            {formatNumber(savedStories.length)}
          </p>
          <p className="mt-0.5 text-[12px] text-[var(--inkwash-4e463c,var(--theme-warning))]">
            {t('bookshelf.savedCount', { count: formatNumber(savedStories.length) })}
          </p>
        </div>
        <div className="px-2">
          <p className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-a41d17,var(--theme-danger))]">
            {formatNumber(unlockedInkTotal)} INK
          </p>
          <p className="mt-0.5 text-[12px] text-[var(--inkwash-4e463c,var(--theme-warning))]">{t('bookshelf.unlocked')}</p>
        </div>
        <div className="px-2">
          <p className="font-mono-web3 text-[16px] font-semibold text-[var(--inkwash-1b704a,var(--theme-success))]">
            {formatNumber(totalUserStaked)} INK
          </p>
          <p className="mt-0.5 text-[12px] text-[var(--inkwash-4e463c,var(--theme-warning))]">{t('bookshelf.youStaked')}</p>
        </div>
      </SoftCreamCard>

      {/* Reading Shortcut Prompt Card */}
      <SoftCreamCard className="space-y-2.5 p-4">
        {lastReadStory ? (
          <>
            <h2 className="font-serif-literary text-[17px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              {t('bookshelf.continueTitle', { title: lastReadStory.title })}
            </h2>
            <p className="text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              {lastReadStory.author} ·{' '}
              {t('bookshelf.chapterReady', {
                count: formatNumber(lastReadStory.chapters.length),
              })}
            </p>
            <div>
              <VermilionSealButton
                onClick={() => onSelectStory(lastReadStory)}
                className="!min-h-[36px] !px-5 !py-1.5 !text-[13px]"
              >
                {t('bookshelf.continue')}
              </VermilionSealButton>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-serif-literary text-[17px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              {t('bookshelf.readyTitle')}
            </h2>
            <p className="text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              {t('bookshelf.progress')}
            </p>
            <div>
              <VermilionSealButton
                onClick={onGoExplore}
                className="!min-h-[36px] !px-5 !py-1.5 !text-[13px]"
              >
                {t('bookshelf.explore')}
              </VermilionSealButton>
            </div>
          </>
        )}
      </SoftCreamCard>

      {/* Segmented Track Tabs */}
      <SegmentedInkTrack
        tabs={[
          { key: 'saved', label: `${t('bookshelf.saved')} · ${formatNumber(savedStories.length)}` },
          { key: 'reading', label: `${t('bookshelf.reading')} · ${formatNumber(readingStories.length)}` },
          { key: 'staked', label: `${t('bookshelf.staked')} · ${formatNumber(stakedStories.length)}` },
          { key: 'mine', label: `${t('bookshelf.mine')} · ${formatNumber(myWorks.length)}` },
        ]}
        activeKey={subTab}
        onChange={(k) => setSubTab(k as typeof subTab)}
      />

      {/* BỘ LỌC ĐỊNH DẠNG */}
      <section className="space-y-2 pt-0.5">
        <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--inkwash-9c1811,var(--theme-danger))]">
          {t('bookshelf.formatFilter')}
        </p>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
          <InkBrushButton
            active={formatFilter === 'all'}
            onClick={() => setFormatFilter('all')}
            className="w-full"
          >
            {t('common.all')}
          </InkBrushButton>
          <InkBrushButton
            active={formatFilter === 'truyen_chu'}
            onClick={() => setFormatFilter('truyen_chu')}
            shapeSeed={0}
            className="w-full"
          >
            {t('content.novel')}
          </InkBrushButton>
          <InkBrushButton
            active={formatFilter === 'truyen_tranh'}
            onClick={() => setFormatFilter('truyen_tranh')}
            shapeSeed={1}
            className="w-full"
          >
            {t('content.comic')}
          </InkBrushButton>
        </div>

        {/* 2 Compact Rounded Select Dropdowns */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div className="relative">
            <select
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value as 'all' | ContentLanguageCode)}
              aria-label={t('bookshelf.filterLanguage')}
              className="ink-choice-field w-full appearance-none rounded-full border border-[var(--inkwash-cbb793,var(--theme-border))] bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))]/95 py-2 pr-8 pl-3.5 text-[13px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))] focus:outline-none focus:ring-2 focus:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer"
            >
              <option value="all">{t('content.allLanguages')}</option>
              {WORLD_LANGUAGES.map((languageOption) => (
                <option key={languageOption.code} value={languageOption.code}>
                  {languageOption.native}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[var(--inkwash-4e463c,var(--theme-text-primary))]" />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label={t('common.sort')}
              className="ink-choice-field w-full appearance-none rounded-full border border-[var(--inkwash-cbb793,var(--theme-border))] bg-[var(--inkwash-f7efde,var(--theme-bg-surface-raised))]/95 py-2 pr-8 pl-3.5 text-[13px] font-medium text-[var(--inkwash-1e1b18,var(--theme-text-primary))] focus:outline-none focus:ring-2 focus:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer"
            >
              <option value="recent">{t('common.recentRead')}</option>
              <option value="title">{t('common.titleAZ')}</option>
              <option value="staked">{t('common.mostStaked')}</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[var(--inkwash-4e463c,var(--theme-text-primary))]" />
          </div>
        </div>
      </section>

      {/* Active Tab List */}
      <section className="space-y-2.5 pt-1">
        <h2 className="font-serif-literary text-[20px] font-semibold text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
          {sectionLabel}
        </h2>

        {filteredList.length === 0 ? (
          <SoftCreamCard className="space-y-2.5 p-4">
            <h3 className="font-serif-literary text-[17px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
              {subTab === 'saved'
                ? t('bookshelf.noSaved')
                : subTab === 'reading'
                  ? t('bookshelf.noReading')
                  : subTab === 'staked'
                    ? t('bookshelf.noStaked')
                    : t('bookshelf.noWorks')}
            </h3>
            <p className="text-[13px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
              {subTab === 'saved' ? t('bookshelf.saveTip') : t('bookshelf.emptyTip')}
            </p>
            <div>
              <VermilionSealButton
                onClick={handleClearFilters}
                className="!min-h-[36px] !px-5 !py-1.5 !text-[13px]"
              >
                {t('common.clearFilters')}
              </VermilionSealButton>
            </div>
          </SoftCreamCard>
        ) : (
          <div className="grid grid-cols-3 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
            {filteredList.map((story) => (
              <ParchmentScrollBox
                key={story.id}
                onClick={() => onSelectStory(story)}
                className="flex min-w-0 flex-col gap-2 p-2 md:flex-row md:items-center md:gap-3.5 md:p-3"
              >
                <div className="w-full shrink-0 md:w-14">
                  <StoryCoverArt
                    variant={story.coverVariant}
                    sealText={story.sealText}
                    title={story.title}
                    format={story.format}
                    customCoverUrl={story.customCoverUrl}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3
                    title={story.title}
                    className="font-serif-literary line-clamp-2 text-[12px] leading-tight font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))] md:truncate md:text-[16px]"
                  >
                    {story.title}
                  </h3>
                  <p className="mt-0.5 truncate text-[10px] text-[var(--inkwash-4e463c,var(--theme-text-primary))] md:text-[12.5px]">
                    {story.author} · {formatNumber(story.chapters.length)}
                  </p>
                  <p className="theme-stake-badge font-mono-web3 mt-1 truncate text-[10px] font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))] md:text-[12px]">
                    {formatNumber(story.stakedInk + (userStakes[story.id] || 0))} INK
                  </p>
                </div>
              </ParchmentScrollBox>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
