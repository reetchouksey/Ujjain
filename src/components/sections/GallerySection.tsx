import React, { useState } from 'react';
import { Play, Maximize2 } from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { SmartImage } from '../shared/SmartImage';
import { Lightbox, LightboxItem } from '../ui/Lightbox';
import { ContentSchema } from '../../data/types';

interface GallerySectionProps {
  content: ContentSchema['gallery'];
  isHindi: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ content, isHindi }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const lightboxItems: LightboxItem[] = content.items.map((item) => ({
    id: item.id,
    type: item.type,
    src: item.src,
    poster: item.poster,
    title: item.title,
    caption: item.caption,
  }));

  const openLightbox = (index: number) => {
    setActiveMediaIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-white border-b border-slate-100 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        <SectionHeading
          badge={content.badge}
          title={content.title}
          subtitle={content.subtitle}
          isHindi={isHindi}
        />

        <div className="text-center text-xs text-slate-500 mb-8 -mt-6">
          <span>{content.clickPrompt}</span>
        </div>

        {/* Responsive Media Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {content.items.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200/80 shadow-soft cursor-pointer group"
            >
              {item.type === 'video' ? (
                <div className="relative w-full h-full">
                  <SmartImage
                    imageId={item.id}
                    filename={item.poster || 'ram-ghat-aarti.jpg'}
                    alt={item.title}
                    className="w-full h-full"
                    imageClassName="object-cover"
                  />
                  {/* Video Play Badge Overlay */}
                  <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center group-hover:bg-slate-950/20 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-amber-glow">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>
              ) : (
                <SmartImage
                  imageId={item.id}
                  filename={item.src}
                  alt={item.title}
                  className="w-full h-full"
                  imageClassName="object-cover"
                />
              )}

              {/* Hover Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent text-white transition-opacity duration-200">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
                  {item.category}
                </span>
                <span className="text-xs sm:text-sm font-bold block truncate">
                  {item.title}
                </span>
              </div>

              {/* Expand Icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-slate-950/70 text-white backdrop-blur-sm">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <Lightbox
          items={lightboxItems}
          currentIndex={activeMediaIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNavigate={(newIdx) => setActiveMediaIndex(newIdx)}
        />
      </Container>
    </section>
  );
};
