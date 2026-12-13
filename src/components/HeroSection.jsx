import { useEffect, useState } from 'react';
import { HERO_DESC, HERO_ROLES, HERO_STATS, PORTRAIT_IMAGE_URL, RESUME_PDF_URL } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';

export default function HeroSection({ onOpenResume }) {
  const [roleText, setRoleText] = useState(HERO_ROLES[0]);

  useEffect(() => {
    let roleIdx = 0;
    let charIdx = HERO_ROLES[0].length;
    let isDeleting = true;
    let timerId;

    function tick() {
      const current = HERO_ROLES[roleIdx];
      if (isDeleting) {
        charIdx -= 1;
        setRoleText(current.slice(0, charIdx));
        if (charIdx <= 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % HERO_ROLES.length;
          timerId = setTimeout(tick, 320);
          return;
        }
        timerId = setTimeout(tick, 42);
      } else {
        charIdx += 1;
        setRoleText(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          isDeleting = true;
          timerId = setTimeout(tick, 1600);
          return;
        }
        timerId = setTimeout(tick, 75);
      }
    }

    timerId = setTimeout(tick, 1600);
    return () => clearTimeout(timerId);
  }, []);

  return (
    <section id="home" className="bg-surface py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column on Desktop (Below Portrait on Mobile) */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4 order-last lg:order-first">
            <p className="font-mono text-sm sm:text-lg text-neon-cyan font-medium">Hi, I am</p>

            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.75px] md:text-[64px] md:leading-[70px] md:tracking-[-1.5px] font-bold bg-gradient-to-r from-on-surface via-on-primary-container to-neon-cyan bg-clip-text text-transparent text-balance">
              Soe Myint
            </h1>

            {/* Typing Roles */}
            <div className="min-h-[28px] sm:min-h-[36px] flex items-center gap-1.5">
              <span className="font-mono text-sm sm:text-lg text-on-surface-muted">&gt;</span>
              <span className="font-mono text-sm sm:text-lg text-on-primary-container font-medium">
                {roleText}
              </span>
              <span className="typing-caret font-mono text-sm sm:text-lg text-neon-cyan">|</span>
            </div>

            <p className="font-body text-[15px] leading-6 sm:text-lg sm:leading-7 text-on-surface-muted max-w-prose text-pretty pt-1 sm:pt-0">
              {HERO_DESC}
            </p>

            {/* Hero CTA Buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded border border-outline bg-surface-card text-on-surface font-label text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  visibility
                </span>
                <span>View CV</span>
              </button>

              <a
                href={RESUME_PDF_URL}
                download="SoeMyint_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded bg-gradient-to-r from-electric-violet-deep to-electric-violet text-on-electric-violet-deep font-label text-sm font-semibold whitespace-nowrap shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  download
                </span>
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column on Desktop (Top on Mobile): Floating Portrait & Developer Badges */}
          <div className="lg:col-span-5 flex items-center justify-center relative py-2 sm:py-6 order-first lg:order-last">
            <div className="relative w-60 h-60 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* Abstract dark gradient glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-electric-violet-deep/30 via-primary-container/40 to-neon-cyan/30 blur-2xl" />

              {/* Portrait Container */}
              <div className="animate-float-slow relative w-52 h-52 sm:w-72 sm:h-72 rounded-full p-1 bg-gradient-to-br from-electric-violet via-electric-violet-deep to-neon-cyan shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-surface-card to-surface-secondary relative">
                  <PortfolioImage
                    src={PORTRAIT_IMAGE_URL}
                    alt="Portrait of Soe Myint"
                    fallbackTitle="Soe Myint"
                    fallbackIcon="person"
                    className="w-full h-full object-cover object-top scale-105"
                  />
                </div>
              </div>

              {/* Floating Element 1: </> */}
              <div className="animate-float-1 absolute -top-1 left-1 sm:-top-2 sm:left-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded bg-surface-card/90 backdrop-blur-md border border-outline shadow-lg font-mono text-[13px] text-neon-cyan">
                &lt;/&gt;
              </div>

              {/* Floating Element 2: { } */}
              <div className="animate-float-2 absolute top-6 -right-2 sm:top-10 sm:-right-3 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded bg-surface-card/90 backdrop-blur-md border border-outline shadow-lg font-mono text-[13px] text-on-primary-container">
                {'{ }'}
              </div>

              {/* Floating Element 3: JS */}
              <div className="animate-float-3 absolute bottom-8 -left-2 sm:bottom-12 sm:-left-4 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded bg-surface-card/90 backdrop-blur-md border border-outline shadow-lg font-mono text-[13px] text-neon-cyan">
                JS
              </div>

              {/* Floating Element 4: Python Logo */}
              <div
                className="animate-float-4 absolute -bottom-1 left-12 sm:-bottom-2 sm:left-16 p-2 sm:p-2.5 rounded-full bg-surface-card/90 backdrop-blur-md border border-outline shadow-lg"
                title="Python"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9L7.7 5.9H12V6.6H5.8C5.8 6.6 3 6.3 3 10.9C3 15.5 5.4 15.3 5.4 15.3H7V13.1C7 13.1 6.9 10.7 9.4 10.7H14.1C14.1 10.7 16.5 10.7 16.5 8.4V4.4C16.5 4.4 16.9 2 11.9 2ZM9.4 3.4C9.9 3.4 10.3 3.8 10.3 4.3C10.3 4.8 9.9 5.2 9.4 5.2C8.9 5.2 8.5 4.8 8.5 4.3C8.5 3.8 8.9 3.4 9.4 3.4Z"
                    fill="#22D3EE"
                  />
                  <path
                    d="M12.1 22C16.6 22 16.3 20.1 16.3 20.1V18.1H12V17.4H18.2C18.2 17.4 21 17.7 21 13.1C21 8.5 18.6 8.7 18.6 8.7H17V10.9C17 10.9 17.1 13.3 14.6 13.3H9.9C9.9 13.3 7.5 13.3 7.5 15.6V19.6C7.5 19.6 7.1 22 12.1 22ZM14.6 20.6C14.1 20.6 13.7 20.2 13.7 19.7C13.7 19.2 14.1 18.8 14.6 18.8C15.1 18.8 15.5 19.2 15.5 19.7C15.5 20.2 15.1 20.6 14.6 20.6Z"
                    fill="#8B5CF6"
                  />
                </svg>
              </div>

              {/* Floating Element 5: React Logo */}
              <div
                className="animate-float-5 absolute bottom-4 right-0 sm:bottom-6 sm:right-0 p-2 sm:p-2.5 rounded-full bg-surface-card/90 backdrop-blur-md border border-outline shadow-lg"
                title="React"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="2.1" fill="#22D3EE" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#22D3EE" strokeWidth="1.4" />
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="9"
                    ry="3.6"
                    transform="rotate(60 12 12)"
                    stroke="#22D3EE"
                    strokeWidth="1.4"
                  />
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="9"
                    ry="3.6"
                    transform="rotate(120 12 12)"
                    stroke="#22D3EE"
                    strokeWidth="1.4"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Statistics Strip */}
        <div className="mt-8 sm:mt-12 pt-2 sm:pt-4 grid grid-cols-3 gap-2 sm:gap-6">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.desktopLabel}
              className="rounded-2xl bg-surface-card border border-outline p-4 sm:p-6 flex flex-col gap-1 reveal-on-scroll"
            >
              <span
                className={`font-headline text-2xl sm:text-[40px] sm:leading-[48px] font-bold tabular-nums ${
                  stat.accent === 'cyan' ? 'text-neon-cyan' : 'text-on-primary-container'
                }`}
              >
                {stat.value}
              </span>
              <span className="hidden sm:inline text-sm font-semibold text-on-surface-muted">
                {stat.desktopLabel}
              </span>
              <span className="sm:hidden text-xs font-medium text-on-surface-muted">
                {stat.mobileLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
