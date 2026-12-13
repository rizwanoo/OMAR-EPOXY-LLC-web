import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { BRAND } from '../data/brandData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Renders the authentic OMAR EPOXY architectural emblem at high resolution.
 * Adapts smoothly between transparent-over-hero dark canvas and scrolled light canvas.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLightText = variant === 'light';
  return (
    <div className={`inline-flex items-center gap-3.5 select-none shrink-0 ${className}`}>
      <svg
        viewBox="0 0 185 112"
        className="h-11 sm:h-12 lg:h-14 w-auto shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`silver-${variant}`} x1="6" y1="104" x2="92" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLightText ? '#BFC8D0' : '#7F8D99'} />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#BFC8D0" />
          </linearGradient>
          <linearGradient id={`blue-${variant}`} x1="86" y1="8" x2="176" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#24B9D8" />
            <stop offset="50%" stopColor="#167BC5" />
            <stop offset="100%" stopColor="#123B64" />
          </linearGradient>
        </defs>
        {/* Left upward architectural stripes */}
        <polygon points="8,100 76,14 88,14 20,100" fill={`url(#silver-${variant})`} />
        <polygon points="28,100 84,28 96,28 40,100" fill="#FFFFFF" stroke="#167BC5" strokeWidth="1.6" />
        <polygon points="48,100 92,42 104,42 60,100" fill="#FFFFFF" stroke="#167BC5" strokeWidth="1.6" />
        <polygon points="68,100 100,56 112,56 80,100" fill="#24B9D8" />
        {/* Right pitched roof bars */}
        <polygon points="84,8 96,8 166,100 154,100" fill={`url(#blue-${variant})`} />
        <polygon points="103,8 115,8 184,100 172,100" fill="#167BC5" />
      </svg>

      <div className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-display font-black tracking-tight text-2xl sm:text-[1.7rem] lg:text-[1.95rem] ${
            isLightText ? 'text-white' : 'text-[#161B21]'
          }`}
        >
          {BRAND.shortName.split(' ')[0]}{' '}
          <span className={isLightText ? 'text-[#24B9D8]' : 'text-[#167BC5]'}>
            {BRAND.shortName.split(' ')[1]}
          </span>
        </span>
      </div>
    </div>
  );
};

interface BorderlessCTAProps {
  label: string;
  onClick?: () => void;
  href?: string;
  tone?: 'dark' | 'light' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const BorderlessCTA: React.FC<BorderlessCTAProps> = ({
  label,
  onClick,
  href,
  tone = 'dark',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const toneClass =
    tone === 'light'
      ? 'text-white hover:text-[#24B9D8]'
      : tone === 'blue'
      ? 'text-[#167BC5] hover:text-[#123B64]'
      : 'text-[#161B21] hover:text-[#167BC5]';

  const sizeClass =
    size === 'lg'
      ? 'text-base sm:text-lg lg:text-xl'
      : size === 'sm'
      ? 'text-xs sm:text-sm'
      : 'text-sm sm:text-base';

  const content = (
    <>
      <span>{label}</span>
      <ArrowRight className="cta-arrow w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#24B9D8]" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`cta-borderless whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24B9D8] ${toneClass} ${sizeClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`cta-borderless whitespace-nowrap shrink-0 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24B9D8] ${toneClass} ${sizeClass} ${className}`}
    >
      {content}
    </button>
  );
};

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  caption?: string;
  originLabel?: string;
  loading?: 'eager' | 'lazy';
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[16/10]',
  caption,
  originLabel,
  loading = 'lazy',
}) => {
  const [errored, setErrored] = useState(false);

  return (
    <figure className={`group relative overflow-hidden ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[#161B21] ${aspectClass}`}>
        {!errored ? (
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onError={() => setErrored(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#123B64] via-[#161B21] to-[#167BC5]/40 text-white text-center">
            <Layers className="w-8 h-8 text-[#24B9D8] mb-3" aria-hidden="true" />
            <p className="font-display font-bold text-lg">{alt}</p>
          </div>
        )}
      </div>

      {(caption || originLabel) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs sm:text-sm">
          {caption && <span className="text-[#475569] leading-relaxed">{caption}</span>}
          {originLabel && (
            <span className="font-medium text-[#167BC5] whitespace-nowrap">{originLabel}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
