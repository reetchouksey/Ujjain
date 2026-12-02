import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { ContentSchema } from '../../data/types';

interface FAQSectionProps {
  content: ContentSchema['faq'];
  isHindi: boolean;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ content, isHindi }) => {
  const [openId, setOpenId] = useState<string | null>(content.items[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-[#D4A017]/30 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        {/* 8 FAQ Items in 2-Column Responsive Layout - Zero Blank Margin */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {content.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#FFFBF2] rounded-2xl border border-[#D4A017]/30 overflow-hidden transition-all duration-200 shadow-xs h-fit"
              >
                <button
                  type="button"
                  id={`faq-btn-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 select-none focus:outline-none focus:ring-2 focus:ring-[#FF9933] cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-lg bg-[#FFF4DD] text-[#7A1F1F] shrink-0 mt-0.5 border border-[#D4A017]/30">
                      <HelpCircle className="w-4 h-4 text-[#FF9933]" />
                    </div>
                    <span
                      className={`text-base font-bold text-[#7A1F1F] leading-snug ${isHindi ? 'font-hindi-heading' : 'font-en-heading'
                        }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <div className="shrink-0 p-1 rounded-full bg-white border border-[#D4A017]/30">
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A1F1F] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#FF9933]' : ''
                        }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#2B2B2B]/85 leading-relaxed border-t border-[#D4A017]/20"
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
