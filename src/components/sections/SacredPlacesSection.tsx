import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { SmartImage } from '../shared/SmartImage';
import { ContentSchema } from '../../data/types';
import { IMAGES } from '../../data/media';

interface SacredPlacesSectionProps {
  content: ContentSchema['sacredPlaces'];
  isHindi: boolean;
}

export const SacredPlacesSection: React.FC<SacredPlacesSectionProps> = ({ content, isHindi }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredPlaces = content.items.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <section id="sacred-places" className="py-16 sm:py-24 bg-white border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        {/* Section Header */}
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        {/* Filter Chips Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10 sm:mb-12">
          {content.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-soft scale-105 border border-slate-900'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 hover:text-slate-950'
                }`}
              >
                <span>{filter.label}</span>
                {filter.id === 'all' && (
                  <span className="ml-1.5 text-xs opacity-75">({content.items.length})</span>
                )}
              </button>
            );
          })}
        </div>

        {/* 14 Sacred Places Grid with Ultra-Rich Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPlaces.map((place) => {
            const media = IMAGES[place.imageId];
            const filename = media?.filename || 'hero-poster.jpg';
            const alt = isHindi ? media?.altHi || place.name : media?.altEn || place.name;

            return (
              <div
                key={place.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-soft overflow-hidden flex flex-col justify-between group"
              >
                {/* Image Header with Aspect Ratio */}
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SmartImage
                    imageId={place.imageId}
                    filename={filename}
                    alt={alt}
                    className="w-full h-full"
                    imageClassName="object-cover"
                  />

                  {/* Category Pill Tag */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200/80 shadow-soft">
                      <MapPin className="w-3 h-3 text-amber-600" />
                      <span>{place.categoryLabel}</span>
                    </span>
                  </div>

                  {/* Gradient scrim */}
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-lg sm:text-xl font-bold text-slate-900 mb-2 leading-snug group-hover:text-amber-600 transition-colors ${
                        isHindi ? 'font-hindi-heading' : 'font-en-heading'
                      }`}
                    >
                      {place.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-4">
                      {place.desc}
                    </p>
                  </div>

                  {/* Card Bottom Link */}
                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider font-mono">
                      {place.tag}
                    </span>
                    <a
                      href={place.href}
                      className="inline-flex items-center gap-1 font-bold text-amber-600 hover:text-amber-700 group-hover:translate-x-1 transition-transform"
                    >
                      <span>{content.detailsButtonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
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
