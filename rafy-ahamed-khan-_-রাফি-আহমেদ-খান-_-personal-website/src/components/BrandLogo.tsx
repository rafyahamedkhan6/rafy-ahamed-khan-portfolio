import React from 'react';
import { Language } from '../types';
import uploadedLogo from '../../Rafy-Ahamed-Khan-Logo-[Converted].png';

/**
 * BRAND LOGO & MONOGRAM COMPONENT
 * --------------------------------------------------------------------------
 * Uses the exact uploaded logo file `/Rafy-Ahamed-Khan-Logo-[Converted].png`
 * preserving its original 1:1 aspect ratio and colors across light & dark modes.
 */

interface BrandLogoProps {
  variant?: 'monogram' | 'wordmark' | 'full' | 'compact';
  tone?: 'auto' | 'light' | 'dark';
  lang?: Language;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'compact',
  tone = 'auto',
  lang = 'en',
  className = '',
}) => {
  const textColor =
    tone === 'dark'
      ? 'text-[#F7F4ED]'
      : tone === 'light'
        ? 'text-[#111111]'
        : 'text-[#111111] dark:text-[#F7F4ED]';

  const mutedColor =
    tone === 'dark'
      ? 'text-[#F7F4ED]/70'
      : tone === 'light'
        ? 'text-[#111111]/70'
        : 'text-[#111111]/70 dark:text-[#F7F4ED]/70';

  if (variant === 'monogram') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <img
          src={uploadedLogo}
          alt="Rafy Ahamed Khan (RAK) Logo"
          className="w-11 h-11 sm:w-12 sm:h-12 aspect-square object-contain bg-white p-0.5 border border-[#E5E5E5] dark:border-[#2A2A2A] shrink-0"
        />
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <img
          src={uploadedLogo}
          alt=""
          aria-hidden="true"
          className="w-10 h-10 sm:w-11 sm:h-11 aspect-square object-contain bg-white p-0.5 border border-[#E5E5E5] dark:border-[#2A2A2A] shrink-0"
        />
        <span
          className={`font-editorial text-base sm:text-lg font-semibold tracking-tight ${textColor} ${
            lang === 'bn' ? 'font-bn-serif' : ''
          }`}
        >
          {lang === 'bn' ? 'রাফি আহমেদ খান' : 'Rafy Ahamed Khan'}
        </span>
      </span>
    );
  }

  if (variant === 'wordmark') {
    return (
      <span className={`inline-flex flex-col ${className}`}>
        <span className={`font-editorial text-xl font-semibold tracking-tight ${textColor}`}>
          Rafy Ahamed Khan
        </span>
        <span className={`font-bn-serif text-sm ${mutedColor}`}>রাফি আহমেদ খান</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3.5 sm:gap-4 ${className}`}>
      <img
        src={uploadedLogo}
        alt=""
        aria-hidden="true"
        className="w-14 h-14 sm:w-16 sm:h-16 aspect-square object-contain bg-white p-0.5 border border-[#E5E5E5] dark:border-[#2A2A2A] shrink-0"
      />
      <span className="flex flex-col leading-tight">
        <span className={`font-editorial text-lg sm:text-xl font-semibold tracking-tight ${textColor}`}>
          Rafy Ahamed Khan
        </span>
        <span className={`font-bn-serif text-xs sm:text-sm ${mutedColor}`}>রাফি আহমেদ খান</span>
      </span>
    </span>
  );
};
