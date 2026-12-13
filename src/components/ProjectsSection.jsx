import { useEffect, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';

export default function ProjectsSection({ onSelectProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const total = PROJECTS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className="bg-surface py-16 lg:py-24 border-t border-outline overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 space-y-6 sm:space-y-10">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 reveal-on-scroll">
          <div className="space-y-2">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-tight text-on-surface">
              Things I&apos;ve Built
            </h2>
            <p className="hidden md:block text-lg leading-7 text-on-surface-muted max-w-2xl">
              Explore my featured applications in an interactive orbital showcase. Click any card for full details and demo preview.
            </p>
          </div>

          {/* Mobile Carousel Controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Previous project"
              onClick={handlePrev}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface-card text-on-surface hover:border-neon-cyan hover:text-neon-cyan cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={handleNext}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface-card text-on-surface hover:border-neon-cyan hover:text-neon-cyan cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Circular Orbital Carousel Stage */}
        <div className="hidden md:flex relative min-h-[450px] items-center justify-between gap-4">
          {/* Subtle orbital ring visual */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[220px] rounded-full border border-outline/60 pointer-events-none" />

          <button
            type="button"
            aria-label="Previous project"
            onClick={handlePrev}
            className="relative z-40 shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface-card/90 backdrop-blur-md text-on-surface shadow-lg transition-colors duration-200 hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <div className="relative flex-1 max-w-[980px] h-[420px] flex items-center justify-center">
            {PROJECTS.map((proj, idx) => {
              const offset = (idx - activeIndex + total) % total;
              let angleDeg = 0;
              if (offset === 1) angleDeg = 115;
              if (offset === 2) angleDeg = -115;
              const rad = (angleDeg * Math.PI) / 180;

              const rx = isDesktop ? 280 : 0;
              const ry = isDesktop ? 42 : 0;
              const tx = Math.sin(rad) * rx;
              const ty = (1 - Math.cos(rad)) * ry * 0.6;
              const isCenter = offset === 0;
              const scale = isCenter ? 1 : 0.84;
              const zIndex = isCenter ? 30 : 10;
              const opacity = isCenter ? 1 : 0.85;

              return (
                <div
                  key={proj.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIndex(idx);
                    } else {
                      onSelectProject(proj);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (!isCenter) {
                        setActiveIndex(idx);
                      } else {
                        onSelectProject(proj);
                      }
                    }
                  }}
                  style={{
                    transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                  className="group absolute w-[330px] rounded-2xl bg-surface-card border border-outline overflow-hidden flex flex-col cursor-pointer shadow-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-neon-cyan hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
                >
                  <div className="h-44 overflow-hidden bg-surface-secondary">
                    <PortfolioImage
                      src={proj.image}
                      alt={proj.title}
                      fallbackTitle={proj.title}
                      fallbackIcon="apps"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <header>
                      <h3 className="font-headline text-xl font-semibold text-on-surface">
                        {proj.title}
                      </h3>
                      <p className="font-mono text-[13px] font-medium text-neon-cyan mt-1">
                        {proj.stack}
                      </p>
                    </header>
                    <p className="text-[15px] leading-6 text-on-surface">{proj.shortDesc}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-neon-cyan pt-1">
                      Explore Project
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next project"
            onClick={handleNext}
            className="relative z-40 shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface-card/90 backdrop-blur-md text-on-surface shadow-lg transition-colors duration-200 hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Mobile Single Card Carousel */}
        <div className="md:hidden">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(activeProject)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(activeProject);
              }
            }}
            className="rounded-2xl bg-surface-card border border-outline overflow-hidden flex flex-col cursor-pointer hover:border-neon-cyan transition-colors"
          >
            <div className="h-44 overflow-hidden bg-surface-secondary">
              <PortfolioImage
                src={activeProject.image}
                alt={activeProject.title}
                fallbackTitle={activeProject.title}
                fallbackIcon="apps"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col gap-1">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {activeProject.title}
              </h3>
              <p className="font-mono text-[13px] font-medium text-neon-cyan">
                {activeProject.stack}
              </p>
              <p className="text-[15px] leading-6 text-on-surface-muted pt-1">
                {activeProject.shortDesc}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-neon-cyan pt-2">
                Explore Project
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-2">
          {PROJECTS.map((proj, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                aria-label={`Select ${proj.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive ? 'w-8 bg-neon-cyan' : 'w-2.5 bg-outline hover:bg-on-surface-muted'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
