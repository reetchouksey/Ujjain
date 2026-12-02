import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { ContentSchema } from '../../data/types';

interface NewsSectionProps {
  content: ContentSchema['news'];
  isHindi: boolean;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ content, isHindi }) => {
  return (
    <section id="news" className="py-16 sm:py-24 bg-[#FFFBF2] border-b border-[#D4A017]/30 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        {/* 3 Official Placeholder News Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {content.items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#D4A017]/30 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#D4A017]/20">
                  <div className="flex items-center gap-1.5 text-xs text-[#7A1F1F] font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-[#FF9933]" />
                    <span>{item.date}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FFF4DD] text-[#7A1F1F] border border-[#D4A017]/40">
                    {item.placeholderTag}
                  </span>
                </div>

                <h3
                  className={`text-lg sm:text-xl font-bold text-[#7A1F1F] mb-3 leading-snug group-hover:text-[#FF9933] transition-colors ${
                    isHindi ? 'font-hindi-heading' : 'font-en-heading'
                  }`}
                >
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#2B2B2B]/75 leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4A017]/20 flex items-center justify-between text-xs">
                <span className="text-[#D4A017] font-semibold">
                  {item.source}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-[#7A1F1F] group-hover:text-[#FF9933]">
                  <span>{content.officialTag}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
