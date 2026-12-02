import React, { useState } from 'react';
import {
  Train,
  Car,
  Plane,
  Tent,
  Building,
  Bed,
  Bus,
  Zap,
  Footprints,
  Droplets,
  HeartPulse,
  ShieldAlert,
  Info,
  ExternalLink,
} from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { ContentSchema } from '../../data/types';

interface TravelGuideSectionProps {
  content: ContentSchema['travelGuide'];
  isHindi: boolean;
}

export const TravelGuideSection: React.FC<TravelGuideSectionProps> = ({ content, isHindi }) => {
  const [activeTabId, setActiveTabId] = useState(content.tabs[0]?.id || 'reach');

  const getSubItemIcon = (iconName: string) => {
    const iconClass = "w-5 h-5 text-amber-500 shrink-0";
    switch (iconName) {
      case 'Train': return <Train className={iconClass} />;
      case 'Car': return <Car className={iconClass} />;
      case 'Plane': return <Plane className={iconClass} />;
      case 'Tent': return <Tent className={iconClass} />;
      case 'Building': return <Building className={iconClass} />;
      case 'Bed': return <Bed className={iconClass} />;
      case 'Bus': return <Bus className={iconClass} />;
      case 'Zap': return <Zap className={iconClass} />;
      case 'Footprints': return <Footprints className={iconClass} />;
      case 'Droplets': return <Droplets className={iconClass} />;
      case 'HeartPulse': return <HeartPulse className={iconClass} />;
      case 'ShieldAlert': return <ShieldAlert className={iconClass} />;
      default: return <Info className={iconClass} />;
    }
  };

  const activeTab = content.tabs.find((t) => t.id === activeTabId) || content.tabs[0];

  return (
    <section id="travel-guide" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        {/* Airport Note Alert */}
        <div className="max-w-3xl mx-auto mb-10 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3 text-xs sm:text-sm text-amber-900 shadow-xs">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{content.airportNote}</span>
        </div>

        {/* 8 Tabs Navigation Header */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-6 border-b border-slate-200 mb-8 sm:mb-12">
          {content.tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-soft scale-105 border border-slate-900'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 hover:text-slate-950'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Panel with Modern Cards */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-card-hover">
          <div className="max-w-2xl mb-8">
            <h3
              className={`text-2xl font-black text-slate-900 mb-2 ${
                isHindi ? 'font-hindi-heading' : 'font-en-heading'
              }`}
            >
              {activeTab.label}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {activeTab.description}
            </p>
          </div>

          {/* Sub-Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTab.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200/80">
                      {getSubItemIcon(item.icon)}
                    </div>
                    <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider font-mono">
                      {item.tag}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* EazNav Parking & Shuttle Integration Banner */}
          <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0">
                <Car className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-slate-900">
                  {isHindi ? 'EazNav नियंत्रित पार्किंग व शटल बस पास' : 'EazNav Regulated Parking & Shuttle Pass'}
                </h5>
                <p className="text-xs text-slate-600">
                  {isHindi
                    ? 'नानाखेड़ा, देवास रोड व इंदौर रोड पार्किंग लॉट, ऑफलाइन QR सत्यापन एवं शटल बस मार्ग'
                    : 'Nanakheda, Dewas Road & Indore Road parking lots, offline QR passes and shuttles'}
                </p>
              </div>
            </div>

            <a
              href="https://event-management-sage-five.vercel.app/parking"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              <span>{isHindi ? 'पार्किंग पास देखें' : 'View Parking Passes'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
