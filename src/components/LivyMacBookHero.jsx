import React, { useState, useEffect, useRef } from 'react';

const SLIDES = [
  {
    id: 'full-dashboard',
    label: 'Full Dashboard',
    src: '/images/livy-ui/google-pay-transaction-full.webp',
    scrollable: true,
    durationMs: 16000,
  },
  {
    id: 'sql-studio',
    label: 'SQL Studio',
    src: '/images/livy-ui/03-sql-studio-duckdb.webp',
    cropChrome: true,
  },
  {
    id: 'benchmark-showcase',
    label: 'Benchmark Demo',
    src: '/images/livy-ui/livy-ui-benchmark-widget-showcase.webp',
    scrollable: true,
    durationMs: 24000,
  },
  {
    id: 'workspace-home',
    label: 'Home',
    src: '/images/livy-ui/01-workspace-home.webp',
    cropChrome: true,
  },
];

export const LivyMacBookHero = () => {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 6, y: -10 });
  const scrollContainerRef = useRef(null);

  const current = SLIDES[active];

  const goPrev = () => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActive((i) => (i + 1) % SLIDES.length);

  // Auto-advance slides (gives scrollable slides extra time to pan)
  useEffect(() => {
    if (isHovered) return;
    const delay = current.durationMs ?? 5000;
    const id = setTimeout(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, delay);
    return () => clearTimeout(id);
  }, [active, isHovered, current.durationMs]);

  // Reset scroll position when switching onto a scrollable slide
  useEffect(() => {
    if (current.scrollable && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [active, current.scrollable]);

  // Smooth auto-scroll pan for full vertical dashboard slides
  useEffect(() => {
    if (!current.scrollable || isHovered) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    let rafId;
    let direction = 1;
    let pauseUntil = performance.now() + 900;
    let lastTime = performance.now();
    const speedPxPerSec = 95;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (now >= pauseUntil) {
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll > 0) {
          el.scrollTop += direction * speedPxPerSec * dt;
          if (el.scrollTop >= maxScroll - 1) {
            el.scrollTop = maxScroll;
            direction = -1;
            pauseUntil = now + 1500;
          } else if (el.scrollTop <= 0) {
            el.scrollTop = 0;
            direction = 1;
            pauseUntil = now + 1200;
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, current.scrollable, isHovered]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10 + 4, y: nx * 14 });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 6, y: -10 });
  };

  const notchExpanded = isHovered || current.scrollable;

  return (
    <div
      className="flex flex-col items-center gap-5 w-full select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle Featured Label */}
      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
        <span className="w-1.5 h-1.5 rounded-full bg-theme-primary" />
        Livy UI
      </span>

      {/* 3D Perspective Stage */}
      <div style={{ perspective: '1400px' }} className="w-full max-w-3xl">
        <div
          className="transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* MacBook Lid / Screen */}
          <div className="relative mx-auto w-[92%] rounded-t-2xl border-[8px] md:border-[10px] border-neutral-900 bg-black shadow-2xl ring-1 ring-black/20 dark:ring-white/15">
            {/* 16:10 Screen Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-md rounded-b-sm bg-neutral-950">
              {/* Interactive Dynamic Notch */}
              <div
                className={`absolute top-0 left-1/2 -translate-x-1/2 z-30 bg-neutral-900 rounded-b-xl flex items-center justify-center transition-all duration-300 ease-out shadow-md ${
                  notchExpanded
                    ? 'h-5 px-2.5 gap-1.5 min-w-[136px] border-x border-b border-white/10'
                    : 'h-4 w-24 gap-1.5'
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0 items-center justify-center rounded-full bg-neutral-800 ring-1 ring-white/10">
                  <span className={`h-1 w-1 rounded-full ${isHovered ? 'bg-amber-400' : 'bg-emerald-400/90'}`} />
                </span>

                {notchExpanded && (
                  <div className="flex items-center gap-2 text-[10px] font-medium text-neutral-200 whitespace-nowrap leading-none">
                    <span className="truncate max-w-[110px]">{current.label}</span>
                    {current.scrollable && (
                      <i
                        className={`fas ${
                          isHovered ? 'fa-pause text-amber-400' : 'fa-arrows-alt-v text-emerald-400'
                        } text-[9px]`}
                        title={isHovered ? 'Paused — scroll freely' : 'Auto-scrolling'}
                      />
                    )}
                    <span className="text-neutral-500 tabular-nums">
                      {active + 1}/{SLIDES.length}
                    </span>
                  </div>
                )}
              </div>

              {SLIDES.map((slide, idx) =>
                slide.scrollable ? (
                  <div
                    key={slide.id}
                    ref={idx === active ? scrollContainerRef : null}
                    className={`absolute inset-0 overflow-y-auto no-scrollbar transition-opacity duration-500 ${
                      idx === active ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={`Livy UI — ${slide.label}`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="w-full h-auto block"
                    />
                  </div>
                ) : (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
                      idx === active ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={`Livy UI — ${slide.label}`}
                      loading="lazy"
                      className={`absolute left-0 w-full object-cover object-top ${
                        slide.cropChrome
                          ? '-top-[10.8%] h-[111%]'
                          : 'top-0 h-full'
                      }`}
                    />
                  </div>
                )
              )}
            </div>
          </div>

          {/* MacBook Base / Hinge */}
          <div className="relative mx-auto h-3 md:h-3.5 w-full rounded-b-xl bg-gradient-to-b from-neutral-500 via-neutral-600 to-neutral-800 dark:from-neutral-600 dark:via-neutral-700 dark:to-neutral-800 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)]">
            <div className="mx-auto h-1.5 w-24 md:w-28 rounded-b-md bg-neutral-900/70" />
          </div>
        </div>
      </div>

      {/* Minimal Dot Indicators + Prev / Next Arrows */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="w-7 h-7 rounded-full flex items-center justify-center text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <i className="fas fa-chevron-left text-[10px]" />
        </button>

        <div className="flex items-center gap-2">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`View ${slide.label}`}
              title={slide.label}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === active
                  ? 'w-6 bg-theme-primary'
                  : 'w-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="w-7 h-7 rounded-full flex items-center justify-center text-gray-500 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <i className="fas fa-chevron-right text-[10px]" />
        </button>
      </div>
    </div>
  );
};

export default LivyMacBookHero;
