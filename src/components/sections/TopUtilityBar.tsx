import React from 'react';
import { Phone, Globe, ZoomIn, ZoomOut, AlertCircle } from 'lucide-react';
import { Container } from '../shared/Container';
import { ContentSchema } from '../../data/types';

interface TopUtilityBarProps {
  content: ContentSchema['topInfoBar'];
  currentLang: 'hi' | 'en';
  onToggleLang: () => void;
  fontScale: number;
  onFontScaleChange: (scale: number) => void;
}

export const TopUtilityBar: React.FC<TopUtilityBarProps> = ({
  content,
  currentLang,
  onToggleLang,
  fontScale,
  onFontScaleChange,
}) => {
  const handleZoomOut = () => {
    if (fontScale > 0.9) {
      onFontScaleChange(Math.max(0.85, Number((fontScale - 0.05).toFixed(2))));
    }
  };

  const handleZoomIn = () => {
    if (fontScale < 1.25) {
      onFontScaleChange(Math.min(1.25, Number((fontScale + 0.05).toFixed(2))));
    }
  };

  return (
    <aside
      aria-label="Accessibility and quick assistance bar"
      className="bg-[#FFFBF2] text-[#2B2B2B] text-xs py-1.5 transition-colors border-b border-[#D4A017]/30 shadow-xs"
    >
      <Container size="wide">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Helpline Placeholder & Reported Dates Notice */}
          <div className="flex items-center flex-wrap gap-2.5">
            <div className="flex items-center gap-1.5 font-medium text-[#7A1F1F]">
              <Phone className="w-3.5 h-3.5 text-[#FF9933]" aria-hidden="true" />
              <span className="font-semibold">{content.helplineLabel}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#FFF4DD] border border-[#D4A017]/50 text-[#7A1F1F] font-mono font-bold text-[11px]">
                {content.helplineValue}
              </span>
            </div>

            <span className="hidden md:inline-block w-1 h-1 rounded-full bg-[#D4A017]" />

            <div className="hidden lg:flex items-center gap-1 text-[11px] text-[#7A1F1F]/80">
              <AlertCircle className="w-3 h-3 text-[#FF9933] shrink-0" />
              <span>{content.reportedBadge}</span>
            </div>
          </div>

          {/* Right: Controls (Font Scaler + Language Toggle) */}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            {/* Font scale adjustment */}
            <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-[#D4A017]/30 shadow-xs">
              <span className="text-[11px] text-[#2B2B2B]/70 hidden sm:inline mr-1 font-medium">
                {content.textResizeLabel}:
              </span>
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={fontScale <= 0.85}
                aria-label="Decrease font size"
                className="p-1 text-[#7A1F1F] hover:text-[#FF9933] disabled:opacity-40 transition-colors focus:outline-none focus:ring-1 focus:ring-[#FF9933] rounded cursor-pointer"
                title="A- Smaller text"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono w-8 text-center text-[#7A1F1F] font-bold">
                {Math.round(fontScale * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={fontScale >= 1.25}
                aria-label="Increase font size"
                className="p-1 text-[#7A1F1F] hover:text-[#FF9933] disabled:opacity-40 transition-colors focus:outline-none focus:ring-1 focus:ring-[#FF9933] rounded cursor-pointer"
                title="A+ Larger text"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Language Switcher Button */}
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={`Switch language to ${currentLang === 'hi' ? 'English' : 'Hindi'}`}
              className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF9933] hover:bg-[#E68A2E] text-[#2B2B2B] transition-all font-bold text-xs shadow-xs focus:outline-none focus:ring-2 focus:ring-[#D4A017] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{content.switchLangLabel}</span>
              <span className="text-[10px] text-[#2B2B2B]/80 uppercase font-mono">
                ({currentLang === 'hi' ? 'EN' : 'HI'})
              </span>
            </button>
          </div>
        </div>
      </Container>
    </aside>
  );
};
