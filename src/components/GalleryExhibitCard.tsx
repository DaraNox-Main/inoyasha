import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { GalleryExhibit } from '../types/profile';
import { resolveAssetUrl } from '../utils/assetUrl';

interface GalleryFortuneCardProps {
  exhibit: GalleryExhibit;
  indexNumber: number;
  onOpen: () => void;
}

export const GalleryFortuneCard: React.FC<GalleryFortuneCardProps> = ({
  exhibit,
  indexNumber,
  onOpen,
}) => {
  return (
    <article className="h-full">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Mở lệnh bài ${indexNumber}: ${exhibit.title}`}
        className="group relative w-full h-full min-h-[300px] flex flex-col items-stretch text-center bg-transparent border-0 p-0 transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-[#e8c47c] rounded-sm cursor-pointer"
      >
        {/* Top Ornate Cloud & Guardian Crest (Lệnh bài top) */}
        <div className="relative w-full shrink-0 select-none pointer-events-none">
          <svg
            viewBox="0 0 220 94"
            className="w-full h-auto block drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
            aria-hidden="true"
          >
            {/* Outer Lệnh Bài Crown Silhouette */}
            <path
              d="M110 3 L123 14 Q142 15 154 27 Q175 26 186 40 Q207 43 210 56 Q211 69 194 72 L192 94 L28 94 L26 72 Q9 69 10 56 Q13 43 34 40 Q45 26 66 27 Q78 15 97 14 Z"
              fill="#0c221f"
              stroke="#e8c47c"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Inner Stepped Cloud Layer */}
            <path
              d="M110 10 L120 19 Q138 20 148 31 Q168 31 177 43 Q197 46 200 56 Q200 64 186 66 L186 94 L34 94 L34 66 Q20 64 20 56 Q23 46 43 43 Q52 31 72 31 Q82 20 100 19 Z"
              fill="#6f1106"
              fillOpacity="0.82"
              stroke="#e8c47c"
              strokeWidth="1.2"
              strokeOpacity="0.85"
            />
            {/* Top Lotus Tip Ornament */}
            <path
              d="M110 13 Q116 20 110 27 Q104 20 110 13 Z"
              fill="#e8c47c"
            />
            {/* Auspicious Cloud Volutes Left & Right */}
            <path
              d="M38 58 Q25 58 25 50 Q25 43 35 44 Q43 44 43 52 Q43 56 38 56 M182 58 Q195 58 195 50 Q195 43 185 44 Q177 44 177 52 Q177 56 182 56"
              fill="none"
              stroke="#e8c47c"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M52 44 Q52 33 66 35 Q76 36 76 46 M168 44 Q168 33 154 35 Q144 36 144 46"
              fill="none"
              stroke="#e8c47c"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Guardian Brow / Crest Apron */}
            <path
              d="M46 66 Q76 58 110 62 Q144 58 174 66 L168 82 Q142 74 110 89 Q78 74 52 82 Z"
              fill="#091c1a"
              stroke="#e8c47c"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Pillar Capitals Connecting to Shaft */}
            <rect x="26" y="72" width="16" height="22" fill="#091c1a" stroke="#e8c47c" strokeWidth="1.4" />
            <line x1="31" y1="74" x2="31" y2="94" stroke="#e8c47c" strokeWidth="1.4" />
            <line x1="37" y1="74" x2="37" y2="94" stroke="#e8c47c" strokeWidth="1.1" />
            <rect x="178" y="72" width="16" height="22" fill="#091c1a" stroke="#e8c47c" strokeWidth="1.4" />
            <line x1="183" y1="74" x2="183" y2="94" stroke="#e8c47c" strokeWidth="1.1" />
            <line x1="189" y1="74" x2="189" y2="94" stroke="#e8c47c" strokeWidth="1.4" />
            {/* Fangs / Lower Crest Accents */}
            <path
              d="M84 82 L88 91 L94 84 M136 82 L132 91 L126 84"
              fill="#e8c47c"
              fillOpacity="0.85"
            />
          </svg>

          {/* Centered Order Number inside Crest Medallion */}
          <span className="absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center min-w-[30px] h-[30px] px-1.5 rounded-full border border-[#e8c47c] bg-[#150504] text-[#e8c47c] font-['Shippori_Mincho',Georgia,serif] font-bold text-[15px] leading-none shadow-[0_0_10px_rgba(232,196,124,0.3)] group-hover:scale-105 transition-transform">
            {indexNumber}
          </span>
        </div>

        {/* Middle Vertical Pillared Body (Narrower than flared crest/base, matching Lệnh bài) */}
        <div className="relative flex-1 mx-[11.8%] -my-[1px] bg-[var(--card)] backdrop-blur-md border-x-[2px] border-[#e8c47c] flex items-center justify-center px-3 py-4 shadow-[0_12px_26px_rgba(0,0,0,0.42)] group-hover:border-[#f6e9cc] transition-colors">
          {/* Inner Vertical Column Stripes */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[4px] w-[3px] border-x border-[#e8c47c]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-[4px] w-[3px] border-x border-[#e8c47c]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1 inset-x-[10px] border-x border-[#e8c47c]/20"
          />

          {/* Centered Car Name Only */}
          <h3 className="relative z-10 m-0 font-display font-bold text-[13px] sm:text-[13.5px] leading-snug text-[#f6e9cc] group-hover:text-[#e8c47c] transition-colors break-words">
            {exhibit.title}
          </h3>
        </div>

        {/* Bottom Cloud Finial (Lệnh bài tail) */}
        <div className="relative w-full shrink-0 select-none pointer-events-none">
          <svg
            viewBox="0 0 220 62"
            className="w-full h-auto block drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
            aria-hidden="true"
          >
            {/* Pillar Bases */}
            <rect x="26" y="0" width="16" height="14" fill="#091c1a" stroke="#e8c47c" strokeWidth="1.4" />
            <line x1="31" y1="0" x2="31" y2="14" stroke="#e8c47c" strokeWidth="1.4" />
            <rect x="178" y="0" width="16" height="14" fill="#091c1a" stroke="#e8c47c" strokeWidth="1.4" />
            <line x1="189" y1="0" x2="189" y2="14" stroke="#e8c47c" strokeWidth="1.4" />
            {/* Inner Body Continuation */}
            <rect x="42" y="0" width="136" height="22" fill="#0c221f" />
            {/* Outer Flared Cloud Base Silhouette */}
            <path
              d="M26 11 Q9 14 10 26 Q11 36 30 37 Q42 48 66 47 Q86 55 110 60 Q134 55 154 47 Q178 48 190 37 Q209 36 210 26 Q211 14 194 11 L178 14 L178 24 Q158 34 110 38 Q62 34 42 24 L42 14 Z"
              fill="#0c221f"
              stroke="#e8c47c"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Inner Crimson/Gold Cloud Detail */}
            <path
              d="M36 22 Q20 22 20 28 Q20 33 34 33 Q47 42 69 41 Q89 49 110 53 Q131 49 151 41 Q173 42 186 33 Q200 33 200 28 Q200 22 184 22"
              fill="#6f1106"
              fillOpacity="0.6"
              stroke="#e8c47c"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Bottom Cloud Spirals */}
            <path
              d="M36 27 Q29 27 29 23 Q29 20 35 20 M184 27 Q191 27 191 23 Q191 20 185 20"
              fill="none"
              stroke="#e8c47c"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M95 45 L110 52 L125 45"
              fill="none"
              stroke="#e8c47c"
              strokeWidth="1.3"
            />
          </svg>
        </div>
      </button>
    </article>
  );
};

interface GalleryExhibitCardProps {
  exhibit: GalleryExhibit;
  exhibitNumber?: number;
  onClose?: () => void;
  onOpenLightbox: (exhibit: GalleryExhibit, startIndex: number) => void;
}

function renderFormattedLine(line: string, idx: number) {
  const trimmed = line.trim();
  if (!trimmed) return null;

  if (/^\d+\.\s+/.test(trimmed)) {
    return (
      <h4
        key={idx}
        className="font-display text-[17px] font-bold text-[#e8c47c] mt-5 mb-2"
      >
        {trimmed}
      </h4>
    );
  }

  if (trimmed.startsWith('•')) {
    const content = trimmed.replace(/^•\s*/, '');
    const colonIdx = content.indexOf(':');
    if (colonIdx > 0 && colonIdx < 40) {
      const lead = content.slice(0, colonIdx + 1);
      const rest = content.slice(colonIdx + 1);
      return (
        <div key={idx} className="flex gap-2.5 text-[14.5px] leading-relaxed mb-2 pl-1">
          <span className="text-[#e8c47c] shrink-0" aria-hidden="true">
            •
          </span>
          <p className="m-0">
            <strong className="font-semibold text-[#f6e9cc]">{lead}</strong>
            {rest}
          </p>
        </div>
      );
    }
    return (
      <div key={idx} className="flex gap-2.5 text-[14.5px] leading-relaxed mb-2 pl-1">
        <span className="text-[#e8c47c] shrink-0" aria-hidden="true">
          •
        </span>
        <p className="m-0">{content}</p>
      </div>
    );
  }

  return (
    <p key={idx} className="text-[14.5px] leading-relaxed mb-2.5">
      {trimmed}
    </p>
  );
}

export const GalleryExhibitCard: React.FC<GalleryExhibitCardProps> = ({
  exhibit,
  exhibitNumber,
  onClose,
  onOpenLightbox,
}) => {
  const media = exhibit.media;
  const firstVideoIdx = media.findIndex((m) => m.type === 'video');
  const [currentIndex, setCurrentIndex] = useState(() => (firstVideoIdx >= 0 ? firstVideoIdx : 0));
  const touchStartX = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const safeIndex = media.length > 0 ? Math.min(currentIndex, media.length - 1) : 0;
  const currentItem = media[safeIndex];

  useEffect(() => {
    if (currentItem?.type !== 'video') return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const attemptPlay = async () => {
      try {
        await videoEl.play();
      } catch {
        videoEl.muted = true;
        try {
          await videoEl.play();
        } catch {
          // Ignore if playback is strictly disallowed
        }
      }
    };
    void attemptPlay();
  }, [currentItem?.id, currentItem?.type]);

  const goPrev = () => {
    if (media.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const goNext = () => {
    if (media.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % media.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <article className="ap-proj m-0">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          {typeof exhibitNumber === 'number' && (
            <span className="inline-flex items-center justify-center min-w-[32px] h-[32px] px-2 rounded-[3px] border border-[#e8c47c] bg-[#6f1106]/85 text-[#e8c47c] font-['Shippori_Mincho',Georgia,serif] font-bold text-sm leading-none shrink-0">
              {exhibitNumber}
            </span>
          )}
          <h3 className="font-display text-[19px] sm:text-[22px] font-bold text-[#e8c47c] m-0 leading-snug">
            {exhibit.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {media.length > 0 && (
            <span className="font-display text-xs tracking-wider text-[#d8c08e] tabular-nums">
              {safeIndex + 1} / {media.length}
            </span>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng thẻ"
              className="p-1.5 rounded-md border border-[#e8c47c]/35 text-[#f6e9cc] hover:bg-white/10 hover:border-[#e8c47c] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Exhibition Art Frame */}
      {currentItem ? (
        <div className="p-2.5 sm:p-3 rounded-[4px] border border-[#e8c47c]/75 bg-[#071513]/90 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
          <div
            className="relative aspect-[16/10] w-full bg-black/80 border border-[#e8c47c]/30 overflow-hidden select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {currentItem.type === 'video' ? (
              <video
                ref={videoRef}
                key={currentItem.id}
                src={resolveAssetUrl(currentItem.url)}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="w-full h-full object-contain"
              />
            ) : (
              <img
                key={currentItem.id}
                src={resolveAssetUrl(currentItem.url)}
                alt={currentItem.caption || exhibit.title}
                referrerPolicy="no-referrer"
                onClick={() => onOpenLightbox(exhibit, safeIndex)}
                className="w-full h-full object-contain cursor-zoom-in transition-opacity duration-200"
              />
            )}

            {media.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Ảnh trước"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 border border-[#e8c47c]/50 text-[#f6e9cc] grid place-items-center cursor-pointer transition-transform active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Ảnh tiếp theo"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 border border-[#e8c47c]/50 text-[#f6e9cc] grid place-items-center cursor-pointer transition-transform active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => onOpenLightbox(exhibit, safeIndex)}
              aria-label="Xem toàn màn hình"
              className="absolute top-2.5 right-2.5 w-8 h-8 rounded-md bg-black/65 hover:bg-black/85 border border-[#e8c47c]/40 text-[#e8c47c] grid place-items-center cursor-pointer"
              title="Xem toàn màn hình"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Caption & Navigation Hint */}
          <div className="flex items-center justify-between gap-3 pt-2.5 pb-1 px-1 text-xs text-[#d8c08e]">
            <span className="truncate font-display">
              {currentItem.caption || exhibit.title}
            </span>
            {media.length > 1 && (
              <span className="shrink-0 opacity-80 hidden sm:inline">
                Lướt hoặc chọn ảnh bên dưới
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {media.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pt-2 pb-1 cms-scroll">
              {media.map((item, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={item.caption || `Mục ${idx + 1}`}
                    className={`relative flex-none w-16 h-12 rounded-[2px] overflow-hidden border transition-all cursor-pointer ${
                      active
                        ? 'border-[#e8c47c] ring-1 ring-[#e8c47c] opacity-100'
                        : 'border-[#e8c47c]/25 opacity-60 hover:opacity-95'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <div className="w-full h-full bg-[#112c29] relative flex items-center justify-center">
                        <video
                          src={resolveAssetUrl(item.url)}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover opacity-75"
                        />
                        <span className="absolute inset-0 grid place-items-center bg-black/30">
                          <Play className="w-4 h-4 text-[#e8c47c] fill-[#e8c47c]" />
                        </span>
                      </div>
                    ) : (
                      <img
                        src={resolveAssetUrl(item.url)}
                        alt={item.caption || `Ảnh ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 text-center border border-dashed border-[#e8c47c]/40 rounded text-sm text-[#d8c08e]">
          Chưa có hình ảnh hoặc video trong triển lãm này.
        </div>
      )}

      {/* Exhibit Story / Description */}
      {exhibit.description && (
        <div className="mt-5 pt-4 border-t border-[#e8c47c]/25 text-[#f6e9cc]">
          {exhibit.description.split('\n').map((line, idx) => renderFormattedLine(line, idx))}
        </div>
      )}
    </article>
  );
};
