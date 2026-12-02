import React from 'react';
import { Calendar, Heart, Shield, Landmark, Flame } from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { SmartImage } from '../shared/SmartImage';
import { ContentSchema } from '../../data/types';
import { IMAGES } from '../../data/media';

interface RitualsSectionProps {
  content: ContentSchema['rituals'];
  isHindi: boolean;
}

export const RitualsSection: React.FC<RitualsSectionProps> = ({ content, isHindi }) => {
  const getRitualIcon = (index: number) => {
    switch (index) {
      case 0: return <Flame className="w-4 h-4 text-amber-500" />;
      case 1: return <Calendar className="w-4 h-4 text-amber-600" />;
      case 2: return <Flame className="w-4 h-4 text-orange-500" />;
      case 3: return <Heart className="w-4 h-4 text-rose-500" />;
      case 4: return <Shield className="w-4 h-4 text-amber-500" />;
      case 5: return <Landmark className="w-4 h-4 text-sky-600" />;
      default: return <Landmark className="w-4 h-4 text-amber-500" />;
    }
  };

  return (
    <section id="rituals" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        {/* 6 Sacred Experiences Grid with Ultra-Rich Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {content.items.map((item, idx) => {
            const media = item.imageId ? IMAGES[item.imageId] : null;
            const filename = media?.filename || 'kumbh-procession.jpg';
            const alt = isHindi ? media?.altHi || item.title : media?.altEn || item.title;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-soft overflow-hidden flex flex-col justify-between group"
              >
                {/* Image Header */}
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <SmartImage
                    imageId={item.imageId || 'akharaProcession'}
                    filename={filename}
                    alt={alt}
                    className="w-full h-full"
                    imageClassName="object-cover"
                  />

                  {/* Ritual Type Pill */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200/80 shadow-soft">
                      {getRitualIcon(idx)}
                      <span>{item.ritualType}</span>
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-xl font-bold text-slate-900 mb-1 leading-snug group-hover:text-amber-600 transition-colors ${isHindi ? 'font-hindi-heading' : 'font-en-heading'
                        }`}
                    >
                      {item.title}
                    </h3>
                    <div className="text-xs font-semibold text-amber-600 mb-3">
                      {item.subtitle}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
