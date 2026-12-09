import React from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
import { Story, StoryFormat, StoryGenre, TranslationLanguage } from '../types';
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
  languageFilter: 'all' | TranslationLanguage;
  onLanguageChange: (l: 'all' | TranslationLanguage) => void;
  onSelectStory: (story: Story) => void;
  onOpenStakeLeaderboard: () => void;
  onConnectPi: () => void;
  userStakes: Record<string, number>;
}

const GENRE_OPTIONS: { value: 'all' | StoryGenre; label: string }[] = [
  { value: 'all', label: 'Tất cả thể loại' },
  { value: 'Tiên Hiệp / Huyền Huyễn', label: 'Tiên Hiệp / Huyền Huyễn' },
  { value: 'Ngôn Tình / Lãng Mạn', label: 'Ngôn Tình / Lãng Mạn' },
  { value: 'Hành Động / Phiêu Lưu', label: 'Hành Động / Phiêu Lưu' },
];

const LANGUAGE_OPTIONS: { value: 'all' | TranslationLanguage; label: string }[] = [
  { value: 'all', label: 'Tất cả ngôn ngữ' },
  { value: 'English', label: 'English' },
  { value: 'Tiếng Việt', label: 'Tiếng Việt' },
  { value: '中文', label: '中文' },
  { value: '한국어', label: '한국어' },
  { value: '日本語', label: '日本語' },
  { value: 'Español', label: 'Español' },
  { value: 'Français', label: 'Français' },
];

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
  const getOriginLanguage = (story: Story) => story.languages[0] || 'Tiếng Việt';
  const getTranslationCount = (story: Story) =>
    Math.max(0, story.languages.filter((language) => language !== getOriginLanguage(story)).length);
  const getBoostScore = (story: Story, userStake = 0) =>
    (story.stakedInk + userStake) * 2;

  const filteredStories = stories.filter((story) => {
    if (formatFilter !== 'all' && story.format !== formatFilter) return false;
    if (genreFilter !== 'all' && story.genre !== genreFilter) return false;
    if (languageFilter !== 'all' && !story.languages.includes(languageFilter)) return false;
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
    <div className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-24 sm:px-8">
      {/* Greeting Header matching screenshot exact typography & no underline */}
      <section className="mt-3 sm:mt-4">
        <h1 className="font-serif-literary text-[22px] font-semibold tracking-tight text-[#1c1916] sm:text-[25px]">
          Xin chào,{' '}
          {username ? (
            <span className="text-[#8e1711]">@{username} · Pi SDK, backend chưa xác minh</span>
          ) : (
            <button
              type="button"
              onClick={onConnectPi}
              className="text-left transition-colors hover:text-[#8e1711] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a41d17] cursor-pointer"
            >
              Đăng nhập bằng Pi
            </button>
          )}
        </h1>
        <p className="font-serif-literary mt-0.5 text-[14px] text-[#2b251f] sm:text-[15px]">
          Hôm nay bạn muốn đọc bộ truyện nào?
        </p>
      </section>

      {/* Hand-brushed rounded-pill aged scroll Search Bar */}
      <section className="mt-3.5">
        <div className="relative flex min-h-[46px] items-center rounded-full px-4 transition-shadow focus-within:ring-2 focus-within:ring-[#a41d17]/50">
          <DryBrushScrollBorder mode="search" />
          <Search className="relative z-10 mr-2.5 h-5 w-5 shrink-0 text-[#1c1916]" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm tên truyện hoặc tác giả..."
            aria-label="Tìm tên truyện hoặc tác giả"
            className="font-serif-literary relative z-10 w-full bg-transparent py-2 text-[15px] text-[#1c1916] placeholder-[#2b251f] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa tìm kiếm"
              className="relative z-10 ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#3f382f] hover:bg-[#1e1b18]/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* Filter Row 1: 3-column Format Filter */}
      <section className="mt-3.5 grid grid-cols-3 gap-2.5 sm:gap-3.5" aria-label="Định dạng truyện">
        <InkBrushButton
          active={formatFilter === 'all'}
          onClick={() => onFormatChange('all')}
          className="w-full"
        >
          Tất cả
        </InkBrushButton>
        <InkBrushButton
          active={formatFilter === 'truyen_chu'}
          onClick={() => onFormatChange('truyen_chu')}
          shapeSeed={0}
          className="w-full"
        >
          Truyện chữ
        </InkBrushButton>
        <InkBrushButton
          active={formatFilter === 'truyen_tranh'}
          onClick={() => onFormatChange('truyen_tranh')}
          shapeSeed={1}
          className="w-full"
        >
          Truyện tranh
        </InkBrushButton>
      </section>

      {/* Filter Row 2: Genre Filter */}
      <section
        className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
        aria-label="Thể loại truyện"
      >
        {GENRE_OPTIONS.map((genre, idx) => (
          <InkBrushButton
            key={genre.value}
            variant="genre"
            active={genreFilter === genre.value}
            onClick={() => onGenreChange(genre.value)}
            shapeSeed={idx}
          >
            {genre.label}
          </InkBrushButton>
        ))}
      </section>

      {/* Filter Row 3: NGÔN NGỮ BẢN DỊCH */}
      <section className="mt-3" aria-label="Ngôn ngữ bản dịch">
        <div className="mb-1.5 text-[11px] font-medium tracking-[0.06em] text-[#4e463c]">
          NGÔN NGỮ BẢN DỊCH
        </div>
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap">
          {LANGUAGE_OPTIONS.map((lang, idx) => (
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
        <p className="mt-2 text-[13px] text-[#6d6253] tabular-nums">
          {filteredStories.length} truyện phù hợp
        </p>
      </section>

      {/* Section 1: Top Stake */}
      <section className="mt-4">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="font-serif-literary text-[21px] font-semibold text-[#1c1916] sm:text-[22px]">
            Top Stake
          </h2>
          <button
            type="button"
            onClick={onOpenStakeLeaderboard}
            className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[#9a7736] transition-colors hover:text-[#7a5b21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a41d17] cursor-pointer"
          >
            <span>Bảng stake</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {topStakedStories.length === 0 ? (
          <ParchmentScrollBox borderMode="compact_top" className="max-w-[440px]">
            <p className="text-[14px] text-[#231f1a]">
              Chưa có truyện khớp bộ lọc để xếp Top Stake.
            </p>
          </ParchmentScrollBox>
        ) : (
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {topStakedStories.map((story, idx) => {
              const totalStake = story.stakedInk + (userStakes[story.id] || 0);
              const originLanguage = getOriginLanguage(story);
              const translationCount = getTranslationCount(story);
              const boostScore = getBoostScore(story, userStakes[story.id] || 0);
              return (
                <ParchmentScrollBox
                  key={story.id}
                  onClick={() => onSelectStory(story)}
                  className="flex min-w-0 flex-col gap-1.5 p-2 md:flex-row md:gap-3 md:p-3"
                >
                  <div className="w-full shrink-0 md:w-16">
                    <StoryCoverArt
                      variant={story.coverVariant}
                      sealText={story.sealText}
                      title={story.title}
                      format={story.format}
                    />
                  </div>
                  <div className="min-w-0 flex-1 md:hidden">
                    <div className="flex items-start justify-between gap-1 text-[10px] font-medium leading-tight text-[#7c5c22]">
                      <span className="font-mono-web3 font-semibold">#{idx + 1}</span>
                      <span className="break-words text-right">
                        {story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}
                      </span>
                    </div>
                    <h3
                      title={story.title}
                      className="font-serif-literary mt-1 break-words text-[11px] leading-snug font-semibold text-[#1e1b18]"
                    >
                      {story.title}
                    </h3>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[#4e463c]">
                      Tác giả: {story.author}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      {story.genre}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      Gốc: {originLanguage}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      {translationCount} bản dịch
                    </p>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[#4e463c]">
                      {story.reads.toLocaleString('en-US')} lượt đọc mẫu
                    </p>
                    <p className="font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[#8e1711]">
                      {totalStake.toLocaleString('en-US')} INK
                    </p>
                    <p className="font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[#7c5c22]">
                      Boost Score: {boostScore.toLocaleString('en-US')}
                    </p>
                  </div>
                  <div className="hidden min-w-0 flex-1 md:block">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#7c5c22]">
                      <span className="font-mono-web3 font-semibold">#{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}</span>
                    </div>
                    <h3 className="font-serif-literary truncate text-[16px] font-semibold text-[#1e1b18]">
                      {story.title}
                    </h3>
                    <p className="truncate text-[12.5px] text-[#4e463c]">
                      Tác giả: {story.author}
                    </p>
                    <p className="truncate text-[11.5px] text-[#4e463c]">{story.genre}</p>
                    <p className="text-[11.5px] text-[#4e463c]">
                      Gốc: {originLanguage} · {translationCount} bản dịch
                    </p>
                    <div className="mt-1 grid grid-cols-2 gap-x-2 text-[11px]">
                      <span>{story.reads.toLocaleString('en-US')} lượt đọc mẫu</span>
                      <span className="font-mono-web3 text-right font-semibold text-[#8e1711]">
                        {totalStake.toLocaleString('en-US')} INK
                      </span>
                      <span className="col-span-2 mt-0.5 font-mono-web3 font-semibold text-[#7c5c22]">
                        Boost Score: {boostScore.toLocaleString('en-US')}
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
          <h2 className="font-serif-literary text-[21px] font-semibold text-[#1c1916] sm:text-[22px]">
            Đọc nhiều nhất
          </h2>
        </div>

        {mostReadStories.length === 0 ? (
          <ParchmentScrollBox borderMode="compact_reads" className="max-w-[440px]">
            <p className="text-[14px] text-[#231f1a]">
              Chưa có dữ liệu lượt đọc được xác minh trong bản demo.
            </p>
          </ParchmentScrollBox>
        ) : (
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {mostReadStories.map((story) => {
              const totalStake = story.stakedInk + (userStakes[story.id] || 0);
              return (
                <ParchmentScrollBox
                  key={story.id}
                  onClick={() => onSelectStory(story)}
                  className="flex min-w-0 flex-col gap-1.5 p-2 md:flex-row md:gap-3 md:p-3"
                >
                  <div className="w-full shrink-0 md:w-16">
                    <StoryCoverArt
                      variant={story.coverVariant}
                      sealText={story.sealText}
                      title={story.title}
                      format={story.format}
                    />
                  </div>
                  <div className="min-w-0 flex-1 md:hidden">
                    <p className="break-words text-[10px] leading-tight text-[#7c5c22]">
                      {story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}
                    </p>
                    <h3
                      title={story.title}
                      className="font-serif-literary mt-1 break-words text-[11px] leading-snug font-semibold text-[#1e1b18]"
                    >
                      {story.title}
                    </h3>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[#4e463c]">
                      Tác giả: {story.author}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      {story.genre}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      Gốc: {getOriginLanguage(story)}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      {getTranslationCount(story)} bản dịch
                    </p>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[#4e463c]">
                      {story.reads.toLocaleString('en-US')} lượt đọc mẫu
                    </p>
                    <p className="font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[#8e1711]">
                      {totalStake.toLocaleString('en-US')} INK đã Stake
                    </p>
                    <p className="font-mono-web3 mt-0.5 break-words text-[10px] font-semibold leading-snug text-[#7c5c22]">
                      Boost Score: {getBoostScore(story, userStakes[story.id] || 0).toLocaleString('en-US')}
                    </p>
                  </div>
                  <div className="hidden min-w-0 flex-1 md:block">
                    <h3 className="font-serif-literary truncate text-[15.5px] font-semibold text-[#1e1b18]">
                      {story.title}
                    </h3>
                    <p className="truncate text-[12px] text-[#4e463c]">Tác giả: {story.author}</p>
                    <p className="truncate text-[11.5px] text-[#4e463c]">{story.genre}</p>
                    <p className="text-[11.5px] text-[#4e463c]">
                      Gốc: {getOriginLanguage(story)} · {getTranslationCount(story)} bản dịch
                    </p>
                    <p className="text-[11.5px] text-[#4e463c]">
                      {story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}
                    </p>
                    <div className="mt-1 grid grid-cols-2 gap-x-2 text-[11px]">
                      <span>{story.reads.toLocaleString('en-US')} lượt đọc mẫu</span>
                      <span className="font-mono-web3 text-right font-semibold text-[#8e1711]">
                        {totalStake.toLocaleString('en-US')} INK
                      </span>
                      <span className="col-span-2 mt-0.5 font-mono-web3 font-semibold text-[#7c5c22]">
                        Boost Score: {getBoostScore(story, userStakes[story.id] || 0).toLocaleString('en-US')}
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
          <h2 className="font-serif-literary text-[21px] font-semibold text-[#1c1916] sm:text-[22px]">
            Khám phá &amp; Đề cử
          </h2>
        </div>

        {filteredStories.length === 0 ? (
          <ParchmentScrollBox className="py-3.5">
            <p className="text-[15px] font-medium text-[#1c1916]">
              Không có truyện phù hợp
            </p>
            <p className="mt-1.5 text-[13.5px] text-[#2b251f]">
              Chưa có truyện khớp bộ lọc hiện tại.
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
                      <p className="text-[11.5px] text-[#6d6253] truncate">
                        {story.format === 'truyen_tranh' ? 'Truyện tranh' : 'Truyện chữ'}
                      </p>
                      <h3 className="font-serif-literary mt-0.5 truncate text-[17px] font-semibold text-[#1e1b18]">
                        {story.title}
                      </h3>
                      <p className="text-[12.5px] font-medium text-[#4e463c] truncate">
                        Tác giả: {story.author}
                      </p>
                      <p className="mt-1 truncate text-[12px] text-[#4e463c]">
                        Thể loại: {story.genre}
                      </p>
                      <p className="mt-1 text-[12px] text-[#4e463c]">
                        Ngôn ngữ gốc: {originLanguage}
                      </p>
                      <p className="mt-1 text-[12px] text-[#4e463c]">
                        Tình trạng: {story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}
                      </p>
                    </div>
                  </div>

                  <div className="min-w-0 md:hidden">
                    <h3
                      title={story.title}
                      className="font-serif-literary break-words text-[11px] leading-snug font-semibold text-[#1e1b18]"
                    >
                      {story.title}
                    </h3>
                    <p className="mt-1 break-words text-[10px] leading-snug text-[#4e463c]">
                      Tác giả: {story.author}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      {story.format === 'truyen_tranh' ? 'Truyện tranh' : 'Truyện chữ'} ·{' '}
                      {story.lifecycleStatus === 'WIND_DOWN' ? 'WIND_DOWN' : story.status}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      Thể loại: {story.genre}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      Ngôn ngữ gốc: {originLanguage}
                    </p>
                    <p className="mt-0.5 break-words text-[10px] leading-snug text-[#4e463c]">
                      Số bản dịch: {translationCount}
                    </p>
                  </div>

                  <div className="hidden grid-cols-2 gap-2 border-t border-[#2a241e]/20 pt-2 text-[12px] text-[#4e463c] md:grid">
                    <p>Số bản dịch: <strong>{translationCount}</strong></p>
                    <p>{story.reads.toLocaleString('en-US')} lượt đọc mẫu</p>
                    <p className="font-mono-web3 font-semibold text-[#8e1711]">
                      {totalStake.toLocaleString('en-US')} INK đã Stake
                    </p>
                    <p className="font-mono-web3 text-right font-semibold text-[#7c5c22]">
                      Boost Score: {boostScore.toLocaleString('en-US')}
                    </p>
                  </div>
                  <div className="grid min-w-0 gap-0.5 border-t border-[#2a241e]/20 pt-1.5 text-[10px] leading-snug text-[#4e463c] md:hidden">
                    <p className="break-words">{story.reads.toLocaleString('en-US')} lượt đọc mẫu</p>
                    <p className="font-mono-web3 break-words font-semibold text-[#8e1711]">
                      {totalStake.toLocaleString('en-US')} INK đã Stake
                    </p>
                    <p className="font-mono-web3 break-words font-semibold text-[#7c5c22]">
                      Boost Score: {boostScore.toLocaleString('en-US')}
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
