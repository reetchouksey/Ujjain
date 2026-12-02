import React, { useState } from 'react';
import { Calendar, AlertCircle, ChevronDown, MapPin, Clock } from 'lucide-react';
import { Container } from '../shared/Container';
import { ContentSchema } from '../../data/types';
import { CONFIG } from '../../config';

interface ShahiSnanSectionProps {
  content: ContentSchema['shahiSnanSection'];
  isHindi: boolean;
}

export const ShahiSnanSection: React.FC<ShahiSnanSectionProps> = ({ content, isHindi }) => {
  const [showAllParva, setShowAllParva] = useState(false);

  return (
    <section
      id="shahi-snan"
      className="relative py-16 sm:py-24 bg-slate-950 text-white overflow-hidden border-y border-slate-800 scroll-mt-24 sm:scroll-mt-28"
      aria-label="Simhastha Shahi Snan Schedule"
    >
      {/* Background Subtle Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #F59E0B 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <Container size="default" className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="flex justify-center mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-white/10 text-amber-400 border border-white/20 shadow-soft">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>{content.badge}</span>
            </span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4 tracking-tight ${
              isHindi ? 'font-hindi-heading' : 'font-en-heading'
            }`}
          >
            {content.title}
          </h2>

          {/* Clean Amber Divider */}
          <div className="flex items-center justify-center gap-2 my-4">
            <div className="w-12 h-1 rounded-full bg-amber-500" />
            <div className="w-3 h-1 rounded-full bg-slate-700" />
          </div>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {content.subtitle}
          </p>

          {/* Reported Notice Badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-amber-500/40 text-xs sm:text-sm text-amber-400 font-semibold shadow-xs">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{content.reportedNotice}</span>
          </div>
        </div>

        {/* 3 Large Royal Shahi Snan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {CONFIG.DATES.shahiSnan.map((snan, index) => (
            <div
              key={snan.id}
              className="relative bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-card-hover hover:border-amber-500 transition-colors flex flex-col justify-between group"
            >
              {/* Card Top Pill: Snan Ordinal & Badge */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400 font-mono">
                    <span>#{index + 1} • </span>
                    <span>{isHindi ? snan.typeHi : snan.typeEn}</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    {isHindi ? 'प्रतीक्षित संभावित' : 'Reported'}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className={`text-xl sm:text-2xl font-black text-white mb-2 leading-snug group-hover:text-amber-400 transition-colors ${
                    isHindi ? 'font-hindi-heading' : 'font-en-heading'
                  }`}
                >
                  {isHindi ? snan.titleHi : snan.titleEn}
                </h3>

                {/* Big Date Display */}
                <div className="flex items-baseline gap-2.5 text-2xl sm:text-3xl font-black text-amber-400 mb-1 font-mono tracking-tight">
                  <Calendar className="w-6 h-6 text-amber-500 shrink-0" />
                  <span>{isHindi ? snan.dateHi : snan.dateEn}</span>
                </div>

                <div className="text-xs font-semibold text-slate-400 mb-4 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? snan.dayHi : snan.dayEn}</span>
                  {snan.tithiHi && (
                    <>
                      <span>•</span>
                      <span className="text-amber-300">{isHindi ? snan.tithiHi : snan.tithiEn}</span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {isHindi ? snan.descHi : snan.descEn}
                </p>
              </div>

              {/* Venue */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="font-semibold truncate">{isHindi ? snan.venueHi : snan.venueEn}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 7 Parva Snan Schedule Expander Row */}
        <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-card-hover mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-amber-400" />
                <h3 className="text-lg sm:text-xl font-black text-white">
                  {content.parvaSnanTitle}
                </h3>
              </div>
              <p className="text-sm text-slate-400">
                {content.parvaSnanCountText}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllParva(!showAllParva)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs sm:text-sm transition-all shadow-amber-glow cursor-pointer shrink-0"
            >
              <span>{content.viewScheduleLinkText}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showAllParva ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Expanded Parva Snan Rows */}
          {showAllParva && (
            <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
              {CONFIG.DATES.parvaSnanList.map((parva, idx) => (
                <div
                  key={parva.id}
                  className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-white block">
                      <span>{idx + 1}. </span>
                      <span>{isHindi ? parva.titleHi : parva.titleEn}</span>
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      {isHindi ? parva.tithiHi : parva.tithiEn}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-400 font-mono font-bold text-[11px] block">
                      {isHindi ? parva.dateHi : parva.dateEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modern Festival Timeline Strip */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <span className="text-xs font-black uppercase tracking-wider text-amber-400 font-mono">
              {content.timelineTitle}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {isHindi
                ? `${CONFIG.DATES.durationDaysHi} • ${CONFIG.DATES.periodHi}`
                : `${CONFIG.DATES.durationDaysEn} • ${CONFIG.DATES.periodEn}`}
            </span>
          </div>

          {/* Timeline Bar */}
          <div className="relative">
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 w-full" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-xs">
              <div className="text-left">
                <span className="text-amber-400 font-bold block">{content.timelineStart}</span>
                <span className="text-slate-400 text-[11px]">{isHindi ? 'महोत्सव शुभारंभ' : 'Opening'}</span>
              </div>
              <div className="text-left sm:text-center">
                <span className="text-white font-bold block">09 Apr 2028</span>
                <span className="text-amber-400 text-[11px]">{isHindi ? 'प्रथम शाही स्नान' : '1st Shahi Snan'}</span>
              </div>
              <div className="text-left sm:text-center">
                <span className="text-white font-bold block">23 Apr 2028</span>
                <span className="text-amber-400 text-[11px]">{isHindi ? 'द्वितीय शाही स्नान' : '2nd Shahi Snan'}</span>
              </div>
              <div className="text-right">
                <span className="text-amber-400 font-bold block">{content.timelineEnd}</span>
                <span className="text-slate-400 text-[11px]">{isHindi ? 'महापर्व पूर्णाहुति' : 'Culmination'}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
