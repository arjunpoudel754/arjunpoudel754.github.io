import { LANGUAGES, PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="bg-surface-secondary py-16 lg:py-24 border-t border-outline">
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 space-y-8 sm:space-y-10">
        <div className="w-full space-y-3 sm:space-y-4 reveal-on-scroll">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-tight text-on-surface text-balance">
            A Little About Me
          </h2>
          <p className="font-body text-[15px] leading-6 md:text-lg md:leading-7 text-on-surface-muted text-pretty">
            I am a motivated B.Tech Computer Science and Engineering student at Parul University with a deep passion for software engineering, full-stack web development, and mobile applications. I love turning complex problems into clean, practical digital products that help people in their everyday lives.
          </p>
        </div>

        {/* Personal Information Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PERSONAL_INFO.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-surface-card border border-outline p-4 sm:p-6 flex items-center sm:items-start gap-4 reveal-on-scroll transition-colors duration-200 hover:border-neon-cyan/60"
            >
              <span className="material-symbols-outlined text-neon-cyan text-2xl shrink-0" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h3 className="font-title text-base font-semibold text-on-surface">{item.title}</h3>
                <p className="text-[15px] leading-6 text-on-surface-muted sm:mt-1">{item.value}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Languages Proficiency Grid */}
        <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
          <h3 className="font-headline text-2xl font-semibold text-on-surface reveal-on-scroll">
            Languages I Speak
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className="rounded-2xl bg-surface-card border border-outline p-4 sm:p-6 flex flex-col gap-1.5 sm:gap-2 reveal-on-scroll"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-base font-semibold text-on-surface">
                    {lang.name}{' '}
                    <span className="sm:hidden text-xs font-normal text-on-surface-muted">
                      • {lang.level}
                    </span>
                  </span>
                  <span className="font-mono text-[13px] font-medium text-neon-cyan tabular-nums">
                    {lang.progress}%
                  </span>
                </div>
                <span className="hidden sm:inline text-xs font-medium text-on-surface-muted">
                  {lang.level}
                </span>
                <div className="w-full h-2 rounded-full bg-surface-secondary overflow-hidden sm:mt-1">
                  <div
                    className="lang-bar-fill h-full rounded-full bg-gradient-to-r from-electric-violet-deep to-neon-cyan"
                    data-progress={lang.progress}
                    style={{ width: '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
