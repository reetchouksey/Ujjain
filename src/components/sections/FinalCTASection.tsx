import React from 'react';
import { Calendar, ArrowRight, Compass } from 'lucide-react';
import { Container } from '../shared/Container';
import { Button } from '../shared/Button';
import { ContentSchema } from '../../data/types';
import { CONFIG } from '../../config';

interface FinalCTASectionProps {
  content: ContentSchema['finalCta'];
  isHindi: boolean;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ content, isHindi }) => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFBF2] overflow-hidden">
      <Container size="default">
        {/* Light Devotional Call-to-Action Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-elevated p-8 sm:p-14 lg:p-16 text-center bg-gradient-to-br from-[#FFF4DD] via-[#FFFBF2] to-[#FFE8C2] border-2 border-[#D4A017] text-[#7A1F1F]">
          {/* Subtle background mandala / dot pattern */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #D4A017 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-white text-[#7A1F1F] border border-[#D4A017] shadow-xs">
                <Calendar className="w-3.5 h-3.5 text-[#FF9933]" />
                <span>{content.badge}</span>
              </span>
            </div>

            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-black text-[#7A1F1F] tracking-tight leading-tight ${
                isHindi ? 'font-hindi-heading' : 'font-en-heading'
              }`}
            >
              {content.title}
            </h2>

            <p className="text-base sm:text-lg text-[#2B2B2B]/85 leading-relaxed font-normal max-w-xl mx-auto">
              {content.subtitle}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={CONFIG.EAZNAV_URL}
                external={true}
                variant="primary"
                size="lg"
                icon={<Compass className="w-5 h-5 text-[#7A1F1F]" />}
                className="w-full sm:w-auto shadow-elevated"
              >
                {content.ctaPrimary}
              </Button>

              <Button
                href="#shahi-snan"
                variant="outline"
                size="lg"
                icon={<ArrowRight className="w-5 h-5 text-[#7A1F1F]" />}
                className="w-full sm:w-auto"
              >
                {content.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
