import React from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
import { ContentLanguageCode, Story, StoryFormat, StoryGenre } from '../types';
import { WORLD_LANGUAGES } from '../data/ecosystemData';
import { useI18n, type MessageKey } from '../i18n';
import {
  DryBrushScrollBorder,
  InkBrushButton,
  ParchmentScrollBox,
  StoryCoverArt,
} from './ParchmentUI';

interface DiscoverViewProps {
  username: string | null;
  stories: Story[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  formatFilter: 'all' | StoryFormat;
  onFormatChange: (f: 'all' | StoryFormat) => void;
  genreFilter: 'all' | StoryGenre;
  onGenreChange: (g: 'all' | StoryGenre) => void;
  languageFilter: 'all' | ContentLanguageCode;
  onLanguageChange: (l: 'all' | ContentLanguageCode) => void;
  onSelectStory: (story: Story) => void;
  onOpenStakeLeaderboard: () => void;
  onConnectPi: () => void;
  userStakes: Record<string, number>;
}

const GENRE_OPTIONS: { value: 'all' | StoryGenre; labelKey: MessageKey }[] = [
  { value: 'all', labelKey: 'content.allGenres' },
  { value: 'Tiên Hiệp / Huyền Huyễn', labelKey: 'genre.xianxia' },
  { value: 'Ngôn Tình / Lãng Mạn', labelKey: 'genre.romance' },
  { value: 'Hành Động / Phiêu Lưu', labelKey: 'genre.action' },
  { value: 'Đô Thị / Đời Thường', labelKey: 'genre.urban' },
  { value: 'Trinh Thám / Kinh Dị', labelKey: 'genre.mystery' },
  { value: 'Khoa Huyễn / Hệ Thống', labelKey: 'genre.scifi' },
  { value: 'Lịch Sử / Kiếm Hiệp', labelKey: 'genre.history' },
  { value: 'Hài Hước / Đời Vui', labelKey: 'genre.comedy' },
];

const GENRE_LABELS: Record<StoryGenre, MessageKey> = {
  'Tiên Hiệp / Huyền Huyễn': 'genre.xianxia',
  'Ngôn Tình / Lãng Mạn': 'genre.romance',
  'Hành Động / Phiêu Lưu': 'genre.action',
  'Đô Thị / Đời Thường': 'genre.urban',
  'Trinh Thám / Kinh Dị': 'genre.mystery',
  'Khoa Huyễn / Hệ Thống': 'genre.scifi',
  'Lịch Sử / Kiếm Hiệp': 'genre.history',
  'Hài Hước / Đời Vui': 'genre.comedy',
};

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  username,
  stories,
  searchQuery,
  onSearchChange,
  formatFilter,
  onFormatChange,
  genreFilter,
  onGenreChange,
  languageFilter,
  onLanguageChange,
  onSelectStory,
  onOpenStakeLeaderboard,
  onConnectPi,
  userStakes,
}) => {
  const { t, formatNumber } = useI18n();
  const languageOptions = [
    { value: 'all' as const, label: t('content.allLanguages') },
    ...WORLD_LANGUAGES.map((language) => ({
      value: language.code,
      label: language.native,
    })),
  ];
  const getOriginLanguage = (story: Story) =>
    WORLD_LANGUAGES.find((language) => language.code === story.originalLanguage)?.native ??
    story.originalLanguage.toUpperCase();
  const getTranslationCount = (story: Story) => story.targetLanguages.length;
  const getGenreLabel = (genre: StoryGenre) => t(GENRE_LABELS[genre]);
  const getBoostScore = (story: Story, userStake = 0) =>
    (story.stakedInk + userStake) * 2;

  const filteredStories = stories.filter((story) => {
    if (formatFilter !== 'all' && story.format !== formatFilter) return false;
    if (genreFilter !== 'all' && story.genre !== genreFilter) return false;
    if (
      languageFilter !== 'all' &&
      story.originalLanguage !== languageFilter &&
      !story.targetLanguages.includes(languageFilter)
    ) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const matchTitle = story.title.toLowerCase().includes(q);
      const matchAuthor = story.author.toLowerCase().includes(q);
      if (!matchTitle && !matchAuthor) return false;
    }
    return true;
  });

  const topStakedStories = [...filteredStories]
    .sort((a, b) => b.stakedInk + (userStakes[b.id] || 0) - (a.stakedInk + (userStakes[a.id] || 0)))
    .slice(0, 3);

  const mostReadStories = [...filteredStories]
    .sort((a, b) => b.reads - a.reads)
    .slice(0, 3);

  return (
    <div className="bamboo-discover relative z-10 mx-auto w-full max-w-4xl px-4 pb-24 sm:px-8">
      {/* Greeting Header matching screenshot exact typography & no underline */}
      <section className="mt-3 sm:mt-4">
        <h1 className="font-serif-literary text-[22px] font-semibold tracking-tight text-[var(--inkwash-1c1916,var(--theme-text-primary))] sm:text-[25px]">
          {t('discover.greeting')}{' '}
          {username ? (
            <span className="text-[var(--inkwash-8e1711,var(--theme-danger))]">@{username}</span>
          ) : (
            <button
              type="button"
              onClick={onConnectPi}
              className="text-left transition-colors hover:text-[var(--inkwash-8e1711,var(--theme-danger))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer"
            >
              {t('auth.loginPi')}
            </button>
          )}
        </h1>
        <p className="font-serif-literary mt-0.5 text-[14px] text-[var(--inkwash-2b251f,var(--theme-text-primary))] sm:text-[15px]">
          {t('discover.readPrompt')}
        </p>
      </section>

      {/* Hand-brushed rounded-pill aged scroll Search Bar */}
      <section className="autumn-peach-search mediterranean-search bamboo-search mt-3.5">
        <div className="relative flex min-h-[46px] items-center rounded-full px-4 transition-shadow focus-within:ring-2 focus-within:ring-[var(--inkwash-a41d17,var(--theme-focus))]/50">
          <DryBrushScrollBorder mode="search" />
          <Search className="relative z-10 mr-2.5 h-5 w-5 shrink-0 text-[var(--inkwash-1c1916,var(--theme-text-primary))]" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('discover.searchPlaceholder')}
            aria-label={t('discover.searchPlaceholder')}
            className="font-serif-literary relative z-10 w-full bg-transparent py-2 text-[15px] text-[var(--inkwash-1c1916,var(--theme-text-primary))] placeholder-[var(--inkwash-2b251f,var(--theme-text-primary))] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t('common.clear')}
              className="relative z-10 ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--inkwash-3f382f,var(--theme-text-primary))] hover:bg-[var(--inkwash-1e1b18,var(--theme-bg-surface-strong))]/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* Filter Row 1: 3-column Format Filter */}
      <section className="mt-3.5 grid grid-cols-3 gap-2.5 sm:gap-3.5" aria-label={t('discover.formatFilter')}>
        <InkBrushButton
          active={formatFilter === 'all'}
          onClick={() => onFormatChange('all')}
          className="w-full"
        >
          {t('common.all')}
        </InkBrushButton>
        <InkBrushButton
          active={formatFilter === 'truyen_chu'}
          onClick={() => onFormatChange('truyen_chu')}
          shapeSeed={0}
          className="w-full"
        >
          {t('content.novel')}
        </InkBrushButton>
        <InkBrushButton
          active={formatFilter === 'truyen_tranh'}
          onClick={() => onFormatChange('truyen_tranh')}
          shapeSeed={1}
          className="w-full"
        >
          {t('content.comic')}
        </InkBrushButton>
      </section>

      {/* Filter Row 2: Genre Filter */}
      <section
        className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
        aria-label={t('discover.genreFilter')}
      >
        {GENRE_OPTIONS.map((genre, idx) => (
          <InkBrushButton
            key={genre.value}
            variant="genre"
            active={genreFilter === genre.value}
            onClick={() => onGenreChange(genre.value)}
            shapeSeed={idx}
          >
            {t(genre.labelKey)}
          </InkBrushButton>
        ))}
      </section>

      {/* Filter Row 3: NGÔN NGỮ BẢN DỊCH */}
      <section className="mt-3" aria-label={t('discover.languageFilter')}>
        <div className="mb-1.5 text-[11px] font-medium tracking-[0.06em] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
          {t('discover.languageFilter').toLocaleUpperCase()}
        </div>
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap">
          {languageOptions.map((lang, idx) => (
            <InkBrushButton
              key={lang.value}
              variant="lang"
              active={languageFilter === lang.value}
              onClick={() => onLanguageChange(lang.value)}
              shapeSeed={idx}
            >
              {lang.label}
            </InkBrushButton>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-[var(--inkwash-6d6253,var(--theme-text-muted))] tabular-nums">
          {t('discover.resultCount', { count: formatNumber(filteredStories.length) })}
        </p>
      </section>

      {/* Section 1: Top Stake */}
      <section className="mt-4">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-serif-literary text-[21px] font-semibold text-[var(--inkwash-1c1916,var(--theme-text-primary))] sm:text-[22px]">
            {t('discover.topStake')}
          </h2>
          <button
            type="button"
            onClick={onOpenStakeLeaderboard}
            className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[var(--inkwash-9a7736,var(--theme-warning))] transition-colors hover:text-[var(--inkwash-7a5b21,var(--theme-warning))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer"
          >
            <span>{t('discover.stakeBoard')}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {topStakedStories.length === 0 ? (
          <ParchmentScrollBox borderMode="compact_top" className="max-w-[440px]">
            <p className="text-[14px] text-[var(--inkwash-231f1a,var(--theme-text-primary))]">
              {t('discover.noTopStake')}
            </p>
          </ParchmentScrollBox>
        ) : (
          <div className="top-stake-grid grid grid-cols-3 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
            {topStakedStories.map((story, idx) => {
              const totalStake = story.stakedInk + (userStakes[story.id] || 0);
              const originLanguage = getOriginLanguage(story);
              const translationCount = getTranslationCount(story);
              const boostScore = getBoostScore(story, userStakes[story.id] || 0);
              return (
                <ParchmentScrollBox
                  key={story.id}
                  onClick={() => onSelectStory(story)}
                  className="flex min-w-0 flex-row gap-3 p-3 max-md:flex-col max-md:gap-1 max-md:p-1.5"
                >
                  <div className="w-16 shrink-0 max-md:w-full">
                    <StoryCoverArt
                      variant={story.coverVariant}
                      sealText={story.sealText}
                      title={story.title}
                      format={story.format}
                    />
                  </div>
                  <div className="top-stake-mobile-copy min-w-0 flex-1 md:hidden">
                    <div className="flex items-start justify-between gap-1 text-[10px] font-medium leading-tight text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      <span className="font-mono-web3 font-semibold">#{idx + 1}</span>
                      <span className="break-words text-right">
                        {story.lifecycleStatus === 'WIND_DOWN'
                          ? t('common.windDown')
                          : story.status === 'Đang ra'
                            ? t('common.statusOngoing')
                            : t('common.statusComplete')}
                      </span>
                    </div>
                    <h3
                      title={story.title}
                      className="font-serif-literary mt-1 break-words text-[11px] leading-snug font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]"
                    >
                      {story.title}
                    </h3>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.author')}: {story.author}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {getGenreLabel(story.genre)}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.origin')}: {originLanguage}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('language.translations', { count: formatNumber(translationCount) })}
                    </p>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.sampleReads', { count: formatNumber(story.reads) })}
                    </p>
                    <p className="theme-stake-badge font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[var(--inkwash-8e1711,var(--theme-danger))]">
                      {formatNumber(totalStake)} INK
                    </p>
                    <p className="font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      {t('common.boostScore', { score: formatNumber(boostScore) })}
                    </p>
                  </div>
                  <div className="hidden min-w-0 flex-1 md:block">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      <span className="font-mono-web3 font-semibold">#{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {story.lifecycleStatus === 'WIND_DOWN'
                          ? t('common.windDown')
                          : story.status === 'Đang ra'
                            ? t('common.statusOngoing')
                            : t('common.statusComplete')}
                      </span>
                    </div>
                    <h3 className="font-serif-literary truncate text-[16px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {story.title}
                    </h3>
                    <p className="truncate text-[12.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.author')}: {story.author}
                    </p>
                    <p className="truncate text-[11.5px] text-[var(--inkwash-4e463c,var(--theme-warning))]">{getGenreLabel(story.genre)}</p>
                    <p className="text-[11.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.origin')}: {originLanguage} · {t('language.translations', { count: formatNumber(translationCount) })}
                    </p>
                    <div className="mt-1 grid grid-cols-2 gap-x-2 text-[11px]">
                      <span>{t('common.sampleReads', { count: formatNumber(story.reads) })}</span>
                      <span className="theme-stake-badge font-mono-web3 text-right font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                        {formatNumber(totalStake)} INK
                      </span>
                      <span className="col-span-2 mt-0.5 font-mono-web3 font-semibold text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                        {t('common.boostScore', { score: formatNumber(boostScore) })}
                      </span>
                    </div>
                  </div>
                </ParchmentScrollBox>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Đọc nhiều nhất */}
      <section className="mt-5">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-serif-literary text-[21px] font-semibold text-[var(--inkwash-1c1916,var(--theme-text-primary))] sm:text-[22px]">
            {t('discover.mostRead')}
          </h2>
        </div>

        {mostReadStories.length === 0 ? (
          <ParchmentScrollBox borderMode="compact_reads" className="max-w-[440px]">
            <p className="text-[14px] text-[var(--inkwash-231f1a,var(--theme-text-primary))]">
              {t('discover.noReads')}
            </p>
          </ParchmentScrollBox>
        ) : (
          <div className="most-read-grid grid grid-cols-3 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
            {mostReadStories.map((story) => {
              const totalStake = story.stakedInk + (userStakes[story.id] || 0);
              return (
                <ParchmentScrollBox
                  key={story.id}
                  onClick={() => onSelectStory(story)}
                  className="flex min-w-0 flex-row gap-3 p-3 max-md:flex-col max-md:gap-1 max-md:p-1.5"
                >
                  <div className="w-16 shrink-0 max-md:w-full">
                    <StoryCoverArt
                      variant={story.coverVariant}
                      sealText={story.sealText}
                      title={story.title}
                      format={story.format}
                    />
                  </div>
                  <div className="min-w-0 flex-1 md:hidden">
                    <p className="break-words text-[10px] leading-tight text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      {story.lifecycleStatus === 'WIND_DOWN'
                        ? t('common.windDown')
                        : story.status === 'Đang ra'
                          ? t('common.statusOngoing')
                          : t('common.statusComplete')}
                    </p>
                    <h3
                      title={story.title}
                      className="font-serif-literary mt-1 break-words text-[11px] leading-snug font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]"
                    >
                      {story.title}
                    </h3>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.author')}: {story.author}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {getGenreLabel(story.genre)}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.origin')}: {getOriginLanguage(story)}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('language.translations', { count: formatNumber(getTranslationCount(story)) })}
                    </p>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.sampleReads', { count: formatNumber(story.reads) })}
                    </p>
                    <p className="theme-stake-badge font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[var(--inkwash-8e1711,var(--theme-danger))]">
                      {t('common.staked', { amount: formatNumber(totalStake) })}
                    </p>
                    <p className="font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      {t('common.boostScore', { score: formatNumber(getBoostScore(story, userStakes[story.id] || 0)) })}
                    </p>
                  </div>
                  <div className="hidden min-w-0 flex-1 md:block">
                    <h3 className="font-serif-literary truncate text-[15.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                      {story.title}
                    </h3>
                    <p className="truncate text-[12px] text-[var(--inkwash-4e463c,var(--theme-warning))]">{t('common.author')}: {story.author}</p>
                    <p className="truncate text-[11.5px] text-[var(--inkwash-4e463c,var(--theme-warning))]">{getGenreLabel(story.genre)}</p>
                    <p className="text-[11.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.origin')}: {getOriginLanguage(story)} · {t('language.translations', { count: formatNumber(getTranslationCount(story)) })}
                    </p>
                    <p className="text-[11.5px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {story.lifecycleStatus === 'WIND_DOWN'
                        ? t('common.windDown')
                        : story.status === 'Đang ra'
                          ? t('common.statusOngoing')
                          : t('common.statusComplete')}
                    </p>
                    <div className="mt-1 grid grid-cols-2 gap-x-2 text-[11px]">
                      <span>{t('common.sampleReads', { count: formatNumber(story.reads) })}</span>
                      <span className="theme-stake-badge font-mono-web3 text-right font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                        {t('common.staked', { amount: formatNumber(totalStake) })}
                      </span>
                      <span className="col-span-2 mt-0.5 font-mono-web3 font-semibold text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                        {t('common.boostScore', { score: formatNumber(getBoostScore(story, userStakes[story.id] || 0)) })}
                      </span>
                    </div>
                  </div>
                </ParchmentScrollBox>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 3: Khám phá & Đề cử */}
      <section className="mt-5">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-serif-literary text-[21px] font-semibold text-[var(--inkwash-1c1916,var(--theme-text-primary))] sm:text-[22px]">
            {t('discover.recommend')}
          </h2>
        </div>

        {filteredStories.length === 0 ? (
          <ParchmentScrollBox className="py-3.5">
            <p className="text-[15px] font-medium text-[var(--inkwash-1c1916,var(--theme-text-primary))]">
              {t('discover.noStories')}
            </p>
            <p className="mt-1.5 text-[13.5px] text-[var(--inkwash-2b251f,var(--theme-text-primary))]">
              {t('discover.noStoriesDetail')}
            </p>
          </ParchmentScrollBox>
        ) : (
          <div className="grid grid-cols-3 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
            {filteredStories.map((story) => {
              const totalStake = story.stakedInk + (userStakes[story.id] || 0);
              const originLanguage = getOriginLanguage(story);
              const translationCount = getTranslationCount(story);
              const boostScore = getBoostScore(story, userStakes[story.id] || 0);
              return (
                <ParchmentScrollBox
                  key={story.id}
                  onClick={() => onSelectStory(story)}
                  className="flex min-w-0 flex-col gap-2 p-2 md:gap-3 md:p-3.5"
                >
                  <div className="min-w-0 md:flex md:gap-3.5">
                    <div className="w-full shrink-0 md:w-24">
                      <StoryCoverArt
                        variant={story.coverVariant}
                        sealText={story.sealText}
                        title={story.title}
                        format={story.format}
                      />
                    </div>
                    <div className="hidden min-w-0 flex-1 md:block">
                      <p className="text-[11.5px] text-[var(--inkwash-6d6253,var(--theme-text-muted))] truncate">
                        {story.format === 'truyen_tranh' ? t('content.comic') : t('content.novel')}
                      </p>
                      <h3 className="font-serif-literary mt-0.5 truncate text-[17px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]">
                        {story.title}
                      </h3>
                      <p className="text-[12.5px] font-medium text-[var(--inkwash-4e463c,var(--theme-text-primary))] truncate">
                        {t('common.author')}: {story.author}
                      </p>
                      <p className="mt-1 truncate text-[12px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                        {t('common.genre')}: {getGenreLabel(story.genre)}
                      </p>
                      <p className="mt-1 text-[12px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                        {t('common.origin')}: {originLanguage}
                      </p>
                      <p className="mt-1 text-[12px] text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                        {story.lifecycleStatus === 'WIND_DOWN'
                          ? t('common.windDown')
                          : story.status === 'Đang ra'
                            ? t('common.statusOngoing')
                            : t('common.statusComplete')}
                      </p>
                    </div>
                  </div>

                  <div className="min-w-0 md:hidden">
                    <h3
                      title={story.title}
                      className="font-serif-literary break-words text-[11px] leading-snug font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))]"
                    >
                      {story.title}
                    </h3>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.author')}: {story.author}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {story.format === 'truyen_tranh' ? t('content.comic') : t('content.novel')} ·{' '}
                      {story.lifecycleStatus === 'WIND_DOWN'
                        ? t('common.windDown')
                        : story.status === 'Đang ra'
                          ? t('common.statusOngoing')
                          : t('common.statusComplete')}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.genre')}: {getGenreLabel(story.genre)}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('common.origin')}: {originLanguage}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))]">
                      {t('language.translations', { count: formatNumber(translationCount) })}
                    </p>
                  </div>

                  <div className="hidden grid-cols-2 gap-2 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/20 pt-2 text-[12px] text-[var(--inkwash-4e463c,var(--theme-text-primary))] md:grid">
                    <p>{t('language.translations', { count: formatNumber(translationCount) })}</p>
                    <p>{t('common.sampleReads', { count: formatNumber(story.reads) })}</p>
                    <p className="theme-stake-badge font-mono-web3 font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                      {t('common.staked', { amount: formatNumber(totalStake) })}
                    </p>
                    <p className="font-mono-web3 text-right font-semibold text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      {t('common.boostScore', { score: formatNumber(boostScore) })}
                    </p>
                  </div>
                  <div className="grid min-w-0 gap-0.5 border-t border-[var(--inkwash-2a241e,var(--theme-border))]/20 pt-1.5 text-[10px] leading-snug text-[var(--inkwash-4e463c,var(--theme-text-primary))] md:hidden">
                    <p className="break-words">{t('common.sampleReads', { count: formatNumber(story.reads) })}</p>
                    <p className="theme-stake-badge font-mono-web3 break-words font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))]">
                      {t('common.staked', { amount: formatNumber(totalStake) })}
                    </p>
                    <p className="font-mono-web3 break-words font-semibold text-[var(--inkwash-7c5c22,var(--theme-warning))]">
                      {t('common.boostScore', { score: formatNumber(boostScore) })}
                    </p>
                  </div>
                </ParchmentScrollBox>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
