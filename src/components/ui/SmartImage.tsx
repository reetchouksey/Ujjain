import React, { useState } from 'react';
import { IMAGES, MediaItem } from '../../data/media';

interface SmartImageProps {
  imageId?: string;
  filename?: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  aspectRatio?: string;
  showCredit?: boolean;
  priority?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  imageId,
  filename,
  alt,
  className = "",
  imageClassName = "",
  aspectRatio,
  showCredit = false,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);

  // Manifest lookup
  let item: MediaItem | undefined;
  if (imageId && IMAGES[imageId]) {
    item = IMAGES[imageId];
  } else if (filename) {
    item = Object.values(IMAGES).find((img) => img.filename === filename);
  }

  const resolvedFilename = item ? item.filename : (filename || "mahakaleshwar.jpg");
  const resolvedAlt = alt || item?.altEn || "Simhastha Ujjain religious heritage visual";
  const credit = item?.credit;

  const currentSrc = usedFallback 
    ? "/images/mahakaleshwar.jpg" 
    : `/images/${resolvedFilename}`;

  return (
    <div
      className={`relative overflow-hidden bg-[#FFF4DD] ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!hasError ? (
        <img
          src={currentSrc}
          alt={resolvedAlt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => {
            if (!usedFallback && resolvedFilename !== "mahakaleshwar.jpg") {
              setUsedFallback(true);
            } else {
              setHasError(true);
            }
          }}
          className={`w-full h-full object-cover ${imageClassName}`}
        />
      ) : (
        /* Devotional Cream-to-Saffron Elegant Visual */
        <div
          role="img"
          aria-label={resolvedAlt}
          className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF4DD] via-[#FFFBF2] to-[#FFE0B2] border border-[#D4A017]/30 select-none"
        >
          {/* Sacred Lotus SVG */}
          <div className="w-12 h-12 mb-3 rounded-full bg-white/80 p-2.5 shadow-soft border border-[#D4A017]/40 text-[#FF9933] flex items-center justify-center">
            <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
              <path d="M12 2C12 2 15 7 15 11C15 14 13.5 16 12 17C10.5 16 9 14 9 11C9 7 12 2 12 2Z" />
              <path d="M12 17C13.5 17 17 15 19 12C19 16 16.5 19 12 20C7.5 19 5 16 5 12C7 15 10.5 17 12 17Z" opacity="0.6" />
            </svg>
          </div>
          <span className="text-sm font-bold text-[#7A1F1F] font-hindi-heading uppercase tracking-wider">
            {resolvedAlt}
          </span>
        </div>
      )}

      {/* Optional Photo Credit Line */}
      {showCredit && credit && !hasError && (
        <div className="absolute bottom-1 right-2 z-10 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] text-white/90 font-mono tracking-wide pointer-events-none">
          Photo: {credit}
        </div>
      )}
    </div>
  );
};
