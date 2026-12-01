import React, { useState } from 'react';
import { BookOpen, Film, Layers, PenTool } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackCategory?: string;
  motif?: 'poster' | 'brand' | 'typography' | 'editorial' | 'infographic' | 'video' | 'article' | 'experiment';
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackCategory,
  motif = 'editorial',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  const MotifIcon =
    motif === 'video'
      ? Film
      : motif === 'typography' || motif === 'article'
        ? BookOpen
        : motif === 'brand' || motif === 'poster'
          ? PenTool
          : Layers;

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full flex flex-col justify-between p-6 bg-[#14213D] text-[#F7F4ED] relative overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-[#B89B5E]/30 pb-3">
        <span className="text-xs tracking-widest uppercase text-[#B89B5E] font-medium">
          {fallbackCategory || 'Editorial Plate'}
        </span>
        <MotifIcon className="w-4 h-4 text-[#B89B5E]" aria-hidden="true" />
      </div>

      <div className="my-auto py-4">
        {motif === 'typography' ? (
          <div className="space-y-1">
            <p className="font-editorial text-2xl sm:text-3xl text-[#F7F4ED]">Aa · অ আ ক</p>
            <p className="text-xs text-[#F7F4ED]/70">Noto Serif Bengali &amp; Playfair Display</p>
          </div>
        ) : motif === 'infographic' ? (
          <div className="grid grid-cols-3 gap-2 max-w-[200px]">
            <div className="h-12 border border-[#B89B5E]/50 flex items-center justify-center text-[10px] tracking-wider">
              LEGISLATIVE
            </div>
            <div className="h-12 border border-[#F7F4ED]/30 flex items-center justify-center text-[10px] tracking-wider">
              EXECUTIVE
            </div>
            <div className="h-12 border border-[#B89B5E]/50 flex items-center justify-center text-[10px] tracking-wider">
              JUDICIAL
            </div>
          </div>
        ) : (
          <p className="font-editorial text-lg sm:text-xl leading-snug text-[#F7F4ED] line-clamp-3">
            {fallbackTitle || alt}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#F7F4ED]/60 border-t border-[#F7F4ED]/15 pt-2">
        <span>Rafy Ahamed Khan</span>
        <span>রাফি আহমেদ খান</span>
      </div>
    </div>
  );
};
