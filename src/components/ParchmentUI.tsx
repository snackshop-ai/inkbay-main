import React from 'react';
import { createPortal } from 'react-dom';
import { Story } from '../types';

interface InkBrushButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'pill' | 'genre' | 'lang';
  className?: string;
  shapeSeed?: number;
}

/* Asymmetric hand-painted vermilion calligraphy brush stroke:
   angled brush entry on left (khởi bút), subtle mid-stroke wave, irregular bristle-feathered exit on right (thu bút) */
const VermilionBrushStrokeBg: React.FC = () => (
  <svg
    viewBox="0 0 260 44"
    preserveAspectRatio="none"
    className="theme-brush-art pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vermilionPigment" x1="0" y1="0" x2="1" y2="0.15">
        <stop offset="0%" stopColor="var(--inkwash-94160f,var(--theme-accent))" />
        <stop offset="20%" stopColor="var(--inkwash-ad2017,var(--theme-accent))" />
        <stop offset="56%" stopColor="var(--inkwash-9c1811,var(--theme-accent))" />
        <stop offset="85%" stopColor="var(--inkwash-a71d14,var(--theme-accent))" />
        <stop offset="100%" stopColor="var(--inkwash-89130c,var(--theme-accent))" />
      </linearGradient>
    </defs>
    {/* Asymmetric brush stroke: tilted blunt entry on left, tapering ragged dry-bristle exit on right */}
    <path
      d="
        M 19 4.5
        C 68 2.8, 128 4.4, 188 3.2
        C 216 2.6, 236 4.2, 249 7.8
        C 256 9.8, 258 15.5, 254.5 21.5
        C 258 26.5, 253 33.5, 245 36.2
        C 231 40.5, 194 38.8, 134 39.6
        C 82 40.2, 34 39.5, 14 37.8
        C 6.5 37, 2.5 31.5, 4.5 24.5
        C 2 18.5, 5.5 10.5, 11.5 6.8
        C 14 5.2, 16.5 4.7, 19 4.5
        Z
      "
      fill="url(#vermilionPigment)"
      filter="url(#vermilionCalligraphy)"
    />
    {/* Tiny scattered ink flecks at brush entry & exit */}
    <circle cx="3.2" cy="14" r="1.2" fill="var(--inkwash-9c1811,var(--theme-accent))" opacity="0.65" />
    <circle cx="256.8" cy="17.5" r="1.1" fill="var(--inkwash-8e140d,var(--theme-accent))" opacity="0.58" />
    <circle cx="253" cy="31.5" r="0.9" fill="var(--inkwash-9c1811,var(--theme-accent))" opacity="0.5" />
    {/* Subtle darker vermilion center stroke pooling */}
    <path
      d="M 28 11.5 C 84 9.5, 178 10.5, 230 11.8 C 239 13, 242 18, 240 23 C 239 27.5, 234 32, 224 32.8 C 174 34, 82 34.5, 29 32.5 C 21 31.5, 17 26.5, 18 21.5 C 18.5 16.5, 22 12.2, 28 11.5 Z"
      fill="var(--inkwash-7d110b,var(--theme-accent))"
      fillOpacity="0.22"
    />
  </svg>
);

/* Shared calligraphy brush outline (used by Format, Genre, and Language rows):
   asymmetric contours, wet ink pool at top-left, smoothly tapering & fading toward bottom-right */
const FormatPillInkBg: React.FC<{ variantSeed?: number; compact?: boolean }> = ({
  variantSeed = 0,
  compact = false,
}) => {
  const isAlt = variantSeed % 2 === 1;
  const reactId = React.useId().replace(/:/g, '');
  const uid = `${compact ? 'c' : 'w'}_${reactId}`;

  if (compact) {
    return (
      <svg
        viewBox="0 0 136 40"
        preserveAspectRatio="none"
        className="theme-pill-art pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`formatPaperGrad_${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--inkwash-fdfaf3,var(--theme-text-on-strong))" stopOpacity="0.96" />
            <stop offset="65%" stopColor="var(--inkwash-f6eee0,var(--theme-text-on-strong))" stopOpacity="0.93" />
            <stop offset="100%" stopColor="var(--inkwash-efe2cc,var(--theme-text-on-strong))" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={`formatInkSweep_${uid}`} x1="0.03" y1="0.05" x2="0.97" y2="0.95">
            <stop offset="0%" stopColor="var(--inkwash-14110e,var(--theme-text-primary))" stopOpacity="0.98" />
            <stop offset="32%" stopColor="var(--inkwash-1e1a16,var(--theme-text-primary))" stopOpacity="0.92" />
            <stop offset="62%" stopColor="var(--inkwash-352e27,var(--theme-text-primary))" stopOpacity="0.68" />
            <stop offset="85%" stopColor="var(--inkwash-5b5044,var(--theme-text-primary))" stopOpacity="0.36" />
            <stop offset="100%" stopColor="var(--inkwash-7a6d5d,var(--theme-text-primary))" stopOpacity="0.2" />
          </linearGradient>
          <filter id={`wetInkBleed_${uid}`} x="-8%" y="-14%" width="116%" height="128%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>
        </defs>

        <path
          d={
            isAlt
              ? 'M10 3.4 C44 2.2, 96 2.6, 124 3.4 C131.5 4.2, 134 11, 133 20.5 C132 29.5, 130 35.8, 123 36.8 C95 38, 42 37.6, 12 37 C5 36.2, 2.5 29.5, 3.2 19.5 C3.8 11, 5 4.2, 10 3.4 Z'
              : 'M12 2.8 C42 2.2, 98 1.8, 125 3.6 C132 4.6, 133.5 12, 132.5 20 C131.5 29, 129 36.2, 123.5 37 C96 37.8, 40 38.2, 10.5 36.6 C4.2 35.6, 2.6 28.5, 3 20 C3.5 11, 6 3.4, 12 2.8 Z'
          }
          fill={`url(#formatPaperGrad_${uid})`}
        />

        <path
          d={
            isAlt
              ? 'M4.5 28 C2.5 19, 3.5 9, 9 4 C14 2, 48 2.2, 90 2.8'
              : 'M4.2 30 C2.4 20, 3 9.5, 8.5 4.2 C13 1.8, 50 1.8, 96 2.4'
          }
          fill="none"
          stroke="var(--inkwash-231e18,var(--theme-text-primary))"
          strokeOpacity="0.24"
          strokeWidth="4.2"
          strokeLinecap="round"
          filter={`url(#wetInkBleed_${uid})`}
        />

        <path
          d={
            isAlt
              ? `
                M 10.5 1.8
                C 44 1.2, 96 1.6, 124.5 2.8
                C 132.5 3.6, 135 10.5, 134 20.5
                C 133 30, 130.5 36.4, 123.5 37.3
                C 95 38.4, 42 38.2, 12 37.6
                C 4.6 36.8, 1.8 29.8, 2.4 19.5
                C 3.0 10.2, 4.8 2.4, 10.5 1.8
                Z
                M 11.8 5.2
                C 7.2 5.6, 5.8 11, 5.4 19.6
                C 4.8 28.2, 7.2 34.4, 12.6 35.4
                C 42 36.4, 95 36.8, 123.0 36.3
                C 129.2 35.6, 131.6 29.5, 132.6 20.5
                C 133.5 11.4, 131.2 4.8, 124.2 4.0
                C 96 3.4, 44 4.2, 11.8 5.2
                Z
              `
              : `
                M 12.5 1.6
                C 42 1.4, 98 1.2, 125.5 3.1
                C 133 4.2, 134.5 11.8, 133.5 20.0
                C 132.5 29.5, 129.6 36.6, 124 37.4
                C 96 38.2, 40 38.6, 10.5 37.2
                C 3.8 36.2, 2.0 28.6, 2.4 20.0
                C 2.8 10.2, 5.8 2.0, 12.5 1.6
                Z
                M 13.6 5.0
                C 8.2 5.5, 5.8 10.8, 5.4 20.0
                C 4.8 28.0, 6.8 34.2, 11.6 35.4
                C 40 36.8, 96 36.8, 123.4 36.4
                C 128.6 35.7, 131.0 29.0, 132.0 20.0
                C 133.0 12.2, 131.2 5.2, 125.0 4.4
                C 98 3.2, 42 4.0, 13.6 5.0
                Z
              `
          }
          fill={`url(#formatInkSweep_${uid})`}
          fillRule="evenodd"
          filter="url(#sumiDryBrush)"
        />
        <circle cx={isAlt ? '8' : '9.5'} cy="3.9" r="2.0" fill="var(--inkwash-161310,var(--theme-text-primary))" opacity="0.88" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 42"
      preserveAspectRatio="none"
      className="theme-pill-art pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`formatPaperGrad_${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--inkwash-fdfaf3,var(--theme-text-on-strong))" stopOpacity="0.96" />
          <stop offset="65%" stopColor="var(--inkwash-f6eee0,var(--theme-text-on-strong))" stopOpacity="0.93" />
          <stop offset="100%" stopColor="var(--inkwash-efe2cc,var(--theme-text-on-strong))" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id={`formatInkSweep_${uid}`} x1="0.03" y1="0.05" x2="0.97" y2="0.95">
          <stop offset="0%" stopColor="var(--inkwash-14110e,var(--theme-text-primary))" stopOpacity="0.98" />
          <stop offset="30%" stopColor="var(--inkwash-1e1a16,var(--theme-text-primary))" stopOpacity="0.92" />
          <stop offset="60%" stopColor="var(--inkwash-352e27,var(--theme-text-primary))" stopOpacity="0.7" />
          <stop offset="84%" stopColor="var(--inkwash-5b5044,var(--theme-text-primary))" stopOpacity="0.38" />
          <stop offset="100%" stopColor="var(--inkwash-7a6d5d,var(--theme-text-primary))" stopOpacity="0.2" />
        </linearGradient>

        <filter id={`wetInkBleed_${uid}`} x="-6%" y="-12%" width="112%" height="124%">
          <feGaussianBlur stdDeviation="0.95" />
        </filter>
      </defs>

      {/* Asymmetric cream rice-paper interior */}
      <path
        d={
          isAlt
            ? 'M12 3.8 C74 2.2, 186 2.8, 243 3.4 C253 4.2, 257.5 11, 255.5 22 C254 31, 251 37.2, 241 38.4 C185 39.8, 70 39.2, 16 38.8 C6.5 38.2, 2.8 30.5, 4.2 19.5 C5 11.5, 6.2 4.5, 12 3.8 Z'
            : 'M15 3 C68 2.4, 190 1.8, 245 3.8 C254.5 5, 256.5 13, 255 21.5 C253.5 30.5, 249.5 37.8, 242 38.6 C192 39.6, 66 40.2, 13.5 38.4 C5 37.2, 3.2 29, 3.8 20 C4.5 11, 7.5 3.6, 15 3 Z'
        }
        fill={`url(#formatPaperGrad_${uid})`}
      />

      {/* Soft wet-ink bleed halo strictly at top-left start press */}
      <path
        d={
          isAlt
            ? 'M6 29 C3 20, 4.5 9, 11 4.2 C18 2, 78 2.2, 160 2.8'
            : 'M5.5 31 C2.8 21, 3.5 10, 10 4.5 C16 1.8, 82 1.8, 172 2.4'
        }
        fill="none"
        stroke="var(--inkwash-231e18,var(--theme-text-primary))"
        strokeOpacity="0.24"
        strokeWidth="4.6"
        strokeLinecap="round"
        filter={`url(#wetInkBleed_${uid})`}
      />

      {/* Asymmetric variable-width calligraphy ribbon */}
      <path
        d={
          isAlt
            ? `
              M 12.5 2.0
              C 74 1.2, 186 1.8, 243.5 2.9
              C 254 3.6, 258.2 10.5, 256.4 22.0
              C 254.8 31.5, 251.5 37.8, 241.5 38.9
              C 185 40.2, 70 39.8, 16 39.4
              C 6.2 38.8, 2.0 30.8, 3.2 19.5
              C 4.2 10.5, 6.2 2.6, 12.5 2.0
              Z
              M 14.2 5.7
              C 8.5 6.2, 7.0 11.8, 6.4 19.8
              C 5.6 28.8, 8.8 35.8, 16.8 37.0
              C 70 38.0, 185 38.4, 241.0 37.9
              C 249.8 37.1, 253.6 30.8, 255.0 21.8
              C 256.5 11.6, 252.8 4.8, 243.2 4.1
              C 186 3.5, 74 4.4, 14.2 5.7
              Z
            `
            : `
              M 15.5 1.7
              C 68 1.4, 190 1.2, 245.5 3.3
              C 255.2 4.4, 257.4 12.5, 256.0 21.5
              C 254.5 31.2, 250.2 38.2, 242.4 39.0
              C 192 40.0, 66 40.4, 13.5 39.0
              C 4.8 37.8, 2.4 29.2, 3.0 20.0
              C 3.6 10.2, 7.5 2.2, 15.5 1.7
              Z
              M 17.0 5.4
              C 10.2 5.9, 7.0 11.2, 6.4 20.0
              C 5.8 28.5, 8.2 35.4, 14.8 36.8
              C 66 38.4, 192 38.4, 241.8 38.0
              C 249.0 37.2, 253.0 30.4, 254.6 21.5
              C 256.0 13.0, 253.8 5.4, 245.0 4.6
              C 190 3.2, 68 4.2, 17.0 5.4
              Z
            `
        }
        fill={`url(#formatInkSweep_${uid})`}
        fillRule="evenodd"
        filter="url(#sumiDryBrush)"
      />

      {/* Brush-start ink dot / overlap on top-left corner */}
      <circle cx={isAlt ? '9.5' : '11.5'} cy="4.2" r="2.2" fill="var(--inkwash-161310,var(--theme-text-primary))" opacity="0.88" />
    </svg>
  );
};

export const InkBrushButton: React.FC<InkBrushButtonProps> = ({
  active,
  onClick,
  children,
  variant = 'pill',
  className = '',
  shapeSeed = 0,
}) => {
  if (active) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`theme-active-filter relative inline-flex min-h-[36px] items-center justify-center px-4 py-1.5 text-[13px] font-medium text-[var(--inkwash-fdf8ee,var(--theme-text-on-strong))] whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-1e1b18,var(--theme-focus))] cursor-pointer ${className}`}
      >
        <VermilionBrushStrokeBg />
        <span className="relative z-10">{children}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`theme-filter-button relative inline-flex min-h-[35px] items-center justify-center px-3.5 py-1.5 text-[13px] font-medium text-[var(--inkwash-24201c,var(--theme-text-primary))] whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-97 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer ${className}`}
    >
      <FormatPillInkBg variantSeed={shapeSeed} compact={variant === 'lang'} />
      <span className="relative z-10">{children}</span>
    </button>
  );
};

/* Distinct irregular parchment silhouettes & dry-brush ink distributions (never CSS rectangles) */
export const DryBrushScrollBorder: React.FC<{
  mode?: 'search' | 'compact_top' | 'compact_reads' | 'wide_banner';
}> = ({ mode = 'wide_banner' }) => {
  const reactId = React.useId().replace(/:/g, '');

  if (mode === 'search') {
    return (
      <svg
        viewBox="0 0 720 48"
        preserveAspectRatio="none"
        className="theme-scroll-border-art pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`searchAgedFill_${reactId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--inkwash-d3b482,var(--theme-warning))" />
            <stop offset="10%" stopColor="var(--inkwash-e7d0a8,var(--theme-text-primary))" />
            <stop offset="50%" stopColor="var(--inkwash-f0e1c4,var(--theme-text-on-strong))" />
            <stop offset="90%" stopColor="var(--inkwash-e6cea4,var(--theme-text-primary))" />
            <stop offset="100%" stopColor="var(--inkwash-cfa972,var(--theme-warning))" />
          </linearGradient>
          <linearGradient id={`searchInkSweep_${reactId}`} x1="0.03" y1="0.05" x2="0.97" y2="0.95">
            <stop offset="0%" stopColor="var(--inkwash-15120f,var(--theme-text-primary))" stopOpacity="0.98" />
            <stop offset="38%" stopColor="var(--inkwash-211d18,var(--theme-text-primary))" stopOpacity="0.92" />
            <stop offset="68%" stopColor="var(--inkwash-352e27,var(--theme-text-primary))" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--inkwash-635749,var(--theme-text-primary))" stopOpacity="0.34" />
          </linearGradient>
          <filter id={`searchBleed_${reactId}`} x="-6%" y="-12%" width="112%" height="124%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>
        </defs>

        <path
          d="M 21 3.2 C 165 2.0, 555 2.4, 694 3.4 C 708 4.2, 717 11.2, 716.2 23.5 C 715.4 35.5, 707.5 43.2, 692 44.6 C 555 45.8, 165 46.2, 24 44.8 C 10.5 43.5, 3.2 35.2, 3.6 22.8 C 4.0 10.8, 9.8 4.0, 21 3.2 Z"
          fill={`url(#searchAgedFill_${reactId})`}
        />
        <path
          d="M 23 5.2 C 165 4.2, 555 4.4, 692 5.4 C 704 6.2, 712 12.2, 711.5 23.5 C 711 34.2, 703.5 41.2, 690 42.6 C 555 43.8, 165 44.2, 25 42.8 C 13.5 41.6, 7.2 34.4, 7.6 22.8 C 8.0 11.8, 13.2 5.8, 23 5.2 Z"
          fill="none"
          stroke="var(--inkwash-6b512c,var(--theme-text-primary))"
          strokeOpacity="0.22"
          strokeWidth="2.5"
        />
        <path
          d="M 6 33 C 3 23, 4.5 10, 14 4.5 C 24 2, 180 2.2, 420 2.8"
          fill="none"
          stroke="var(--inkwash-231e18,var(--theme-text-primary))"
          strokeOpacity="0.22"
          strokeWidth="4.6"
          strokeLinecap="round"
          filter={`url(#searchBleed_${reactId})`}
        />
        <path
          d="
            M 21 1.8
            C 165 1.2, 555 1.6, 694 3.0
            C 709 3.8, 718 11.0, 717.2 23.5
            C 716.4 36.0, 708.5 43.8, 692 45.1
            C 555 46.2, 165 46.6, 24 45.4
            C 9.5 44.2, 2.2 35.8, 2.6 22.8
            C 3.0 10.2, 9.0 2.4, 21 1.8
            Z
            M 22.5 5.4
            C 12.5 5.9, 6.8 11.8, 6.4 22.8
            C 6.0 34.2, 12.5 41.8, 25.0 43.0
            C 165 44.4, 555 44.4, 691.5 43.8
            C 705.5 42.6, 714.0 35.0, 714.8 23.5
            C 715.5 12.2, 707.0 5.0, 693.5 4.2
            C 555 3.4, 165 4.2, 22.5 5.4
            Z
          "
          fill={`url(#searchInkSweep_${reactId})`}
          fillRule="evenodd"
          filter="url(#sumiDryBrush)"
        />
      </svg>
    );
  }

  if (mode === 'compact_top' || mode === 'compact_reads') {
    const isReads = mode === 'compact_reads';
    const paperPath = isReads
      ? 'M 6 6.2 C 96 7.8, 220 4.0, 326 4.6 C 378 5.0, 412 3.4, 434 5.2 C 429 18, 427.5 34, 433 49.5 C 392 51.8, 286 49.6, 178 51.2 C 95 52.4, 34 50.2, 5.5 50.8 C 8.2 36, 4.2 19, 6 6.2 Z'
      : 'M 4.5 5.0 C 110 2.8, 245 5.4, 348 3.6 C 390 2.8, 418 4.4, 435 4.8 C 431 19, 433.5 36, 430.5 50.2 C 372 52.2, 265 49.5, 160 51.4 C 82 52.6, 26 50.4, 6.8 51.0 C 4.5 36, 6.5 19, 4.5 5.0 Z';

    return (
      <svg
        viewBox="0 0 440 56"
        preserveAspectRatio="none"
        className="theme-scroll-border-art pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_2px_3px_rgba(38,26,12,0.14)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bannerPaper_${reactId}`} x1="0" y1="0" x2="1" y2="0.08">
            <stop offset="0%" stopColor="var(--inkwash-d3b482,var(--theme-warning))" />
            <stop offset="8%" stopColor="var(--inkwash-e7d1aa,var(--theme-text-primary))" />
            <stop offset="48%" stopColor="var(--inkwash-f0e1c4,var(--theme-text-on-strong))" />
            <stop offset="86%" stopColor="var(--inkwash-e6cea4,var(--theme-text-primary))" />
            <stop offset="100%" stopColor="var(--inkwash-ceb07c,var(--theme-warning))" />
          </linearGradient>
          <linearGradient id={`bannerCurlShade_${reactId}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--inkwash-6a4f2a,var(--theme-warning))" stopOpacity="0.24" />
            <stop offset="5%" stopColor="var(--inkwash-6a4f2a,var(--theme-warning))" stopOpacity="0" />
            <stop offset="93%" stopColor="var(--inkwash-6a4f2a,var(--theme-warning))" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--inkwash-6a4f2a,var(--theme-warning))" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Irregular torn parchment scroll strip */}
        <path d={paperPath} fill={`url(#bannerPaper_${reactId})`} />
        <path d={paperPath} fill={`url(#bannerCurlShade_${reactId})`} />

        {/* Organic hand-brushed ink borders: flared left entry, wavy top & bottom, flared/broken right curl */}
        <path
          d={
            isReads
              ? 'M 5.5 51.5 C 4.0 36, 7.6 18, 5.2 5.4 C 4.8 4.2, 7.5 4.2, 11 5.0'
              : 'M 7.2 51.8 C 4.4 36, 6.6 18, 3.8 4.8 C 3.4 3.4, 6.2 3.4, 9.5 4.4'
          }
          stroke="var(--inkwash-1c1814,var(--theme-text-primary))"
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
          filter="url(#sumiDryBrush)"
        />
        <path
          d={
            isReads
              ? 'M 6 5.8 C 96 7.8, 220 4.0, 326 4.6 C 378 5.0, 412 3.4, 437 5.0'
              : 'M 4.5 4.8 C 110 2.8, 245 5.4, 348 3.6 C 390 2.8, 418 4.4, 437 4.4'
          }
          stroke="var(--inkwash-211c17,var(--theme-text-primary))"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          filter="url(#sumiDryBrush)"
        />
        <path
          d={
            isReads
              ? 'M 5.5 50.8 C 34 50.2, 95 52.4, 178 51.2 C 286 49.6, 392 51.8, 435 49.2'
              : 'M 6.8 51.0 C 26 50.4, 82 52.6, 160 51.4 C 265 49.5, 372 52.2, 434 50.8'
          }
          stroke="var(--inkwash-221d18,var(--theme-text-primary))"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
          filter="url(#sumiDryBrush)"
        />
        {/* Feathered broken ink & curl shadow on right edge */}
        <path
          d={
            isReads
              ? 'M 434 5.2 C 429 18, 427.5 34, 433 49.5'
              : 'M 435 4.8 C 431 19, 433.5 36, 430.5 50.2'
          }
          stroke="var(--inkwash-463b2f,var(--theme-text-primary))"
          strokeOpacity="0.52"
          strokeWidth="1.25"
          strokeDasharray="8 3 4 5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  /* wide_banner (story cards and panels): parchment fill with a fixed-width CSS ink edge */
  const widePaperPath =
    'M 1.5 1.5 C 130 0.4, 295 1.8, 445 0.7 C 525 0.3, 572 1.2, 598.5 1.5 C 599.4 26, 598.3 55, 599 82.5 C 460 83.3, 295 82.2, 145 83.2 C 65 83.6, 22 82.8, 1.5 82.5 C 0.6 54, 1.7 28, 1.5 1.5 Z';

  return (
    <svg
      viewBox="0 0 600 84"
      preserveAspectRatio="none"
      className="theme-scroll-border-art pointer-events-none absolute inset-[6px] h-[calc(100%-12px)] w-[calc(100%-12px)] drop-shadow-[0_3px_5px_rgba(36,24,10,0.14)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`widePaper_${reactId}`} x1="0" y1="0" x2="1" y2="0.06">
          <stop offset="0%" stopColor="var(--inkwash-cfa972,var(--theme-warning))" />
          <stop offset="9%" stopColor="var(--inkwash-e4cb9f,var(--theme-text-primary))" />
          <stop offset="48%" stopColor="var(--inkwash-eeddc0,var(--theme-text-on-strong))" />
          <stop offset="88%" stopColor="var(--inkwash-e2c697,var(--theme-text-primary))" />
          <stop offset="100%" stopColor="var(--inkwash-c8a067,var(--theme-warning))" />
        </linearGradient>
        <radialGradient id={`wideMottle_${reactId}`} cx="52%" cy="46%" r="54%">
          <stop offset="0%" stopColor="var(--inkwash-f5ead4,var(--theme-text-on-strong))" stopOpacity="0.45" />
          <stop offset="72%" stopColor="var(--inkwash-d4b37e,var(--theme-warning))" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--inkwash-94713f,var(--theme-warning))" stopOpacity="0.28" />
        </radialGradient>
      </defs>

      <path d={widePaperPath} fill={`url(#widePaper_${reactId})`} />
      <path d={widePaperPath} fill={`url(#wideMottle_${reactId})`} />

    </svg>
  );
};

const DryBrushPanelSurface: React.FC<{ variant: 'paper' | 'ink' }> = ({ variant }) => {
  const isInk = variant === 'ink';
  const panelPath =
    'M 17 5 C 91 2, 167 5, 246 3 C 329 5, 409 2, 488 4 C 531 3, 566 4, 584 7 C 593 12, 590 25, 594 38 C 590 54, 596 70, 592 88 C 596 105, 590 122, 594 140 C 591 158, 588 169, 579 173 C 492 177, 413 173, 329 176 C 246 173, 166 178, 88 175 C 50 176, 26 174, 14 170 C 6 161, 11 145, 7 131 C 11 111, 5 96, 9 78 C 5 58, 11 43, 7 27 C 8 15, 9 8, 17 5 Z';

  return (
    <svg
      viewBox="0 0 600 180"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-[6px] -z-10 h-[calc(100%-12px)] w-[calc(100%-12px)] drop-shadow-[0_3px_5px_rgba(36,24,10,0.16)]"
      aria-hidden="true"
    >
      <path
        d={panelPath}
        fill={
          isInk
            ? 'var(--inkwash-2c2720,var(--theme-bg-surface-strong))'
            : 'var(--inkwash-f7efde,var(--theme-bg-surface-raised))'
        }
      />
    </svg>
  );
};

/* Aged horizontal scroll banner rendered as organic irregular parchment silhouette */
export const ParchmentScrollBox: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  borderMode?: 'compact_top' | 'compact_reads' | 'wide_banner';
}> = ({ children, className = '', onClick, borderMode = 'wide_banner' }) => {
  const inner = (
    <>
      <DryBrushScrollBorder mode={borderMode} />
      <div className="relative z-10">{children}</div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`theme-surface relative w-full px-4 py-3 text-left text-[var(--inkwash-231f1a,var(--theme-text-primary))] transition-transform duration-150 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer ${borderMode === 'wide_banner' ? 'ink-rough-box' : ''} ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <div className={`theme-surface relative px-4 py-3 text-[var(--inkwash-231f1a,var(--theme-text-primary))] ${borderMode === 'wide_banner' ? 'ink-rough-box' : ''} ${className}`}>
      {inner}
    </div>
  );
};

/* Bespoke inline SVG ink-wash & crimson seal book cover artwork */
export const StoryCoverArt: React.FC<{
  variant: Story['coverVariant'];
  sealText: string;
  title: string;
  format: Story['format'];
  customCoverUrl?: string;
}> = ({ variant, sealText, title, format, customCoverUrl }) => {
  const palettes: Record<
    Story['coverVariant'],
    { bg: string; mountain: string; accent: string; sun: string }
  > = {
    crimson_peak: {
      bg: 'from-[var(--cover-crimson-start)] via-[var(--cover-crimson-middle)] to-[var(--cover-crimson-end)]',
      mountain: 'var(--cover-crimson-mountain)',
      accent: 'var(--cover-crimson-accent)',
      sun: 'var(--cover-crimson-sun)',
    },
    bamboo_moon: {
      bg: 'from-[var(--cover-bamboo-start)] via-[var(--cover-bamboo-middle)] to-[var(--cover-bamboo-end)]',
      mountain: 'var(--cover-bamboo-mountain)',
      accent: 'var(--cover-bamboo-accent)',
      sun: 'var(--cover-bamboo-sun)',
    },
    jade_sword: {
      bg: 'from-[var(--cover-jade-start)] via-[var(--cover-jade-middle)] to-[var(--cover-jade-end)]',
      mountain: 'var(--cover-jade-mountain)',
      accent: 'var(--cover-jade-accent)',
      sun: 'var(--cover-jade-sun)',
    },
    lotus_scroll: {
      bg: 'from-[var(--cover-lotus-start)] via-[var(--cover-lotus-middle)] to-[var(--cover-lotus-end)]',
      mountain: 'var(--cover-lotus-mountain)',
      accent: 'var(--cover-lotus-accent)',
      sun: 'var(--cover-lotus-sun)',
    },
    ink_phoenix: {
      bg: 'from-[var(--cover-phoenix-start)] via-[var(--cover-phoenix-middle)] to-[var(--cover-phoenix-end)]',
      mountain: 'var(--cover-phoenix-mountain)',
      accent: 'var(--cover-phoenix-accent)',
      sun: 'var(--cover-phoenix-sun)',
    },
    azure_sea: {
      bg: 'from-[var(--cover-azure-start)] via-[var(--cover-azure-middle)] to-[var(--cover-azure-end)]',
      mountain: 'var(--cover-azure-mountain)',
      accent: 'var(--cover-azure-accent)',
      sun: 'var(--cover-azure-sun)',
    },
  };

  const p = palettes[variant];

  if (customCoverUrl) {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[var(--inkwash-2c251e,var(--theme-border))] bg-[var(--inkwash-2a241e,var(--theme-bg-surface-strong))] shadow-sm">
        <img src={customCoverUrl} alt={title} className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[var(--inkwash-2c251e,var(--theme-border))] bg-gradient-to-b ${p.bg} shadow-sm`}
    >
      <svg viewBox="0 0 150 200" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="105" cy="48" r="22" fill={p.sun} opacity="0.72" />
        <path
          d="M0 150 C35 120, 62 96, 86 118 C110 140, 128 92, 150 105 L150 200 L0 200 Z"
          fill={p.mountain}
          opacity="0.32"
        />
        <path
          d="M0 168 C42 135, 76 128, 108 148 C126 158, 138 132, 150 138 L150 200 L0 200 Z"
          fill={p.mountain}
          opacity="0.62"
        />
        {variant === 'bamboo_moon' || variant === 'jade_sword' ? (
          <g stroke={p.mountain} strokeWidth="2.5" strokeLinecap="round" opacity="0.82">
            <path d="M36 190 L42 62" />
            <path d="M41 112 L58 98" />
            <path d="M39 144 L23 130" />
            <path d="M54 190 L58 88" strokeWidth="1.8" />
          </g>
        ) : (
          <path
            d="M25 65 C48 45, 78 52, 92 75"
            stroke={p.accent}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        )}
        <ellipse cx="75" cy="145" rx="70" ry="12" fill="var(--inkwash-f5ecd9,var(--theme-text-on-strong))" opacity="0.48" />
      </svg>

      <div
        className="font-serif-literary absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-[2px] border border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] text-[11px] font-bold text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))] shadow-sm"
        title={title}
      >
        {sealText}
      </div>

      <div className="absolute inset-x-2 bottom-[19%] flex justify-center px-1 text-center">
        <span
          className="story-cover-title line-clamp-2 max-w-full text-[8.5px] leading-[1.12] font-bold tracking-[0.02em] text-[var(--inkwash-1c1916,var(--theme-text-primary))] md:text-[10.5px]"
          title={title}
        >
          {title}
        </span>
      </div>

      <div className="absolute right-1.5 bottom-1.5 rounded-[2px] bg-[var(--inkwash-1e1b18,var(--theme-bg-surface-strong))]/80 px-1.5 py-0.5 text-[9px] font-medium text-[var(--inkwash-f7f0e2,var(--theme-text-on-strong))]">
        {format === 'truyen_tranh' ? 'Tranh' : 'Chữ'}
      </div>
    </div>
  );
};

/* Primary Vermilion Calligraphy Action Button (replaces CSS-only pill buttons) */
export const VermilionSealButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}> = ({ children, onClick, type = 'button', disabled = false, className = '' }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`theme-primary-button relative inline-flex min-h-[42px] items-center justify-center gap-2 px-5 py-2 text-[13.5px] font-semibold text-[var(--inkwash-fdf8ee,var(--theme-text-on-strong))] whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-1e1b18,var(--theme-focus))] cursor-pointer ${className}`}
  >
    <VermilionBrushStrokeBg />
    <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  </button>
);

/* Secondary Sumi-Ink Rice-Paper Action Button */
export const SumiBrushButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  shapeSeed?: number;
}> = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  shapeSeed = 0,
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`theme-secondary-button relative inline-flex min-h-[40px] items-center justify-center gap-1.5 px-4 py-1.5 text-[13px] font-semibold text-[var(--inkwash-24201c,var(--theme-text-primary))] whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-97 active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer ${className}`}
  >
    <FormatPillInkBg variantSeed={shapeSeed} />
    <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
  </button>
);

/* Sub-screen Header with hand-brushed Back button */
export const ScreenHeader: React.FC<{
  title: string;
  subtitle?: string;
  onBack?: () => void;
  backLabel?: string;
  rightSlot?: React.ReactNode;
}> = ({ title, subtitle, onBack, backLabel = 'Quay lại', rightSlot }) => (
  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--inkwash-2a241e,var(--theme-border))]/15 pb-3.5">
    <div className="min-w-0 flex-1">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mb-2 inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-semibold text-[var(--inkwash-8e1711,var(--theme-danger))] transition-colors hover:text-[var(--inkwash-63100b,var(--theme-danger))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer"
        >
          <span aria-hidden="true">←</span>
          <span>{backLabel}</span>
        </button>
      )}
      <h1 className="font-serif-literary text-[22px] font-bold tracking-tight text-[var(--inkwash-1c1916,var(--theme-text-primary))] sm:text-[25px]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-0.5 text-[13.5px] leading-relaxed text-[var(--inkwash-4e463c,var(--theme-text-primary))]">{subtitle}</p>
      )}
    </div>
    {rightSlot && <div className="shrink-0">{rightSlot}</div>}
  </div>
);

/* Square Vermilion Seal Stamp (Triện Đỏ) */
export const SealStampBadge: React.FC<{
  text: string;
  size?: 'sm' | 'md';
}> = ({ text, size = 'sm' }) => (
  <span
    className={`font-serif-literary inline-flex items-center justify-center rounded-[2px] border border-[var(--inkwash-8e1711,var(--theme-border-accent))] bg-[var(--inkwash-a41d17,var(--theme-bg-accent))] font-bold text-[var(--inkwash-faf4e8,var(--theme-text-on-strong))] shadow-xs select-none ${
      size === 'md' ? 'px-2.5 py-1 text-[12px]' : 'px-1.5 py-0.5 text-[10.5px]'
    }`}
  >
    {text}
  </span>
);

/* Reusable Parchment Modal / Bottom Sheet Shell */
export const ParchmentModalShell: React.FC<{
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  headerRight?: React.ReactNode;
}> = ({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-2xl',
  headerRight,
}) => createPortal(
  <div
    className="bottom-nav-safe-overlay fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-5"
    role="dialog"
    aria-modal="true"
    aria-label={title}
  >
    <div
      className={`bottom-nav-safe-panel parchment-canvas relative isolate flex max-h-[92vh] w-full ${maxWidthClass} flex-col overflow-hidden shadow-2xl`}
    >
      <DryBrushPanelSurface variant="paper" />
      {/* Top Drag Handle on mobile */}
      <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-[var(--inkwash-2a241e,var(--theme-bg-surface-strong))]/25 sm:hidden" aria-hidden="true" />
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[var(--inkwash-2a241e,var(--theme-border))]/20 px-5 py-3.5">
        <div className="min-w-0">
          <h2 className="font-serif-literary truncate text-[18px] font-bold text-[var(--inkwash-1e1b18,var(--theme-text-primary))] sm:text-[20px]">
            {title}
          </h2>
          {subtitle && (
            <p className="truncate text-[12px] text-[var(--inkwash-5e5446,var(--theme-text-primary))]">{subtitle}</p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {headerRight}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--inkwash-1e1b18,var(--theme-text-primary))] transition-colors hover:bg-[var(--inkwash-1e1b18,var(--theme-bg-surface-strong))]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-a41d17,var(--theme-focus))] cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
    </div>
  </div>,
  document.body
);

/* Reusable Tab Bar using InkBrushButton */
export const InkSegmentedTabs: React.FC<{
  tabs: { key: string; label: string }[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}> = ({ tabs, activeKey, onChange, className = '' }) => (
  <div className={`theme-text-segment no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap ${className}`}>
    {tabs.map((tab, idx) => (
      <InkBrushButton
        key={tab.key}
        active={activeKey === tab.key}
        onClick={() => onChange(tab.key)}
        shapeSeed={idx}
      >
        {tab.label}
      </InkBrushButton>
    ))}
  </div>
);

/* Dark Charcoal Sumi-Ink Hero Card matching Sáng tác ("KÝ QUỸ TÁC PHẨM") & Hồ sơ ("CHỨNG CHỈ HIỆU LỰC") */
export const DarkInkCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`theme-surface theme-dark-ink-card relative isolate ink-rough-box px-5 py-4 text-[var(--inkwash-f5ebd6,var(--theme-text-on-strong))] ${className}`}
  >
    <DryBrushPanelSurface variant="ink" />
    {children}
  </div>
);

/* Soft Translucent Cream Parchment Card matching Tủ sách KPI bar & empty states */
export const SoftCreamCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`theme-surface relative isolate ink-rough-box px-4 py-3.5 text-[var(--inkwash-1e1b18,var(--theme-text-primary))] ${className}`}
  >
    <DryBrushPanelSurface variant="paper" />
    {children}
  </div>
);

/* Full-width Golden Aged Scroll Brush Button matching "Xem chi tiết" inside DarkInkCard */
export const GoldenBrushButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}> = ({ children, onClick, type = 'button', className = '' }) => (
  <button
    type={type}
    onClick={onClick}
    className={`theme-secondary-button relative flex min-h-[40px] w-full items-center justify-center gap-2 px-4 py-2 text-[13.5px] font-semibold text-[var(--inkwash-1e1b18,var(--theme-text-primary))] transition-transform duration-150 hover:brightness-105 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--inkwash-e7d1aa,var(--theme-focus))] cursor-pointer ${className}`}
  >
    <DryBrushScrollBorder mode="search" />
    <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  </button>
);

/* Segmented Tab Bar wrapped inside a continuous aged dry-brush scroll track (matching Tủ sách & Sáng tác) */
export const SegmentedInkTrack: React.FC<{
  tabs: { key: string; label: string }[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}> = ({ tabs, activeKey, onChange, className = '' }) => (
  <div className={`theme-segmented-track relative flex min-h-[46px] items-center rounded-full p-1 ${className}`}>
    <DryBrushScrollBorder mode="search" />
    <div
      className="no-scrollbar relative z-10 grid w-full auto-cols-fr grid-flow-col items-center gap-1 overflow-x-auto"
    >
      {tabs.map((tab, idx) => {
        const isActive = activeKey === tab.key;
        if (isActive) {
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed="true"
              data-active="true"
              onClick={() => onChange(tab.key)}
              className="relative inline-flex min-h-[36px] items-center justify-center px-3 py-1.5 text-[12.5px] font-semibold text-[var(--inkwash-fdf8ee,var(--theme-text-on-strong))] whitespace-nowrap transition-transform active:scale-[0.98] cursor-pointer sm:text-[13px]"
            >
              <VermilionBrushStrokeBg />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        }
        return (
          <button
            key={tab.key}
            type="button"
            aria-pressed="false"
            data-active="false"
            onClick={() => onChange(tab.key)}
            className="relative inline-flex min-h-[36px] items-center justify-center px-2.5 py-1.5 text-[12.5px] font-medium text-[var(--inkwash-24201c,var(--theme-text-primary))] whitespace-nowrap transition-colors hover:text-[var(--inkwash-8e1711,var(--theme-danger))] cursor-pointer sm:text-[13px]"
          >
            {tabs.length <= 4 && idx > 0 && (
              <span className="sr-only">|</span>
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);


