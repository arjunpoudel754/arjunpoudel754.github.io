import { SOFT_SKILLS, TECHNICAL_SKILLS } from '../data/portfolioData';
import SkillIcon from './SkillIcon';

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-surface py-16 lg:py-24 border-t border-outline">
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 space-y-8 sm:space-y-10">
        <div className="space-y-2 reveal-on-scroll">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-tight text-on-surface">
            SKILLS
          </h2>
          <p className="text-[15px] leading-6 md:text-lg md:leading-7 text-on-surface-muted max-w-2xl">
            Core languages, full-stack frameworks, and databases I use to engineer scalable web and mobile applications.
          </p>
        </div>

        {/* Dominant Area: Technical Skills (3 Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {TECHNICAL_SKILLS.map((group) => {
            const isCyan = group.tone === 'cyan';
            return (
              <article
                key={group.title}
                className={`rounded-2xl bg-surface-card border border-outline p-6 sm:p-8 flex flex-col gap-4 sm:gap-6 reveal-on-scroll transition-colors duration-200 ${
                  isCyan ? 'hover:border-neon-cyan' : 'hover:border-electric-violet'
                }`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded flex items-center justify-center ${
                      isCyan
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-primary-container text-on-primary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xl sm:text-2xl" aria-hidden="true">
                      {group.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-base sm:text-xl font-semibold text-on-surface">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-3 py-1 sm:py-1.5 rounded-full bg-surface-secondary border border-outline font-mono text-[13px] font-medium text-on-surface transition-all duration-200 hover:border-neon-cyan hover:text-neon-cyan hover:-translate-y-0.5"
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Secondary Area: Soft Skills */}
        <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
          <h3 className="font-headline text-2xl font-semibold text-on-surface reveal-on-scroll">
            Soft Skills
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {SOFT_SKILLS.map((skill) => (
              <div
                key={skill.title}
                className="rounded-2xl bg-surface-secondary border border-outline p-4 sm:p-6 flex flex-col gap-1.5 sm:gap-2 reveal-on-scroll transition-transform duration-200 hover:-translate-y-1 hover:border-neon-cyan"
              >
                <span className="material-symbols-outlined text-neon-cyan text-xl sm:text-2xl" aria-hidden="true">
                  {skill.icon}
                </span>
                <h4 className="font-title text-base font-semibold text-on-surface">
                  <span className="hidden sm:inline">{skill.title}</span>
                  <span className="sm:hidden">{skill.shortTitle}</span>
                </h4>
                <p className="hidden sm:block text-[15px] leading-6 text-on-surface-muted">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
