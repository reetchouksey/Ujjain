import React from 'react';
import {
  PhoneCall,
  HeartPulse,
  ShieldAlert,
  Users,
  Info,
  AlertTriangle,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { Container } from '../shared/Container';
import { ContentSchema } from '../../data/types';
import { CONFIG } from '../../config';

interface EmergencySectionProps {
  content: ContentSchema['emergency'];
  isHindi: boolean;
}

export const EmergencySection: React.FC<EmergencySectionProps> = ({ content, isHindi }) => {
  const getCardIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-amber-500";
    switch (iconName) {
      case 'HeartPulse': return <HeartPulse className={iconClass} />;
      case 'ShieldAlert': return <ShieldAlert className={iconClass} />;
      case 'Users': return <Users className={iconClass} />;
      case 'Info': return <Info className={iconClass} />;
      default: return <Info className={iconClass} />;
    }
  };

  return (
    <section id="emergency" className="py-16 sm:py-24 bg-white text-slate-900 overflow-hidden relative border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default" className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="flex justify-center mb-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 shadow-xs">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>{content.badge}</span>
            </span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-3 tracking-tight ${
              isHindi ? 'font-hindi-heading' : 'font-en-heading'
            }`}
          >
            {content.title}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
            {content.subtitle}
          </p>

          {/* Emergency Warning Line */}
          <div className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 text-amber-400 text-xs sm:text-sm font-bold shadow-soft">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{content.emergencyLine}</span>
          </div>
        </div>

        {/* 24/7 Primary Helpline Hero Card */}
        <div className="max-w-2xl mx-auto mb-12 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-card-hover text-center">
          <span className="text-xs font-black uppercase text-amber-400 tracking-widest block mb-2 font-mono">
            {content.helplineCardTitle}
          </span>
          <div className="flex items-center justify-center gap-3 my-3">
            <PhoneCall className="w-8 h-8 text-amber-400 animate-bounce" />
            <span className="text-3xl sm:text-5xl font-black font-mono tracking-tight text-white">
              {isHindi ? CONFIG.HELPLINE_HI : CONFIG.HELPLINE_EN}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            {content.helplineAction}
          </p>

          {/* EazNav Offline Safety & SOS Direct Action */}
          <div className="mt-5 flex justify-center">
            <a
              href="https://event-management-sage-five.vercel.app/safety"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 hover:brightness-110 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-white" />
              <span>{isHindi ? 'EazNav आपातकालीन सुरक्षा व SOS टूल खोलें' : 'Open EazNav Emergency Safety & SOS'}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90" />
            </a>
          </div>
        </div>

        {/* 4 Emergency Department Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/90 shadow-soft transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                    {getCardIcon(card.icon)}
                  </div>
                  <span className="text-[10px] uppercase font-mono font-bold px-2.5 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200">
                    {card.placeholderTag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {card.desc}
                </p>
              </div>

              <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-900">
                  {card.placeholderTag}
                </span>
                <Phone className="w-4 h-4 text-amber-500" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
