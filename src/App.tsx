import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { contentHi } from './data/content.hi';
import { contentEn } from './data/content.en';

// Section Components in exact required order
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { HeroSearchWidget } from './components/sections/HeroSearchWidget';
import { KeyInfoStrip } from './components/sections/KeyInfoStrip';
import { AboutSimhastha } from './components/sections/AboutSimhastha';
import { ShahiSnanSection } from './components/sections/ShahiSnanSection';
import { SacredPlacesSection } from './components/sections/SacredPlacesSection';
import { RitualsSection } from './components/sections/RitualsSection';
import { MapSection } from './components/sections/MapSection';
import { TravelGuideSection } from './components/sections/TravelGuideSection';
import { GallerySection } from './components/sections/GallerySection';
import { DosAndDontsSection } from './components/sections/DosAndDontsSection';
import { EmergencySection } from './components/sections/EmergencySection';
import { NewsSection } from './components/sections/NewsSection';
import { FAQSection } from './components/sections/FAQSection';
import { FinalCTASection } from './components/sections/FinalCTASection';
import { FooterSection } from './components/sections/FooterSection';
import {
  LanguageOption,
  triggerGoogleTranslate,
  parseGoogleTransCookie,
  findLanguageByCode,
  isDomGoogleTranslated,
  clearGoogleTranslateCookies,
  LANG_STORAGE_KEY,
} from './components/shared/LanguageModal';

function getInitialLanguageState(): {
  lang: 'hi' | 'en';
  activeLangCode: string;
  activeLangName: string;
} {
  // 1. Trust active Google Translate cookie first so pill ALWAYS matches translated DOM
  const cookieCode = parseGoogleTransCookie();
  if (cookieCode) {
    if (cookieCode.toLowerCase() === 'en') {
      return { lang: 'en', activeLangCode: 'en', activeLangName: 'English' };
    }
    if (cookieCode.toLowerCase() === 'hi') {
      return { lang: 'hi', activeLangCode: 'hi', activeLangName: 'हिन्दी' };
    }
    const found = findLanguageByCode(cookieCode);
    if (found) {
      return {
        lang: 'hi',
        activeLangCode: found.code,
        activeLangName: found.nativeName,
      };
    }
  }

  // 2. Otherwise check sessionStorage (used across clean en <-> hi or restore transitions)
  try {
    const saved = sessionStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en') {
      return { lang: 'en', activeLangCode: 'en', activeLangName: 'English' };
    }
  } catch {
    // Ignore storage error
  }

  return { lang: 'hi', activeLangCode: 'hi', activeLangName: 'हिन्दी' };
}

class TranslationErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (error.name === 'NotFoundError' || error.message.includes('removeChild')) {
      window.location.reload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFFBF2] p-6 text-center">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-full bg-[#7A1F1F] text-white font-bold text-sm shadow-md cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  const initialLang = getInitialLanguageState();
  const [lang, setLang] = useState<'hi' | 'en'>(initialLang.lang);
  const [activeLangCode, setActiveLangCode] = useState<string>(initialLang.activeLangCode);
  const [activeLangName, setActiveLangName] = useState<string>(initialLang.activeLangName);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<number>(1.0);
  const pendingTranslateCodeRef = useRef<string | null>(null);

  const isHindi = lang === 'hi';
  const content = isHindi ? contentHi : contentEn;

  // Keep <html lang> and <html dir> aligned with active language on mount
  useEffect(() => {
    const isRtl = activeLangCode === 'ar' || activeLangCode === 'ur';
    document.documentElement.lang = activeLangCode;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [activeLangCode]);

  // Trigger Google Translate ONLY AFTER React finishes committing Hindi DOM (fixes en -> foreign race)
  useEffect(() => {
    if (lang === 'hi' && pendingTranslateCodeRef.current) {
      const target = pendingTranslateCodeRef.current;
      pendingTranslateCodeRef.current = null;
      requestAnimationFrame(() => {
        triggerGoogleTranslate(target, {
          onSettled: () => setIsTranslating(false),
          onBeforeReload: () => setIsTranslating(true),
        });
      });
    }
  }, [lang]);

  const handleSelectLanguage = (selectedLang: LanguageOption) => {
    const targetCode = selectedLang.code;
    setActiveLangCode(targetCode);
    setActiveLangName(selectedLang.nativeName);

    if (targetCode === 'hi') {
      pendingTranslateCodeRef.current = null;
      if (isDomGoogleTranslated() || (activeLangCode !== 'hi' && activeLangCode !== 'en')) {
        setIsTranslating(true);
        triggerGoogleTranslate('hi', {
          onSettled: () => {
            setLang('hi');
            setIsTranslating(false);
          },
          onBeforeReload: () => setIsTranslating(true),
        });
      } else {
        clearGoogleTranslateCookies();
        try { sessionStorage.setItem(LANG_STORAGE_KEY, 'hi'); } catch { /* noop */ }
        document.documentElement.lang = 'hi';
        document.documentElement.dir = 'ltr';
        setLang('hi');
      }
      return;
    }

    if (targetCode === 'en') {
      pendingTranslateCodeRef.current = null;
      if (isDomGoogleTranslated() || (activeLangCode !== 'hi' && activeLangCode !== 'en')) {
        setIsTranslating(true);
        triggerGoogleTranslate('en', {
          onSettled: () => {
            setLang('en');
            setIsTranslating(false);
          },
          onBeforeReload: () => setIsTranslating(true),
        });
      } else {
        clearGoogleTranslateCookies();
        try { sessionStorage.setItem(LANG_STORAGE_KEY, 'en'); } catch { /* noop */ }
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
        setLang('en');
      }
      return;
    }

    // 25+ regional/international languages via Google Translate from Hindi base
    setIsTranslating(true);
    if (lang !== 'hi') {
      // Wait for React commit to swap contentEn -> contentHi cleanly first
      pendingTranslateCodeRef.current = targetCode;
      setLang('hi');
    } else {
      triggerGoogleTranslate(targetCode, {
        onSettled: () => setIsTranslating(false),
        onBeforeReload: () => setIsTranslating(true),
      });
    }
  };

  const toggleLanguage = () => {
    if (activeLangCode === 'hi') {
      handleSelectLanguage({
        code: 'en',
        nativeName: 'English',
        englishName: 'English',
        region: 'Global / Official',
        category: 'indian',
      });
    } else {
      handleSelectLanguage({
        code: 'hi',
        nativeName: 'हिन्दी',
        englishName: 'Hindi',
        region: 'राष्ट्रीय / आधिकारिक',
        category: 'indian',
      });
    }
  };

  // Smoothly handle initial hash navigation (e.g. #emergency, #plan-visit)
  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const timer = setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  // Stable reveal variant without vertical layout shifts or jumping
  const sectionVariants = {
    hidden: { opacity: 1 },
    visible: { opacity: 1 },
  };

  return (
    <TranslationErrorBoundary>
      <div
        style={{ fontSize: `${fontScale * 100}%` }}
        className={`min-h-screen bg-[#FFFBF2] text-[#2B2B2B] selection:bg-[#FF9933]/30 selection:text-[#7A1F1F] ${
          isHindi ? 'font-hindi-body' : 'font-en-body'
        }`}
      >
        {/* Subtle Translating Indicator Pill */}
        {isTranslating && (
          <div
            translate="no"
            className="notranslate fixed bottom-5 right-5 z-[60] flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/95 text-white text-xs font-bold shadow-2xl border border-amber-400/40 backdrop-blur-md"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF9933] animate-ping" />
            <span>Applying {activeLangName}...</span>
          </div>
        )}

        {/* 1. Fixed Full-Width Devotional Navbar with 5 Mega-Menus and All-Languages Selector */}
        <Navbar
          content={content.navbar}
          isHindi={isHindi}
          currentLang={lang}
          activeLangCode={activeLangCode}
          activeLangName={activeLangName}
          onSelectLanguage={handleSelectLanguage}
          onToggleLang={toggleLanguage}
          fontScale={fontScale}
          onFontScaleChange={setFontScale}
        />

        {/* Main Content Area (no key={lang} or AnimatePresence unmount so DOM nodes remain stable during live translation) */}
        <main>
          {/* 3. Hero: Full-Screen 100svh Video Carousel with 5 slides */}
          <Hero content={content.hero} isHindi={isHindi} />

          {/* 4. Interactive Discovery & Search Widget directly beneath Hero */}
          <HeroSearchWidget isHindi={isHindi} />

          {/* 5. Key Facts Section: 4 cards showing Period, Location, Sacred River, Occurs in 12 Years */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            <KeyInfoStrip content={content.keyFacts} isHindi={isHindi} />
          </motion.div>

          {/* 6. About Simhastha: 2 columns, arch-framed photo, Jupiter in Leo explainer */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <AboutSimhastha content={content.about} isHindi={isHindi} />
          </motion.div>

          {/* 7. Shahi Snan Dates: Deep-maroon-to-saffron gradient section with 3 royal cards & timeline */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <ShahiSnanSection content={content.shahiSnanSection} isHindi={isHindi} />
          </motion.div>

          {/* 8. Sacred Places: 14 places image cards with filter chips */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SacredPlacesSection content={content.sacredPlaces} isHindi={isHindi} />
          </motion.div>

          {/* 9. Rituals & Experiences: 6 sacred experiences */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <RitualsSection content={content.rituals} isHindi={isHindi} />
          </motion.div>

          {/* 10. Sacred River & Temple Map Section */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <MapSection content={content.map} isHindi={isHindi} />
          </motion.div>

          {/* 11. Travel Guide: 8 accessible tabs (Reach, Transport, Stay, Facilities, Safety, Packing, Weather, Food) */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <TravelGuideSection content={content.travelGuide} isHindi={isHindi} />
          </motion.div>

          {/* 12. Media Gallery with Lightbox modal */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <GallerySection content={content.gallery} isHindi={isHindi} />
          </motion.div>

          {/* 13. Do's and Don'ts: 2 columns */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <DosAndDontsSection content={content.guidelines} isHindi={isHindi} />
          </motion.div>

          {/* 14. Emergency & Medical Help */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <EmergencySection content={content.emergency} isHindi={isHindi} />
          </motion.div>

          {/* 15. Official Updates & News */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <NewsSection content={content.news} isHindi={isHindi} />
          </motion.div>

          {/* 16. Frequently Asked Questions */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <FAQSection content={content.faq} isHindi={isHindi} />
          </motion.div>

          {/* 17. Final Call to Action */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <FinalCTASection content={content.finalCta} isHindi={isHindi} />
          </motion.div>
        </main>

        {/* 18. Rich Multi-Column Footer with Disclaimer and Administration Credit */}
        <FooterSection
          content={content.footer}
          currentLang={lang}
          activeLangName={activeLangName}
          onToggleLang={toggleLanguage}
          isHindi={isHindi}
        />
      </div>
    </TranslationErrorBoundary>
  );
};

export default App;
