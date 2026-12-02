import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { ContentSchema } from '../../data/types';

interface DosAndDontsSectionProps {
  content: ContentSchema['guidelines'];
  isHindi: boolean;
}

export const DosAndDontsSection: React.FC<DosAndDontsSectionProps> = ({ content, isHindi }) => {
  return (
    <section id="guidelines" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Column 1: Do's (करणीय) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card-hover text-left">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
              <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3
                className={`text-xl sm:text-2xl font-black text-slate-900 ${isHindi ? 'font-hindi-heading' : 'font-en-heading'
                  }`}
              >
                {content.dosTitle}
              </h3>
            </div>

            <ul className="space-y-4">
              {content.dos.map((item, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <span className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold">
                    ✓
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Don'ts (अकरणीय) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card-hover text-left">
            <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
              <div className="p-2.5 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                <XCircle className="w-6 h-6" />
              </div>
              <h3
                className={`text-xl sm:text-2xl font-black text-slate-900 ${isHindi ? 'font-hindi-heading' : 'font-en-heading'
                  }`}
              >
                {content.dontsTitle}
              </h3>
            </div>

            <ul className="space-y-4">
              {content.donts.map((item, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <span className="mt-1 w-5 h-5 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 text-xs font-bold">
                    ✕
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
