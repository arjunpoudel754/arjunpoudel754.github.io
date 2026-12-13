import { useState } from 'react';

export default function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'SM',
  fallbackIcon = 'code',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-container via-surface-card to-secondary-container text-on-surface select-none ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-neon-cyan" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-mono text-xs text-on-primary-container tracking-wider px-3 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
