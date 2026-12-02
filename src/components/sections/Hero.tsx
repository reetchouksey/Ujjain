import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  Compass,
  ExternalLink,
} from 'lucide-react';
import { ContentSchema } from '../../data/types';
import { CONFIG } from '../../config';

interface HeroProps {
  content: ContentSchema['hero'];
  isHindi: boolean;
}

interface HeroSlide {
  id: string;
  posterFilename: string;
  categoryEn: string;
  categoryHi: string;
  line1En: string;
  line1Hi: string;
  line2En: string;
  line2Hi: string;
  targetHref: string;
}

export const Hero: React.FC<HeroProps> = ({ isHindi }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const AUTO_PLAY_INTERVAL = 4500; // 4.5 seconds per slide

  // 5 Authentic Full-Screen Ujjain High-Resolution Heritage Photos (100% Static & Stable, Zero Shake/Wobble)
  const slides: HeroSlide[] = [
    {
      id: 'ram-ghat-sunrise',
      posterFilename: 'simhastha-kumbh-ramghat-1920.jpg',
      categoryEn: 'Simhastha Mahakumbh',
      categoryHi: 'सिंहस्थ महाकुंभ',
      line1En: 'Where holy riverbanks welcome millions',
      line1Hi: 'जहाँ पावन क्षिप्रा के राम घाट पर',
      line2En: 'in the sacred celestial nectar of Kumbh',
      line2Hi: 'आस्था और अमृत का अलौकिक महाकुंभ सजता है',
      targetHref: '#about',
    },
    {
      id: 'mahakal-temple',
      posterFilename: 'mahakal-lok-corridor-1920.jpg',
      categoryEn: 'Mahakal Jyotirlinga',
      categoryHi: 'महाकाल ज्योतिर्लिंग',
      line1En: 'Where places of worship',
      line1Hi: 'जहाँ देवाधिदेव महाकाल',
      line2En: 'tell tales as old as time',
      line2Hi: 'युगों-युगों की अमर गाथा सुनाते हैं',
      targetHref: '#sacred-places',
    },
    {
      id: 'morning-ghats',
      posterFilename: 'shri-ram-ghat-ujjain-1920.jpg',
      categoryEn: 'Holy Ghats',
      categoryHi: 'पावन घाट',
      line1En: 'Where ancient stone steps',
      line1Hi: 'जहाँ राम घाट के पावन सोपान',
      line2En: 'embrace the holy currents of eternity',
      line2Hi: 'पुण्यसलिला की अमृत धार छूते हैं',
      targetHref: '#sacred-places',
    },
    {
      id: 'ram-ghat-aarti',
      posterFilename: 'ram-ghat-aarti.jpg',
      categoryEn: 'Evening Aarti',
      categoryHi: 'संध्या महाआरती',
      line1En: 'Where glowing evening lamps',
      line1Hi: 'जहाँ सहस्त्रों दीपों की दिव्य ज्योति',
      line2En: 'illuminate the celestial riverfront',
      line2Hi: 'क्षिप्रा की संध्या को आलोकित करती है',
      targetHref: '#rituals',
    },
    {
      id: 'kumbh-peshwai',
      posterFilename: 'kumbh-procession.jpg',
      categoryEn: 'Akhara & Sadhus',
      categoryHi: 'अखाड़ा दर्शन',
      line1En: 'Where the saintly congregation',
      line1Hi: 'जहाँ अखाड़ों की भव्य पेशवाई',
      line2En: 'celebrates the eternal nectar of Kumbh',
      line2Hi: 'अमृत कुंभ के महामहोत्सव का शंखनाद करती है',
      targetHref: '#shahi-snan',
    },
  ];

  // Automatically advance slides every few seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between"
      aria-label="Full Screen Hero"
    >
      {/* 1. Fullscreen Stacked Slides with Smooth Crossfade Dissolve (Zero Shake, 100% Crisp & Stable) */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlideIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={`/images/${slide.posterFilename}`}
                alt={isHindi ? slide.categoryHi : slide.categoryEn}
                className="w-full h-full object-cover object-center select-none"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {/* 2. Soft Contrast Vignette (Keeps text crystal clear without covering the temple/ghats) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/15 to-black/80 pointer-events-none" />

      {/* Top Spacer for transparent fixed navbar */}
      <div className="w-full pt-24 sm:pt-32 shrink-0" />

      {/* 4. Lower-Third Poetic Caption (Unobstructed with generous line-height for Devanagari) */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto my-auto py-4 sm:py-6 w-full">
        {/* Subtle Horizontal Dash */}
        <div className="w-10 sm:w-14 h-[2px] bg-white/80 mx-auto mb-4 sm:mb-5 rounded-full shadow-sm" />

        {/* 2-Line Poetic Text Stack:
            All 5 slide captions are pre-rendered into the DOM so that Google Website Translator translates
            all 5 slides simultaneously when a language (Telugu, Marathi, Gujarati, etc.) is selected.
            Slide transitions toggle CSS opacity only, without rewriting text nodes or reverting to raw Hindi. */}
        <div className="relative min-h-[96px] sm:min-h-[120px] md:min-h-[140px] flex items-center justify-center w-full">
          {slides.map((slide, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <div
                key={slide.id}
                className={`transition-opacity duration-700 ease-in-out w-full ${
                  isActive
                    ? 'opacity-100 relative z-10 pointer-events-auto'
                    : 'opacity-0 absolute inset-0 z-0 pointer-events-none'
                }`}
                aria-hidden={!isActive}
              >
                <h1
                  className={`text-2xl sm:text-4xl lg:text-5xl text-white font-normal tracking-wide drop-shadow-lg ${
                    isHindi ? 'font-hindi-heading' : 'font-serif'
                  }`}
                >
                  <span className="block leading-snug">
                    {isHindi ? slide.line1Hi : slide.line1En}
                  </span>
                  <span className="block mt-2 sm:mt-3.5 font-semibold leading-snug">
                    {isHindi ? slide.line2Hi : slide.line2En}
                  </span>
                </h1>
              </div>
            );
          })}
        </div>

        {/* EazNav Live Application Launch CTA */}
        <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={CONFIG.EAZNAV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#FF9933] to-[#D4A017] text-white font-bold text-xs sm:text-sm shadow-xl hover:brightness-110 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>{isHindi ? 'EazNav सुरक्षा व नेविगेशन ऐप खोलें' : 'Open EazNav Safety & Navigation'}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-90" />
          </a>
          <a
            href="#map"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/25 transition-all cursor-pointer"
          >
            <span>{isHindi ? 'तीर्थ मानचित्र देखें' : 'View Pilgrimage Map'}</span>
          </a>
        </div>
      </div>

      {/* 5. Bottom Navigation Bar (Categories with Yellow Dividers + Minimal Arrows) */}
      <div className="relative z-20 pb-6 sm:pb-8 px-6 sm:px-12 lg:px-16 w-full flex flex-col md:flex-row items-center justify-between gap-4 shrink-0">
        {/* Horizontal Category Items with Golden-Yellow '|' Dividers */}
        <nav
          aria-label="Hero Categories"
          className="flex items-center flex-wrap justify-center gap-y-2 text-xs sm:text-sm font-semibold tracking-wide drop-shadow-md overflow-x-auto max-w-full"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <React.Fragment key={slide.id}>
                <button
                  type="button"
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`transition-all duration-200 cursor-pointer focus:outline-none ${
                    isActive
                      ? 'text-[#F5A623] font-bold border-b-2 border-[#F5A623] pb-0.5'
                      : 'text-white/90 hover:text-[#F5A623]'
                  }`}
                >
                  <span>{isHindi ? slide.categoryHi : slide.categoryEn}</span>
                </button>
                {idx < slides.length - 1 && (
                  <span className="text-[#F5A623] font-light px-2.5 sm:px-4 select-none opacity-80">
                    |
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Bottom Right Controls: Minimal Navigation Arrows & Play/Pause */}
        <div className="flex items-center gap-1.5 shrink-0 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer focus:outline-none"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md stroke-[2]" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume auto slide' : 'Pause auto slide'}
            className="p-1.5 text-white/80 hover:text-[#F5A623] transition-colors cursor-pointer focus:outline-none"
            title={isPaused ? (isHindi ? 'स्लाइड चलाएं' : 'Play slideshow') : (isHindi ? 'रोकें' : 'Pause')}
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 fill-current text-[#F5A623]" />
            ) : (
              <Pause className="w-3.5 h-3.5 fill-current text-white/90" />
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer focus:outline-none"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-md stroke-[2]" />
          </button>
        </div>
      </div>
    </section>
  );
};
