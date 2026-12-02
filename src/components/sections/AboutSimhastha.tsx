import React from 'react';
import { Sun, CheckCircle2 } from 'lucide-react';
import { Container } from '../shared/Container';
import { SmartImage } from '../shared/SmartImage';
import { Badge } from '../shared/Badge';
import { ContentSchema } from '../../data/types';

interface AboutSimhasthaProps {
  content: ContentSchema['about'];
  isHindi: boolean;
}

export const AboutSimhastha: React.FC<AboutSimhasthaProps> = ({ content, isHindi }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-50 overflow-hidden border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Narrative & Jupiter Explainer */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex items-center gap-2">
              <Badge variant="saffron">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                {content.badge}
              </Badge>
            </div>

            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight ${
                isHindi ? 'font-hindi-heading' : 'font-en-heading'
              }`}
            >
              {content.title}
            </h2>

            {/* Clean Amber Accent Line */}
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 rounded-full bg-amber-500" />
              <div className="w-3 h-1 rounded-full bg-slate-300" />
            </div>

            <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              <p>{content.paragraph1}</p>
              <p>{content.paragraph2}</p>
            </div>

            {/* Explainer Box: Why Jupiter in Leo Matters */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft">
              <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 mb-2">
                <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{content.jupiterExplainer.title}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                {content.jupiterExplainer.body}
              </p>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 font-semibold flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{content.jupiterExplainer.astronomicalSignificance}</span>
              </div>
            </div>

            {/* Highlights List */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {content.highlights.map((h, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs"
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{h.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Arch-Framed Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="relative rounded-t-[140px] rounded-b-3xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-card-hover border-4 border-white">
                <SmartImage
                  imageId="aboutSimhasthaKshipra"
                  filename="about-simhastha-kshipra.jpg"
                  alt={content.imageCaption}
                  className="w-full h-full"
                  imageClassName="object-cover"
                />

                <div className="absolute bottom-4 inset-x-4 text-center bg-white/95 backdrop-blur-md py-3 px-4 rounded-2xl border border-slate-200 text-xs text-slate-900 font-bold shadow-soft">
                  {content.imageCaption}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
