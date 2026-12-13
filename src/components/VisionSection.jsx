import { VISION_MILESTONES } from '../data/portfolioData';

export default function VisionSection() {
  return (
    <section id="vision" className="bg-surface-secondary py-16 lg:py-24 border-t border-outline">
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 space-y-8 sm:space-y-10">
        <div className="space-y-2 reveal-on-scroll">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-tight text-on-surface">
            Where I See Myself
          </h2>
          <p className="text-[15px] leading-6 md:text-lg md:leading-7 text-on-surface-muted max-w-2xl">
            <span className="hidden sm:inline">
              A long-term roadmap of growth, craftsmanship, leadership, and giving back through education.
            </span>
            <span className="sm:hidden">A long-term roadmap of engineering and mentorship.</span>
          </p>
        </div>

        <div className="relative">
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-electric-violet-deep via-electric-violet to-neon-cyan opacity-60" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {VISION_MILESTONES.map((item) => {
              const isPrimary = item.tone === 'primary';
              return (
                <article
                  key={item.horizon}
                  className="rounded-2xl bg-surface-card border border-outline p-4 sm:p-6 flex flex-col gap-2 sm:gap-4 relative reveal-on-scroll transition-transform duration-200 hover:-translate-y-1 hover:border-neon-cyan"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full font-mono text-[13px] font-medium ${
                        isPrimary
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-secondary-container text-on-secondary-container'
                      }`}
                    >
                      {item.horizon}
                    </span>
                    <span
                      className="hidden sm:inline-block material-symbols-outlined text-neon-cyan text-xl"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </div>
                  <p className="text-[15px] leading-6 text-on-surface-muted">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
