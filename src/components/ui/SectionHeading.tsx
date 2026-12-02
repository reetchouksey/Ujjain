import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  isHindi?: boolean;
  align?: 'center' | 'left';
  className?: string;
  theme?: 'light' | 'maroon';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  isHindi = true,
  align = 'center',
  className = "",
  theme = 'light',
}) => {
  const isCentered = align === 'center';

  return (
    <div className={`mb-10 sm:mb-14 ${isCentered ? 'text-center mx-auto' : 'text-left'} max-w-4xl ${className}`}>
      {/* Decorative Eyebrow Badge with Lotus SVG Accent */}
      {badge && (
        <div className={`inline-flex items-center gap-2 mb-3.5 px-3.5 py-1.5 rounded-full ${
          theme === 'maroon' 
            ? 'bg-white/10 text-[#FF9933] border border-[#D4A017]/60' 
            : 'bg-[#FFF4DD] text-[#7A1F1F] border border-[#D4A017]/60'
        } text-xs font-extrabold uppercase tracking-widest shadow-xs`}>
          {/* Subtle Lotus Flower SVG */}
          <svg className="w-3.5 h-3.5 fill-current text-[#FF9933]" viewBox="0 0 24 24">
            <path d="M12 2C12 2 15 7 15 11C15 14 13.5 16 12 17C10.5 16 9 14 9 11C9 7 12 2 12 2Z" />
            <path d="M12 17C13.5 17 17 15 19 12C19 16 16.5 19 12 20C7.5 19 5 16 5 12C7 15 10.5 17 12 17Z" opacity="0.7" />
          </svg>
          <span>{badge}</span>
        </div>
      )}

      {/* Main Heading */}
      <h2
        className={`text-2xl sm:text-4xl lg:text-5xl font-black leading-[1.18] tracking-tight mb-4 ${
          theme === 'maroon' ? 'text-white' : 'text-[#7A1F1F]'
        } ${isHindi ? 'font-hindi-heading' : 'font-en-heading'}`}
      >
        {title}
      </h2>

      {/* Elegant Temple Arch / Kalash Fine Divider */}
      <div className={`flex items-center gap-2 mb-4 ${isCentered ? 'justify-center' : 'justify-start'}`}>
        <div className={`h-[2px] w-12 rounded-full ${theme === 'maroon' ? 'bg-[#D4A017]' : 'bg-[#FF9933]'}`} />
        <div className="w-2.5 h-2.5 rotate-45 bg-[#D4A017] rounded-[1px]" />
        <div className={`h-[2px] w-12 rounded-full ${theme === 'maroon' ? 'bg-[#D4A017]' : 'bg-[#FF9933]'}`} />
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`text-base sm:text-lg sm:leading-relaxed font-normal max-w-2xl ${
            isCentered ? 'mx-auto' : ''
          } ${theme === 'maroon' ? 'text-slate-200' : 'text-[#4A4A4A]'} ${
            isHindi ? 'font-hindi-body' : 'font-en-body'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
