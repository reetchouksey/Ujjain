import React, { useState, useEffect, useRef } from 'react';
import { X, Globe, Search, Check, RotateCcw } from 'lucide-react';

export interface LanguageOption {
  code: string;
  nativeName: string;
  englishName: string;
  region: string;
  category: 'indian' | 'international';
}

export const LANGUAGES: LanguageOption[] = [
  // Major Indian Languages
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', region: 'राष्ट्रीय / आधिकारिक', category: 'indian' },
  { code: 'en', nativeName: 'English', englishName: 'English', region: 'Global / Official', category: 'indian' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', region: 'महाराष्ट्र', category: 'indian' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati', region: 'ગુજરાત', category: 'indian' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', region: 'পশ্চিমবঙ্গ', category: 'indian' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', region: 'ఆంధ్ర & తెలంగాణ', category: 'indian' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', region: 'தமிழ்நாடு', category: 'indian' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', region: 'ಕರ್ನಾಟಕ', category: 'indian' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', region: 'കേരളം', category: 'indian' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', region: 'ਪੰਜਾਬ', category: 'indian' },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', englishName: 'Odia', region: 'ଓଡ଼ିଶା', category: 'indian' },
  { code: 'sa', nativeName: 'संस्कृतम्', englishName: 'Sanskrit', region: 'देवभाषा / तीर्थ', category: 'indian' },
  { code: 'ur', nativeName: 'اُردُو', englishName: 'Urdu', region: 'भारत', category: 'indian' },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese', region: 'অসম', category: 'indian' },
  { code: 'ne', nativeName: 'नेपाली', englishName: 'Nepali', region: 'उत्तर भारत व नेपाल', category: 'indian' },

  // International Languages
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', region: 'España & América', category: 'international' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', region: 'France & Europe', category: 'international' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', region: 'Deutschland', category: 'international' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', region: 'Россия', category: 'international' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', region: '日本', category: 'international' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', region: 'الشرق الأوسط', category: 'international' },
  { code: 'zh-CN', nativeName: '中文 (简体)', englishName: 'Chinese', region: 'East Asia', category: 'international' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian', region: 'Italia', category: 'international' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', region: 'Portugal & Brasil', category: 'international' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', region: '대한민국', category: 'international' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', region: 'Indonesia', category: 'international' },
  { code: 'th', nativeName: 'ภาษาไทย', englishName: 'Thai', region: 'ประเทศไทย', category: 'international' },
];

export const LANG_STORAGE_KEY = 'simhastha_active_lang';

const RTL_LANG_CODES = new Set(['ar', 'ur', 'fa', 'he', 'iw']);

const CODE_ALIASES: Record<string, string[]> = {
  'zh-CN': ['zh-CN', 'zh-cn', 'zh-Hans', 'zh'],
  he: ['he', 'iw'],
  jw: ['jw', 'jv'],
  or: ['or', 'od'],
};

/**
 * Safely reads active Google Translate target code from `googtrans` cookie (supports URL-encoded cookies and any source lang).
 */
export function parseGoogleTransCookie(): string | null {
  try {
    const rawCookie = document.cookie || '';
    const decoded = decodeURIComponent(rawCookie);
    const match = decoded.match(/(?:^|;\s*)googtrans=\/[^/;\s]+\/([^;\s]+)/);
    if (match && match[1]) {
      const code = match[1].trim();
      if (!code || code === 'auto') return null;
      return code;
    }
  } catch {
    const match = (document.cookie || '').match(/(?:^|;\s*)googtrans=\/[^/;\s]+\/([^;\s]+)/);
    if (match && match[1]) return match[1].trim();
  }
  return null;
}

/**
 * Finds a matching LanguageOption from LANGUAGES case-insensitively / with aliases.
 */
export function findLanguageByCode(code: string | null | undefined): LanguageOption | undefined {
  if (!code) return undefined;
  const lower = code.toLowerCase();
  return LANGUAGES.find((l) => {
    if (l.code.toLowerCase() === lower) return true;
    const aliases = CODE_ALIASES[l.code];
    return aliases ? aliases.some((a) => a.toLowerCase() === lower) : false;
  });
}

/**
 * Clears `googtrans` cookies across path and domain permutations.
 */
export function clearGoogleTranslateCookies() {
  const paths = Array.from(new Set(['/', window.location.pathname || '/']));
  const host = window.location.hostname;
  const domains: string[] = [''];

  if (host && host !== 'localhost' && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    domains.push(`domain=${host};`, `domain=.${host};`);
    const parts = host.split('.');
    if (parts.length > 2) {
      domains.push(`domain=.${parts.slice(-2).join('.')};`);
    }
  } else if (host) {
    domains.push(`domain=${host};`);
  }

  paths.forEach((p) => {
    domains.forEach((d) => {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${p}; ${d}`;
    });
  });
}

/**
 * Sets `googtrans` cookie consistently for `/hi/<targetCode>`.
 */
function setGoogleTranslateCookie(targetCode: string) {
  const cookieValue = `/hi/${targetCode}`;
  document.cookie = `googtrans=${cookieValue}; path=/;`;
  const host = window.location.hostname;
  if (host && host !== 'localhost' && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${host};`;
    document.cookie = `googtrans=${cookieValue}; path=/; domain=.${host};`;
  }
}

/**
 * Checks whether Google Translate currently has translated nodes / RTL/LTR state active in the DOM.
 */
export function isDomGoogleTranslated(): boolean {
  const htmlEl = document.documentElement;
  if (
    htmlEl.classList.contains('translated-ltr') ||
    htmlEl.classList.contains('translated-rtl')
  ) {
    return true;
  }
  return Boolean(document.querySelector('font[style*="vertical-align"]'));
}

/**
 * Resolves the exact `<option>` inside `.goog-te-combo` for a target language code.
 */
function resolveComboOption(
  combo: HTMLSelectElement,
  targetCode: string
): HTMLOptionElement | null {
  const candidates = [targetCode, ...(CODE_ALIASES[targetCode] || [])].map((c) =>
    c.toLowerCase()
  );
  const options = Array.from(combo.options);
  for (const candidate of candidates) {
    const found = options.find((opt) => opt.value.toLowerCase() === candidate);
    if (found) return found;
  }
  return null;
}

/**
 * Dispatches robust change events on Google's hidden `<select class="goog-te-combo">`.
 */
function dispatchComboChange(combo: HTMLSelectElement, optionValue: string) {
  const options = Array.from(combo.options);
  const idx = options.findIndex((o) => o.value === optionValue);
  if (idx >= 0) {
    combo.selectedIndex = idx;
  }
  combo.value = optionValue;

  try {
    const htmlEvt = document.createEvent('HTMLEvents');
    htmlEvt.initEvent('change', true, true);
    combo.dispatchEvent(htmlEvt);
  } catch {
    // Fallback below
  }

  combo.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));

  if (typeof (combo as unknown as { onchange?: (e: Event) => void }).onchange === 'function') {
    try {
      (combo as unknown as { onchange: (e: Event) => void }).onchange(
        new Event('change', { bubbles: true })
      );
    } catch {
      // Ignore handler errors
    }
  }

  try {
    combo.dispatchEvent(new Event('input', { bubbles: true }));
  } catch {
    // Ignore
  }
}

/**
 * Attempts to trigger Google Translate's built-in "Show original" button inside same-origin iframe if accessible.
 */
function tryRestoreBannerInPlace(): boolean {
  const frames = document.querySelectorAll<HTMLIFrameElement>(
    'iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd'
  );
  for (const frame of Array.from(frames)) {
    try {
      const innerDoc = frame.contentDocument || frame.contentWindow?.document;
      if (!innerDoc) continue;
      const restoreBtn =
        innerDoc.querySelector<HTMLElement>('[id$=".restore"]') ||
        Array.from(innerDoc.querySelectorAll('button')).find((b) =>
          (b.textContent || '').toLowerCase().includes('original')
        );
      if (restoreBtn) {
        restoreBtn.click();
        return true;
      }
    } catch {
      // Cross-origin frame access blocked by browser security policy
    }
  }
  return false;
}

let activeTranslationRunId = 0;

/**
 * Triggers Google Website Translator cleanly and reliably.
 * - Switching Hindi <-> English (without active GT) happens in 0ms in React.
 * - Switching to other languages happens in-place via `.goog-te-combo` once ready, with automatic verification.
 * - Switching back to Hindi/English from a Google-translated DOM restores cleanly (via iframe restore or automatic reload if cross-origin blocks restore), preventing mismatched pill vs page language.
 */
export function triggerGoogleTranslate(
  targetCode: string,
  options?: {
    onSettled?: () => void;
    onBeforeReload?: () => void;
  }
) {
  const runId = ++activeTranslationRunId;
  const isRtl = RTL_LANG_CODES.has(targetCode);

  try {
    sessionStorage.setItem(LANG_STORAGE_KEY, targetCode);
  } catch {
    // Ignore storage restriction
  }

  // Native Hindi or English
  if (targetCode === 'hi' || targetCode === 'en') {
    clearGoogleTranslateCookies();
    document.documentElement.lang = targetCode;
    document.documentElement.dir = 'ltr';

    if (isDomGoogleTranslated()) {
      const clickedRestore = tryRestoreBannerInPlace();
      window.setTimeout(() => {
        if (runId !== activeTranslationRunId) return;
        if (clickedRestore && !isDomGoogleTranslated()) {
          options?.onSettled?.();
        } else {
          // Google Translate widget cannot revert its <font> DOM mutations cross-origin without reload
          options?.onBeforeReload?.();
          window.location.reload();
        }
      }, 150);
    } else {
      options?.onSettled?.();
    }
    return;
  }

  // 25+ Google Translate languages (translated from pure Hindi base)
  setGoogleTranslateCookie(targetCode);
  document.documentElement.lang = targetCode;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

  const applyWhenComboReady = (attempt = 0) => {
    if (runId !== activeTranslationRunId) return;

    const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
    if (combo && combo.options && combo.options.length > 1) {
      const matchedOpt = resolveComboOption(combo, targetCode);
      if (matchedOpt) {
        const wasTranslatedBefore = isDomGoogleTranslated();
        dispatchComboChange(combo, matchedOpt.value);

        // Fast poll every 150ms (up to 1.5s) to settle UI pill as soon as Google finishes mutating DOM
        let verifyTick = 0;
        const verifyCompletion = () => {
          if (runId !== activeTranslationRunId) return;
          verifyTick += 1;

          const currentCombo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
          const translatedNow = isDomGoogleTranslated();
          const hasExpectedClass = isRtl
            ? document.documentElement.classList.contains('translated-rtl')
            : document.documentElement.classList.contains('translated-ltr') ||
              !document.documentElement.classList.contains('translated-rtl');

          if (
            translatedNow &&
            currentCombo?.value === matchedOpt.value &&
            hasExpectedClass &&
            (!wasTranslatedBefore || verifyTick >= 3)
          ) {
            document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
            options?.onSettled?.();
            return;
          }

          if (verifyTick === 7 && currentCombo) {
            // Re-dispatch once mid-way if Google widget missed the initial change
            dispatchComboChange(currentCombo, matchedOpt.value);
          }

          if (verifyTick < 11) {
            window.setTimeout(verifyCompletion, 150);
          } else {
            // Last resort auto-reload so user never needs to refresh manually
            options?.onBeforeReload?.();
            window.location.reload();
          }
        };

        window.setTimeout(verifyCompletion, 150);
        return;
      }

      // Target language option is absent in Google's loaded widget list
      options?.onSettled?.();
      return;
    }

    // Wait up to 4 seconds (80 x 50ms) for async element.js options to finish populating
    if (attempt < 80) {
      window.setTimeout(() => applyWhenComboReady(attempt + 1), 50);
    } else {
      // Only reload if Google Translate actually initialized; avoid reload loops when offline/blocked
      const hasGoogleTranslate = Boolean(
        (window as unknown as { __gtReady?: boolean; google?: { translate?: unknown } }).__gtReady ||
          (window as unknown as { google?: { translate?: unknown } }).google?.translate
      );
      if (hasGoogleTranslate) {
        options?.onBeforeReload?.();
        window.location.reload();
      } else {
        options?.onSettled?.();
      }
    }
  };

  applyWhenComboReady(0);
}

/**
 * Returns dynamically verified languages (always includes Hindi & English, plus every language populated in `.goog-te-combo`).
 */
export function useAvailableLanguages(): LanguageOption[] {
  const [availableCodes, setAvailableCodes] = useState<Set<string> | null>(null);

  useEffect(() => {
    const syncCodes = () => {
      const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
      if (combo && combo.options && combo.options.length > 1) {
        const codes = new Set(
          Array.from(combo.options)
            .map((o) => o.value.toLowerCase())
            .filter(Boolean)
        );
        setAvailableCodes(codes);
        return true;
      }
      return false;
    };

    if (syncCodes()) return;

    let attempts = 0;
    const poll = window.setInterval(() => {
      attempts += 1;
      if (syncCodes() || attempts > 40) {
        window.clearInterval(poll);
      }
    }, 150);

    const onReady = () => {
      window.setTimeout(syncCodes, 250);
    };
    window.addEventListener('gt-ready', onReady);

    return () => {
      window.clearInterval(poll);
      window.removeEventListener('gt-ready', onReady);
    };
  }, []);

  if (!availableCodes) return LANGUAGES;

  return LANGUAGES.filter((lang) => {
    if (lang.code === 'hi' || lang.code === 'en') return true;
    const candidates = [lang.code, ...(CODE_ALIASES[lang.code] || [])].map((c) => c.toLowerCase());
    return candidates.some((c) => availableCodes.has(c));
  });
}

interface LanguageDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  currentLangCode: string;
  onSelectLanguage: (lang: LanguageOption) => void;
  isHindi: boolean;
  triggerRef?: React.RefObject<HTMLElement>;
  className?: string;
}

/**
 * Compact Justdial-Style Language Dropdown
 * Renders directly under the language button without full-screen blocking overlay.
 */
export const LanguageDropdown: React.FC<LanguageDropdownProps> = ({
  isOpen,
  onClose,
  currentLangCode,
  onSelectLanguage,
  isHindi,
  triggerRef,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'indian' | 'international'>('all');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const availableLanguages = useAvailableLanguages();

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Click outside listener (ignores clicks on trigger button so toggle works crisply)
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef?.current && triggerRef.current.contains(target)) {
        return;
      }
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        onClose();
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 10);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const filteredLanguages = availableLanguages.filter((lang) => {
    const matchesCategory =
      activeCategory === 'all' || lang.category === activeCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      lang.nativeName.toLowerCase().includes(query) ||
      lang.englishName.toLowerCase().includes(query) ||
      lang.region.toLowerCase().includes(query) ||
      lang.code.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div
      ref={dropdownRef}
      role="dialog"
      aria-modal="false"
      aria-label="Language Selector"
      translate="no"
      className={`notranslate absolute right-0 top-full mt-2 w-72 sm:w-80 max-w-[calc(100vw-24px)] bg-white rounded-2xl shadow-2xl border border-[#D4A017]/40 overflow-hidden z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150 ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Compact Top Header */}
      <div className="px-3.5 py-2.5 bg-gradient-to-r from-[#FFFBF2] to-[#FFF4DD] border-b border-[#D4A017]/25 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-lg bg-[#FF9933]/20 flex items-center justify-center shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#7A1F1F]" />
          </div>
          <div className="truncate">
            <h4 className="text-xs font-black text-[#7A1F1F] leading-tight">
              <span>{isHindi ? 'भाषा चुनें' : 'Select Language'}</span>
            </h4>
            <p className="text-[10px] text-slate-500 font-medium">
              <span>{availableLanguages.length}+ Languages</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="p-1 rounded-full hover:bg-black/5 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mini Search & Category Filters */}
      <div className="p-2.5 pb-2 bg-white border-b border-slate-100 space-y-2">
        {/* Search input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isHindi ? 'भाषा खोजें...' : 'Search language...'}
            className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1.5 focus:ring-[#FF9933] font-medium"
            autoFocus
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Small Category Tabs */}
        <div className="flex items-center gap-1 text-[11px]">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${activeCategory === 'all'
                ? 'bg-[#7A1F1F] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
          >
            <span>{isHindi ? 'सभी' : 'All'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('indian')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${activeCategory === 'indian'
                ? 'bg-[#7A1F1F] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
          >
            <span>{isHindi ? 'भारतीय' : 'Indian'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('international')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${activeCategory === 'international'
                ? 'bg-[#7A1F1F] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
          >
            <span>{isHindi ? 'अन्य' : 'Global'}</span>
          </button>
        </div>
      </div>

      {/* Language List - Smooth & Compact */}
      <div className="p-1.5 max-h-60 overflow-y-auto space-y-0.5 divide-y-0">
        {filteredLanguages.map((lang) => {
          const isSelected = currentLangCode.toLowerCase() === lang.code.toLowerCase();

          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                onSelectLanguage(lang);
                onClose();
              }}
              className={`w-full px-2.5 py-1.5 rounded-xl flex items-center justify-between text-left transition-all cursor-pointer group ${isSelected
                  ? 'bg-[#FFF4DD] text-[#7A1F1F] font-bold shadow-xs'
                  : 'hover:bg-slate-50 text-slate-700'
                }`}
            >
              <div className="flex items-baseline gap-1.5 min-w-0 pr-2">
                <span className={`text-xs font-bold leading-tight ${isSelected ? 'text-[#7A1F1F]' : 'text-slate-900 group-hover:text-[#7A1F1F]'}`}>
                  {lang.nativeName}
                </span>
                <span className="text-[11px] text-slate-400 font-normal truncate">
                  ({lang.englishName})
                </span>
              </div>

              {isSelected ? (
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              ) : (
                <span className="text-[10px] font-mono uppercase text-slate-400 px-1.5 py-0.5 rounded bg-slate-100 group-hover:bg-[#FF9933]/20 group-hover:text-[#7A1F1F] transition-colors shrink-0">
                  {lang.code}
                </span>
              )}
            </button>
          );
        })}

        {filteredLanguages.length === 0 && (
          <div className="text-center py-6 text-slate-400 text-xs">
            <span>{isHindi ? 'कोई भाषा नहीं मिली' : 'No language found'}</span>
          </div>
        )}
      </div>

      {/* Bottom Compact Reset Action */}
      <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="truncate">{isHindi ? 'तुरंत अनुवाद' : 'Instant Translate'}</span>
        <button
          type="button"
          onClick={() => {
            onSelectLanguage({
              code: 'hi',
              nativeName: 'हिन्दी',
              englishName: 'Hindi',
              region: 'राष्ट्रीय / आधिकारिक',
              category: 'indian',
            });
            onClose();
          }}
          className="text-[#7A1F1F] font-bold hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3 text-[#FF9933]" />
          <span>{isHindi ? 'मूल हिन्दी' : 'Reset to Hindi'}</span>
        </button>
      </div>
    </div>
  );
};

/**
 * Backward compatibility export: LanguageModal now renders the compact LanguageDropdown
 */
export const LanguageModal = LanguageDropdown;
