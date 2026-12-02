import React, { useState, useEffect } from 'react';
import { Calendar, Phone, X } from 'lucide-react';
import { CONFIG } from '../../config';

interface StickyBottomPillProps {
  isHindi: boolean;
}

export const StickyBottomPill: React.FC<StickyBottomPillProps> = ({ isHindi }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Only show after scrolling past Hero, and hide near footer so it never overlaps content
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const nearFooter = scrollY + winHeight > docHeight - 250;

      if (scrollY > 350 && !nearFooter) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible || isDismissed) return null;

  return (
    <div
      role="complementary"
      aria-label="Quick Access Sticky Actions"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 p-1.5 rounded-full bg-white/95 backdrop-blur-md border-2 border-[#D4A017] shadow-elevated transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
    >
      {/* Plan Visit Button */}
      <a
        href="#plan-visit"
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9933] hover:bg-[#E68A2E] text-[#2B2B2B] text-xs sm:text-sm font-extrabold shadow-xs transition-all cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5 text-[#7A1F1F]" />
        <span>{isHindi ? 'यात्रा योजना बनाएं' : 'Plan Your Visit'}</span>
      </a>

      {/* Helpline Shortcut */}
      <a
        href="#emergency"
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF4DD] hover:bg-[#FFE8C2] text-[#7A1F1F] text-xs font-bold transition-all border border-[#D4A017]/30 cursor-pointer"
      >
        <Phone className="w-3.5 h-3.5 text-[#FF9933]" />
        <span className="hidden sm:inline">{isHindi ? 'हेल्पलाइन:' : 'Helpline:'}</span>
        <span className="font-mono text-[11px] font-bold">{CONFIG.HELPLINE}</span>
      </a>

      {/* Dismiss Button */}
      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        aria-label="Close sticky bar"
        title={isHindi ? 'हटाएं' : 'Dismiss'}
        className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-0.5 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
