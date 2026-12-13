import { useState } from 'react';
import { RESUME_PDF_URL, SOCIAL_LINKS } from '../data/portfolioData';

function SocialIcon({ type }) {
  if (type === 'linkedin') {
    return (
      <svg className="w-5 h-5 text-neon-cyan shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    );
  }
  if (type === 'github') {
    return (
      <svg className="w-5 h-5 text-neon-cyan shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }
  if (type === 'instagram') {
    return (
      <svg className="w-5 h-5 text-neon-cyan shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
      </svg>
    );
  }
  return (
    <span className="material-symbols-outlined text-neon-cyan text-xl shrink-0" aria-hidden="true">
      mail
    </span>
  );
}

export default function ContactSection({ onOpenResume }) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const encodedSubject = encodeURIComponent(subject.trim());
    const encodedBody = encodeURIComponent(message.trim());
    setSubmittedNotice(true);
    window.location.href = `mailto:arjunpoudel754@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section id="contact" className="bg-surface py-16 lg:py-24 border-t border-outline">
      <div className="max-w-[1240px] mx-auto px-6 md:px-8 space-y-8 sm:space-y-10">
        <div className="space-y-2 reveal-on-scroll">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-tight text-on-surface">
            <span className="hidden sm:inline">Let&apos;s Build Something Together</span>
            <span className="sm:hidden">Let&apos;s Build Together</span>
          </h2>
          <p className="text-[15px] leading-6 md:text-lg md:leading-7 text-on-surface-muted max-w-2xl">
            <span className="hidden sm:inline">
              Open to software engineering internships, full-stack collaborations, and mobile app projects.
            </span>
            <span className="sm:hidden">Open to internships and full-stack collaborations.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Social Links & Resume Actions */}
          <div className="lg:col-span-5 flex flex-col gap-6 reveal-on-scroll">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="rounded-2xl bg-surface-card border border-outline p-4 flex items-center gap-3 sm:gap-4 transition-colors duration-200 hover:border-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
                >
                  <SocialIcon type={link.iconType} />
                  <span className="font-title text-base font-semibold text-on-surface">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            {/* Resume Card */}
            <div className="rounded-2xl bg-surface-card border border-outline p-6 flex flex-col gap-4">
              <p className="text-[15px] leading-6 text-on-surface-muted">
                Prefer a traditional overview? Preview or download my latest resume directly.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-outline bg-surface-secondary text-on-surface font-label text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:border-neon-cyan hover:text-neon-cyan cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    description
                  </span>
                  <span>View Resume</span>
                </button>

                <a
                  href={RESUME_PDF_URL}
                  download="SoeMyint_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-gradient-to-r from-electric-violet-deep to-electric-violet text-on-electric-violet-deep font-label text-sm font-semibold whitespace-nowrap shadow-md transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    download
                  </span>
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 reveal-on-scroll">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-surface-card border border-outline p-6 sm:p-8 flex flex-col gap-4 sm:gap-6"
            >
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-on-surface">Subject</span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Project Collaboration"
                  className="w-full rounded bg-surface-secondary border border-outline px-4 py-3 text-[15px] text-on-surface placeholder:text-on-surface-muted focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none transition-colors duration-200"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-on-surface">Message</span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your team, project, or opportunity..."
                  className="w-full rounded bg-surface-secondary border border-outline px-4 py-3 text-[15px] text-on-surface placeholder:text-on-surface-muted focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none transition-colors duration-200 resize-y"
                />
              </label>

              {submittedNotice && (
                <p className="text-sm font-medium text-neon-cyan">
                  Opening your email client to send message to arjunpoudel754@gmail.com...
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 rounded bg-electric-violet-deep text-on-electric-violet-deep font-label text-sm font-semibold shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-electric-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan cursor-pointer"
              >
                <span>Contact Me</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  send
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
