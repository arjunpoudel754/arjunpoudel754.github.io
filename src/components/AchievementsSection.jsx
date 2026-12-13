import { useEffect, useRef, useState } from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function AchievementsSection() {
  const timelineRef = useRef(null);
  const itemRefs = useRef([]);
  const maxProgressRef = useRef(0);
  const completedRef = useRef(false);

  const [beamProgress, setBeamProgress] = useState(0);
  const [revealedItems, setRevealedItems] = useState(() =>
    ACHIEVEMENTS.map(() => false)
  );
  const [beamFadedOut, setBeamFadedOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      maxProgressRef.current = 100;
      completedRef.current = true;
      setBeamProgress(100);
      setRevealedItems(ACHIEVEMENTS.map(() => true));
      setBeamFadedOut(true);
      return;
    }

    let fadeTimer = null;

    const updateTrace = () => {
      if (completedRef.current) return;

      const timelineEl = timelineRef.current;
      if (!timelineEl) return;

      const rect = timelineEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalHeight = Math.max(1, rect.height);

      // Lead tip moves down smoothly as the user scrolls past the timeline for the first time
      const rawProgress =
        Math.max(0, Math.min(1, (vh * 0.68 - rect.top) / totalHeight)) * 100;

      if (rawProgress <= maxProgressRef.current) {
        return;
      }

      const nextProgress = rawProgress >= 99 ? 100 : rawProgress;
      maxProgressRef.current = nextProgress;
      setBeamProgress(nextProgress);

      // Reveal each achievement strictly as the downward beam reaches its timeline dot
      setRevealedItems((prev) => {
        let changed = false;
        const next = prev.map((alreadyRevealed, idx) => {
          if (alreadyRevealed) return true;
          if (nextProgress >= 99) {
            changed = true;
            return true;
          }
          const itemEl = itemRefs.current[idx];
          if (!itemEl) return false;
          const dotOffset = itemEl.offsetTop + 24;
          const threshold = (dotOffset / Math.max(1, timelineEl.offsetHeight)) * 100;
          if (nextProgress >= threshold) {
            changed = true;
            return true;
          }
          return false;
        });
        return changed ? next : prev;
      });

      if (nextProgress >= 100) {
        completedRef.current = true;
        fadeTimer = setTimeout(() => {
          setBeamFadedOut(true);
        }, 450);
      }
    };

    updateTrace();
    window.addEventListener('scroll', updateTrace, { passive: true });
    window.addEventListener('resize', updateTrace, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateTrace);
      window.removeEventListener('resize', updateTrace);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, []);

  return (
    <section
      id="achievements"
      className="bg-surface-secondary py-16 lg:py-24 border-t border-outline"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 space-y-8 sm:space-y-10">
        <div className="space-y-2 md:text-center reveal-on-scroll">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-tight text-on-surface">
            Milestones &amp; Achievements
          </h2>
          <p className="text-[15px] leading-6 md:text-lg md:leading-7 text-on-surface-muted max-w-2xl md:mx-auto">
            Verified certifications, industry internships, and academic milestones along my engineering journey.
          </p>
        </div>

        {/* Center Vertical Timeline on Desktop / Left Rail on Mobile */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Static background track */}
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-outline" />

          {/* Illuminated cyan trace path left behind by the beam */}
          <div
            className="absolute left-3 md:left-1/2 top-0 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-electric-violet via-neon-cyan/80 to-neon-cyan transition-[height] duration-75 ease-out"
            style={{ height: `${beamProgress}%` }}
          />

          {/* Moving cyan light tracing beam (first scroll only) */}
          {!beamFadedOut && beamProgress > 0 && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-3 md:left-1/2 -translate-x-1/2 z-20 transition-opacity duration-500 ${
                beamProgress >= 100 ? 'opacity-0' : 'opacity-100'
              }`}
              style={{ top: `${beamProgress}%` }}
            >
              {/* Trailing cyan light streak */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-16 rounded-full bg-gradient-to-b from-transparent via-neon-cyan/90 to-white shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
              {/* Soft outer cyan bloom */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-neon-cyan/40 blur-[6px]" />
              {/* Bright leading light core */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#22D3EE,0_0_22px_#22D3EE]" />
            </div>
          )}

          <div className="space-y-6 sm:space-y-8">
            {ACHIEVEMENTS.map((item, idx) => {
              const isLeft = item.side === 'left';
              const isCyan = item.dotColor === 'cyan';
              const isRevealed = revealedItems[idx];

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
                >
                  {!isLeft && <div className="hidden md:block" />}

                  <div
                    className={`pl-9 md:pl-0 ${
                      isLeft ? 'md:pr-10 md:text-right' : 'md:pl-10'
                    }`}
                  >
                    <article
                      className={`rounded-2xl bg-surface-card border p-6 flex flex-col gap-2 transition-[opacity,transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isRevealed
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-6 pointer-events-none'
                      } ${
                        isCyan
                          ? 'border-outline hover:border-neon-cyan'
                          : 'border-outline hover:border-electric-violet'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-lg sm:text-xl ${
                            isCyan ? 'text-neon-cyan' : 'text-on-primary-container'
                          }`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span className="font-mono text-[13px] font-medium text-neon-cyan">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="font-headline text-base sm:text-xl font-semibold text-on-surface">
                        <span className="hidden sm:inline">{item.title}</span>
                        <span className="sm:hidden">{item.mobileTitle}</span>
                      </h3>

                      <p className="text-[15px] leading-6 text-on-surface-muted">
                        <span className="hidden sm:inline">{item.description}</span>
                        <span className="sm:hidden">{item.mobileDescription}</span>
                      </p>

                      {item.link && (
                        <div className={`pt-1 flex ${isLeft ? 'md:justify-end' : ''}`}>
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-neon-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded"
                          >
                            <span>{item.linkLabel}</span>
                            <span className="material-symbols-outlined text-base" aria-hidden="true">
                              arrow_outward
                            </span>
                          </a>
                        </div>
                      )}
                    </article>
                  </div>

                  {isLeft && <div className="hidden md:block" />}

                  {/* Timeline Dot */}
                  <span
                    className={`absolute left-3 md:left-1/2 top-6 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 sm:border-4 border-surface-secondary transition-all duration-300 ${
                      isRevealed
                        ? isCyan
                          ? 'bg-neon-cyan scale-100 shadow-[0_0_12px_rgba(34,211,238,0.75)]'
                          : 'bg-electric-violet scale-100 shadow-[0_0_12px_rgba(139,92,246,0.75)]'
                        : 'bg-outline scale-75'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
