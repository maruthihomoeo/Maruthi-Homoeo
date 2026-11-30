import React, { useState, useRef, useEffect } from 'react';

export default function TreatmentCardsCarousel({
  items = [],
  onSelectItem,
  ctaLabel = 'Enquire About Care'
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [stepX, setStepX] = useState(215);

  const stageRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, lockedAxis: null });

  const total = items.length;

  // Responsive horizontal spacing for 3D Coverflow wings
  useEffect(() => {
    const updateSpacing = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth;
      if (w < 520) setStepX(128);
      else if (w < 840) setStepX(175);
      else setStepX(225);
    };
    updateSpacing();
    window.addEventListener('resize', updateSpacing);
    return () => window.removeEventListener('resize', updateSpacing);
  }, []);

  if (total === 0) return null;

  const safeIndex = activeIndex % total;

  const goNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e) => {
    if (total <= 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, lockedAxis: null };
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || total <= 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (!touchStartRef.current.lockedAxis) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        touchStartRef.current.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
    }

    if (touchStartRef.current.lockedAxis === 'x') {
      setDragX(Math.max(-220, Math.min(220, dx)));
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    if (touchStartRef.current.lockedAxis === 'x') {
      if (dragX < -42) {
        goNext();
      } else if (dragX > 42) {
        goPrev();
      }
    }
    setDragX(0);
    setIsDragging(false);
    touchStartRef.current.lockedAxis = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const getSignedOffset = (idx) => {
    let diff = idx - safeIndex;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  };

  const dragOffset = dragX / Math.max(stepX, 160);

  return (
    <div
      className="space-y-5 focus:outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Treatment Coverflow Carousel"
    >
      {/* 3D Coverflow Stage with Desktop Flanking Buttons */}
      <div className="relative flex items-center justify-center">
        {/* Desktop Left Button */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous treatment"
            className="hidden md:flex absolute left-1 lg:left-4 z-40 btn-icon backdrop-blur"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* 3D Perspective Stage */}
        <div
          ref={stageRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={{ perspective: '1200px' }}
          className="relative w-full h-[430px] sm:h-[465px] overflow-hidden flex items-center justify-center select-none touch-pan-y"
        >
          <div
            className="relative w-[264px] sm:w-[310px] lg:w-[340px] h-[400px] sm:h-[435px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {items.map((t, idx) => {
              const rawDiff = getSignedOffset(idx);
              const eff = rawDiff + dragOffset;
              const absEff = Math.abs(eff);
              const isCenter = rawDiff === 0;
              const isOrangeAccent = idx % 2 === 0;

              // Coverflow 3D geometry
              const clampedAbs = Math.min(absEff, 3);
              const translateX = eff * stepX;
              const translateZ = -clampedAbs * 115;
              const rotateY = Math.max(-48, Math.min(48, -eff * 32));
              const scale = Math.max(0.68, 1 - clampedAbs * 0.13);
              const zIndex = Math.round(30 - clampedAbs * 10);

              let opacity = 0;
              if (absEff <= 1.2) opacity = 1 - absEff * 0.08;
              else if (absEff <= 2.3) opacity = stepX < 150 ? 0.45 : 0.78 - (absEff - 1.2) * 0.25;

              const isInteractive = absEff <= 2.2;

              return (
                <article
                  key={t.id}
                  onClick={!isCenter && isInteractive ? () => setActiveIndex(idx) : undefined}
                  aria-label={!isCenter && isInteractive ? `Focus ${t.title}` : undefined}
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`
                  }}
                  className={`absolute inset-0 rounded-3xl bg-white border overflow-hidden flex flex-col justify-between ${isCenter
                    ? 'border-saffron-400 shadow-2xl'
                    : 'border-sand shadow-lg brightness-[0.96] hover:brightness-100'
                    } ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'} ${!isCenter && isInteractive ? 'cursor-pointer' : ''
                    } ${isDragging
                      ? 'transition-none'
                      : 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    }`}
                >
                  {/* Card Photo Header */}
                  <div className="relative h-40 sm:h-44 w-full shrink-0 overflow-hidden bg-sage-100">
                    <img
                      src={t.image}
                      alt={t.title}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/images/botanicals-dropper.jpeg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur shadow-xs border ${isOrangeAccent
                          ? 'bg-saffron-50/95 text-saffron-600 border-saffron-200'
                          : 'bg-sage-50/95 text-sage-700 border-sage-200'
                          }`}
                      >
                        {t.category}
                      </span>
                      {isCenter && (
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-ink/65 text-white backdrop-blur">
                          {String(idx + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-ink leading-snug line-clamp-2 min-h-[2.75rem] sm:min-h-[3.15rem]">
                        {t.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed line-clamp-3 mt-1.5">
                        {t.summary}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-auto pt-2.5">
                        {t.tags.slice(0, 3).map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="text-xs font-medium px-2 py-0.5 rounded-xl bg-alabaster border border-sand text-muted"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2.5 mt-2.5 border-t border-sand/60">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectItem?.(t);
                        }}
                        className={`w-full group/btn active:scale-95 ${isCenter
                          ? 'btn-primary'
                          : 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-saffron-50 text-saffron-600 border border-saffron-300 text-sm font-semibold shadow-xs transition-colors cursor-pointer'
                          }`}
                      >
                        <span>{ctaLabel}</span>
                        <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Desktop Right Button */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next treatment"
            className="hidden md:flex absolute right-1 lg:right-4 z-40 btn-icon backdrop-blur"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom Controls: Mobile Swipe Controls + Progress Indicator */}
      {total > 1 && (
        <div className="flex flex-col items-center gap-3">
          {/* Mobile Prev/Next Buttons */}
          <div className="flex md:hidden items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous treatment"
              className="btn-icon"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next treatment"
              className="btn-icon"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-3 text-xs font-semibold text-muted" aria-live="polite">
            <span>{safeIndex + 1} / {total}</span>
            <div className="w-28 h-1.5 rounded-full bg-sand overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-saffron-500 rounded-full transition-all duration-300"
                style={{ width: `${((safeIndex + 1) / total) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
