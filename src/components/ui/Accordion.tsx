import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../../data/types';

interface AccordionProps {
  items: FAQItem[];
  isHindi: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ items, isHindi }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft transition-colors"
          >
            <button
              type="button"
              id={`faq-btn-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${item.id}`}
              onClick={() => toggle(item.id)}
              className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
            >
              <span
                className={`text-base sm:text-lg font-bold text-[#0B1F2A] leading-snug ${
                  isHindi ? 'font-hindi' : 'font-sans'
                }`}
              >
                {item.question}
              </span>
              <div className="p-1.5 rounded-full bg-slate-100 shrink-0 text-slate-700">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                  }`}
                />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden border-t border-slate-100"
                >
                  <p className="p-5 sm:p-6 text-sm sm:text-base text-[#5B6B7A] leading-[1.75]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
