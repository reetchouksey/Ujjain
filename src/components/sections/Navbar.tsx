import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowRight,
  Globe,
  Check,
  Compass,
  ExternalLink,
} from 'lucide-react';
import { ContentSchema, NavMenu } from '../../data/types';
import { CONFIG } from '../../config';
import {
  LanguageDropdown,
  LanguageOption,
  useAvailableLanguages,
} from '../shared/LanguageModal';

interface NavbarProps {
  content: ContentSchema['navbar'];
  isHindi: boolean;
  currentLang: 'hi' | 'en';
  onToggleLang: () => void;
  activeLangCode?: string;
  activeLangName?: string;
  onSelectLanguage?: (lang: LanguageOption) => void;
  fontScale?: number;
  onFontScaleChange?: (scale: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  content,
  isHindi,
  currentLang,
  onToggleLang,
  activeLangCode,
  activeLangName,
  onSelectLanguage,
  fontScale: _fontScale = 1.0,
  onFontScaleChange: _onFontScaleChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const langBtnRef = useRef<HTMLButtonElement>(null);
  const availableLanguages = useAvailableLanguages();

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Listen to scroll to adjust transparent vs solid header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
        setShowSearchModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu or modal is open
  useEffect(() => {
    if (mobileMenuOpen || showSearchModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, showSearchModal]);

  const navMenus: Array<{ key: string; data: NavMenu }> = [
    { key: 'simhastha', data: content.simhasthaMenu },
    { key: 'history', data: content.historyMenu },
    { key: 'travel', data: content.travelMenu },
    { key: 'temples', data: content.templesMenu },
    { key: 'news', data: content.newsMenu },
  ];

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-[#D4A017]/30 py-2.5'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-3 sm:py-4'
          }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
          {/* Brand Logo with Sacred Kalash/Lotus Emblem */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none rounded-xl p-1 shrink-0"
          >
            {/* Kalash / Temple Emblem */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#FF9933] to-[#D4A017] p-0.5 shadow-soft flex items-center justify-center shrink-0">
              <div className="w-full h-full rounded-full bg-[#7A1F1F] flex items-center justify-center">
                <svg viewBox="0 0 100 100" fill="currentColor" className="w-6 h-6 text-[#FFF4DD]">
                  {/* Sacred Kalash & Coconut Motif */}
                  <path d="M50 20 C54 28 62 34 62 44 C62 48 58 52 50 52 C42 52 38 48 38 44 C38 34 46 28 50 20 Z" fill="#FF9933" />
                  <path d="M30 52 L70 52 C72 65 68 80 50 82 C32 80 28 65 30 52 Z" fill="#D4A017" />
                  <circle cx="50" cy="38" r="4" fill="#FFFFFF" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span
                  className={`text-xl sm:text-2xl font-black tracking-tight leading-none transition-colors ${isScrolled ? 'text-[#7A1F1F]' : 'text-white'
                    } ${isHindi ? 'font-hindi-heading' : 'font-en-heading'}`}
                >
                  {content.brandTitle}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#FF9933] inline-block animate-pulse" />
              </div>
              <span
                className={`text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase transition-colors ${isScrolled ? 'text-[#D4A017]' : 'text-[#FFF4DD]'
                  }`}
              >
                {content.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Mega-Menu Links */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navMenus.map((menu) => {
              const isOpen = activeDropdown === menu.key;
              return (
                <div key={menu.key} className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : menu.key)}
                    aria-expanded={isOpen}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF9933] ${isScrolled
                      ? isOpen
                        ? 'text-[#7A1F1F] bg-[#FFF4DD]'
                        : 'text-[#2B2B2B] hover:text-[#7A1F1F] hover:bg-[#FFF4DD]/60'
                      : isOpen
                        ? 'text-[#FFF4DD] bg-white/20'
                        : 'text-white hover:text-[#FFF4DD] hover:bg-white/10'
                      }`}
                  >
                    <span>{menu.data.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#FF9933]' : 'opacity-70'
                        }`}
                    />
                  </button>

                  {/* Mega-menu dropdown panel */}
                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-elevated border border-[#D4A017]/30 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    >
                      <div className="space-y-1">
                        {menu.data.items.map((item, idx) => (
                          <a
                            key={idx}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setActiveDropdown(null)}
                            className="block p-2.5 rounded-xl hover:bg-[#FFF4DD] transition-colors group text-left"
                          >
                            <div className="text-sm font-bold text-[#7A1F1F] group-hover:text-[#FF9933] transition-colors flex items-center justify-between">
                              <span>{item.name}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF9933]" />
                            </div>
                            <p className="text-xs text-[#2B2B2B]/70 mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Icons: Search + Language + Plan Visit CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search Trigger Button */}
            <button
              type="button"
              onClick={() => setShowSearchModal(true)}
              aria-label="Open search dialog"
              className={`p-2 rounded-full transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF9933] ${isScrolled
                ? 'text-[#2B2B2B] hover:bg-[#FFF4DD] hover:text-[#7A1F1F]'
                : 'text-white hover:bg-white/15'
                }`}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Multi-Language Selector Pill with Justdial-Style Popover Dropdown */}
            <div className="relative">
              <button
                ref={langBtnRef}
                type="button"
                onClick={() => setLanguageModalOpen(!languageModalOpen)}
                aria-label="Select Language / भाषा चुनें"
                aria-expanded={languageModalOpen}
                translate="no"
                className={`notranslate flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border shadow-xs ${isScrolled
                  ? 'bg-[#FFF4DD] text-[#7A1F1F] border-[#D4A017]/40 hover:bg-[#FFE8C2]'
                  : 'bg-white/15 text-white border-white/20 hover:bg-white/25 backdrop-blur-sm'
                  } ${languageModalOpen ? 'ring-2 ring-[#FF9933]' : ''}`}
              >
                <Globe className="w-3.5 h-3.5 text-[#FF9933] shrink-0" />
                <span>{activeLangName || (currentLang === 'hi' ? 'हिन्दी' : 'English')}</span>
                <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${languageModalOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Justdial-Style Compact Dropdown */}
              <LanguageDropdown
                isOpen={languageModalOpen}
                onClose={() => setLanguageModalOpen(false)}
                currentLangCode={activeLangCode || currentLang}
                triggerRef={langBtnRef}
                onSelectLanguage={(selected) => {
                  setLanguageModalOpen(false);
                  if (onSelectLanguage) {
                    onSelectLanguage(selected);
                  } else {
                    onToggleLang();
                  }
                }}
                isHindi={isHindi}
              />
            </div>

            {/* EazNav Companion App Launch Button */}
            <a
              href={CONFIG.EAZNAV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md cursor-pointer ${isScrolled
                ? 'bg-gradient-to-r from-[#FF9933] to-[#D4A017] text-white hover:brightness-105'
                : 'bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm'
                }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{isHindi ? 'EazNav ऐप' : 'EazNav App'}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? content.closeMenuAria : content.menuButtonAria}
              className={`lg:hidden p-2 rounded-xl transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF9933] ${isScrolled
                ? 'text-[#7A1F1F] hover:bg-[#FFF4DD]'
                : 'text-white hover:bg-white/15'
                }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FFFBF2] animate-in slide-in-from-right duration-200 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#D4A017]/30 bg-white">
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-[#7A1F1F]">
                {content.brandTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full hover:bg-[#FFF4DD] text-[#7A1F1F] cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Accordion for Mobile */}
          <div className="p-4 space-y-4 flex-1">
            {navMenus.map((menu) => (
              <div key={menu.key} className="border-b border-[#D4A017]/20 pb-3">
                <span className="block text-xs font-black uppercase text-[#D4A017] tracking-wider mb-2">
                  {menu.data.title}
                </span>
                <div className="space-y-1.5 pl-2">
                  {menu.data.items.map((item, idx) => (
                    <a
                      key={idx}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 text-sm font-bold text-[#7A1F1F] hover:text-[#FF9933]"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {/* Quick Actions */}
            <div className="pt-2 space-y-2.5">
              {/* EazNav App Launch in Mobile Drawer */}
              <a
                href={CONFIG.EAZNAV_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF9933] to-[#D4A017] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:brightness-105"
              >
                <Compass className="w-4 h-4" />
                <span>{isHindi ? 'EazNav सुरक्षा व नेविगेशन ऐप खोलें' : 'Open EazNav Safety & Navigation'}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90" />
              </a>

              <button
                type="button"
                onClick={() => setMobileLangOpen(!mobileLangOpen)}
                className="w-full py-3 px-4 rounded-2xl bg-white border border-[#D4A017]/40 text-[#7A1F1F] font-bold text-sm flex items-center justify-between cursor-pointer shadow-xs hover:bg-[#FFF4DD]"
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#FF9933]" />
                  <span translate="no" className="notranslate">
                    {activeLangName || (isHindi ? 'हिन्दी' : 'English')}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    ({isHindi ? 'भाषा बदलें' : 'Change'})
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 opacity-70 transition-transform duration-200 ${mobileLangOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileLangOpen && (
                <div
                  translate="no"
                  className="notranslate p-2 bg-white rounded-2xl border border-[#D4A017]/30 max-h-56 overflow-y-auto space-y-1"
                >
                  {availableLanguages.map((l) => {
                    const isSelected = (activeLangCode || currentLang).toLowerCase() === l.code.toLowerCase();
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          if (onSelectLanguage) {
                            onSelectLanguage(l);
                          } else {
                            onToggleLang();
                          }
                          setMobileLangOpen(false);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-left text-xs ${isSelected
                          ? 'bg-[#FFF4DD] text-[#7A1F1F] font-bold'
                          : 'hover:bg-slate-50 text-slate-700'
                          }`}
                      >
                        <span className="font-semibold">{l.nativeName} <span className="font-normal text-slate-400">({l.englishName})</span></span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Search Modal */}
      {showSearchModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FFFBF2] rounded-3xl shadow-elevated border border-[#D4A017]/40 w-full max-w-xl p-6 relative">
            <button
              onClick={() => setShowSearchModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#FFF4DD] text-[#7A1F1F] cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-[#7A1F1F] mb-4 flex items-center gap-2">
              <Search className="w-5 h-5 text-[#FF9933]" />
              <span>{isHindi ? 'उज्जैन गाइड खोजें' : 'Search Simhastha Ujjain'}</span>
            </h3>

            <div className="relative mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isHindi ? 'घाट, मंदिर, स्नान तिथियां या आवास खोजें...' : 'Search ghats, temples, snan schedule, or stays...'}
                className="w-full px-5 py-3.5 rounded-full bg-white border border-[#D4A017]/40 text-[#2B2B2B] placeholder:text-[#2B2B2B]/50 focus:outline-none focus:ring-2 focus:ring-[#FF9933] text-sm"
                autoFocus
              />
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="text-[#2B2B2B]/70 font-semibold py-1">{isHindi ? 'शीर्ष स्थल:' : 'Popular:'}</span>
              {(isHindi
                ? ['महाकालेश्वर', 'राम घाट', 'शाही स्नान', 'सांदिपनि आश्रम', 'टेंट सिटी']
                : ['Mahakaleshwar', 'Ram Ghat', 'Shahi Snan', 'Sandipani Ashram', 'Tent Cities']
              ).map((q) => (
                <a
                  key={q}
                  href="#sacred-places"
                  onClick={() => setShowSearchModal(false)}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFF4DD] text-[#7A1F1F] font-bold hover:bg-[#FF9933] hover:text-[#2B2B2B] transition-colors"
                >
                  {q}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
