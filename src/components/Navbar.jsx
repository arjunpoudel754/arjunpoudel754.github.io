import { useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Global Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 bg-surface-secondary/85 backdrop-blur-md border-b border-outline">
        <div className="max-w-[1240px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: SM Logo */}
          <a
            href="#home"
            aria-label="Soe Myint Home"
            className="inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded shrink-0"
          >
            <span className="font-headline text-2xl font-bold tracking-tight bg-gradient-to-br from-electric-violet to-neon-cyan bg-clip-text text-transparent transition-transform duration-200 group-hover:scale-105">
              SM
            </span>
          </a>

          {/* Right: Desktop Navigation Links + Hire Me Button */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-2 py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded ${
                    isActive ? 'text-neon-cyan' : 'text-on-surface-muted'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              className="ml-1 inline-flex items-center justify-center px-6 py-2 rounded bg-electric-violet-deep text-on-electric-violet-deep text-sm font-semibold whitespace-nowrap shrink-0 shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-electric-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              Hire Me
            </a>
          </nav>

          {/* Mobile Actions: Hire Me + Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded bg-electric-violet-deep text-on-electric-violet-deep text-sm font-semibold whitespace-nowrap shadow-md"
            >
              Hire Me
            </a>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface-card text-on-surface hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline bg-surface-secondary/95 backdrop-blur-md">
            <nav aria-label="Mobile navigation" className="max-w-[1240px] mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`py-2.5 px-3 rounded text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-neon-cyan bg-surface-card/60'
                        : 'text-on-surface-muted hover:text-neon-cyan'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
