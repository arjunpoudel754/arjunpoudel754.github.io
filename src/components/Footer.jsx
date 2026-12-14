export default function Footer({ showBackToTop }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-surface-secondary border-t border-outline py-6 sm:py-8">
        <div className="max-w-[1240px] mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <span className="text-[15px] text-on-surface-muted">
              Designed &amp; Built by Soe Myint • © 2026
            </span>
          </div>

          <div className="hidden sm:flex flex-col items-center gap-6 mr-10">
            <a
              href="https://github.com/arjunpoudel754"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-muted hover:text-neon-cyan transition-colors"
            >
              arjunpoudel754@gmail.com
            </a>
            {/* <a
              href="https://www.linkedin.com/in/soe-myint-860b6b350/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-muted hover:text-neon-cyan transition-colors"
            >
              LinkedIn
            </a> */}
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-surface-card/90 backdrop-blur-md border border-outline text-on-surface shadow-xl flex items-center justify-center transition-all duration-200 hover:border-neon-cyan hover:text-neon-cyan cursor-pointer ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          arrow_upward
        </span>
      </button>
    </>
  );
}
