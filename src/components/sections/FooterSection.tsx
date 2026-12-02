import React from 'react';
import { ArrowUp, Globe, Phone, Compass, ExternalLink } from 'lucide-react';
import { Container } from '../shared/Container';
import { ContentSchema } from '../../data/types';
import { CONFIG } from '../../config';

interface FooterSectionProps {
  content: ContentSchema['footer'];
  currentLang: 'hi' | 'en';
  activeLangName?: string;
  onToggleLang: () => void;
  isHindi: boolean;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  content,
  currentLang: _currentLang,
  activeLangName,
  onToggleLang,
  isHindi,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FFF4DD] text-[#2B2B2B] border-t-4 border-[#7A1F1F] pt-16 pb-12 overflow-hidden relative">
      <Container size="default">
        {/* Main Multi-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[#D4A017]/30 text-left">
          {/* Column 1 & 2: Brand, Emblem & Narrative */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF9933] to-[#D4A017] p-0.5 shadow-soft flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#7A1F1F] flex items-center justify-center">
                  <svg viewBox="0 0 100 100" fill="currentColor" className="w-6 h-6 text-[#FFF4DD]">
                    <path d="M50 20 C54 28 62 34 62 44 C62 48 58 52 50 52 C42 52 38 48 38 44 C38 34 46 28 50 20 Z" fill="#FF9933" />
                    <path d="M30 52 L70 52 C72 65 68 80 50 82 C32 80 28 65 30 52 Z" fill="#D4A017" />
                    <circle cx="50" cy="38" r="4" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>

              <div>
                <span
                  className={`text-2xl font-black tracking-tight text-[#7A1F1F] block ${
                    isHindi ? 'font-hindi-heading' : 'font-en-heading'
                  }`}
                >
                  {content.brandTitle}
                </span>
                <span className="text-xs text-[#D4A017] font-bold tracking-wider uppercase">
                  {content.brandSubtitle}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#2B2B2B]/80 leading-relaxed max-w-sm font-normal">
              {content.aboutText}
            </p>

            {/* Language Switcher in Footer */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FFFBF2] border border-[#D4A017]/50 text-xs font-bold text-[#7A1F1F] transition-colors cursor-pointer shadow-xs"
              >
                <Globe className="w-3.5 h-3.5 text-[#FF9933]" />
                <span>
                  <span>{isHindi ? 'भाषा: ' : 'Language: '}</span>
                  <strong translate="no" className="notranslate text-[#7A1F1F]">
                    {activeLangName || (isHindi ? 'हिन्दी' : 'English')}
                  </strong>
                </span>
              </button>

              <a
                href={CONFIG.EAZNAV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF9933] to-[#D4A017] text-white text-xs font-bold shadow-xs hover:brightness-105 transition-all"
              >
                <Compass className="w-3.5 h-3.5 text-white" />
                <span>{isHindi ? 'EazNav ऐप' : 'EazNav App'}</span>
                <ExternalLink className="w-3 h-3 text-white/90" />
              </a>
            </div>
          </div>

          {/* Column 3: Simhastha Links */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-black text-[#7A1F1F] mb-4">
              {content.simhasthaTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2B2B2B]/85">
              {content.simhasthaLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-[#7A1F1F] hover:underline transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Travel Guide Links */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-black text-[#7A1F1F] mb-4">
              {content.travelTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2B2B2B]/85">
              {content.travelLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-[#7A1F1F] hover:underline transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Temples & Help Links */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-black text-[#7A1F1F] mb-4">
              {content.templesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2B2B2B]/85 mb-6">
              {content.templesLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-[#7A1F1F] hover:underline transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-xs uppercase tracking-widest font-black text-[#7A1F1F] mb-2">
              {content.helpTitle}
            </h3>
            <div className="space-y-1.5 text-xs text-[#2B2B2B]/80">
              <div className="flex items-center gap-1.5 font-bold text-[#7A1F1F]">
                <Phone className="w-3.5 h-3.5 text-[#FF9933]" />
                <span>{content.helplineLabel}</span>
              </div>
              <div className="font-mono text-xs font-bold text-[#7A1F1F]">
                {isHindi ? CONFIG.HELPLINE_HI : CONFIG.HELPLINE_EN}
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Mandatory Copyright Band */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#2B2B2B]/75 text-center md:text-left">
          <div className="space-y-1">
            <p className="font-semibold text-[#7A1F1F]">
              ⚠️ {content.disclaimer}
            </p>
            <p>
              {content.rights} • <span className="font-bold text-[#7A1F1F]">{content.credit}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FFFBF2] border border-[#D4A017]/40 text-[#7A1F1F] text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0"
          >
            <span>{isHindi ? 'शीर्ष पर जाएं' : 'Back to top'}</span>
            <ArrowUp className="w-4 h-4 text-[#FF9933]" />
          </button>
        </div>
      </Container>
    </footer>
  );
};
