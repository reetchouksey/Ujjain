import React from 'react';
import { Calendar, MapPin, Droplets, Clock } from 'lucide-react';
import { Container } from '../shared/Container';
import { ContentSchema, KeyInfoCard } from '../../data/types';

interface KeyInfoStripProps {
  content: ContentSchema['keyFacts'];
  isHindi: boolean;
}

export const KeyInfoStrip: React.FC<KeyInfoStripProps> = ({ content, isHindi }) => {
  const getIcon = (iconName: KeyInfoCard['icon']) => {
    const iconClass = "w-6 h-6 text-amber-500";
    switch (iconName) {
      case 'Calendar':
        return <Calendar className={iconClass} />;
      case 'MapPin':
        return <MapPin className={iconClass} />;
      case 'Droplet':
        return <Droplets className={iconClass} />;
      case 'Clock':
        return <Clock className={iconClass} />;
      default:
        return <MapPin className={iconClass} />;
    }
  };

  return (
    <section className="py-8 sm:py-12 bg-white" aria-label="Simhastha Key Facts">
      <Container size="default">
        <h2 className="sr-only">{content.heading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {content.cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 shadow-soft flex items-start gap-4"
            >
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 shrink-0">
                <span>
                  {getIcon(card.icon)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[11px] uppercase tracking-wider font-extrabold text-amber-600 font-mono">
                  {card.label}
                </span>
                <div
                  className={`text-xl font-black text-slate-900 mt-0.5 tracking-tight break-words ${isHindi ? 'font-hindi-heading' : 'font-en-heading'
                    }`}
                >
                  {card.value}
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-snug font-medium">
                  {card.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
