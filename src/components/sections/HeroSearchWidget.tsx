import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  Clock,
  Search,
  Compass,
  Phone,
} from 'lucide-react';
import { Container } from '../shared/Container';
import { CONFIG } from '../../config';

interface HeroSearchWidgetProps {
  isHindi: boolean;
}

export const HeroSearchWidget: React.FC<HeroSearchWidgetProps> = ({ isHindi }) => {
  const [locationQuery, setLocationQuery] = useState('Ram Ghat, Ujjain');
  const [categoryQuery, setCategoryQuery] = useState('Shahi Snan & Darshan');
  const [durationQuery, setDurationQuery] = useState('1 - 3 Days');

  const popularTags = [
    { label: isHindi ? '#महाकालेश्वर' : '#Mahakaleshwar', href: '#sacred-places' },
    { label: isHindi ? '#रामघाट-आरती' : '#RamGhatAarti', href: '#rituals' },
    { label: isHindi ? '#शाहीस्नान-तिथियां' : '#ShahiSnanDates', href: '#shahi-snan' },
    { label: isHindi ? '#तीर्थ-मानचित्र' : '#SacredMap', href: '#map' },
    { label: isHindi ? '#टेंट-सिटी-आवास' : '#StayOptions', href: '#travel-guide' },
  ];

  return (
    <section id="plan-visit" className="relative z-30 bg-[#FFFBF2] py-8 sm:py-10 border-b border-[#D4A017]/30 shadow-sm scroll-mt-24 sm:scroll-mt-28" aria-label="Trip Discovery">
      <Container size="default">
        <div className="bg-white rounded-3xl shadow-elevated border border-[#D4A017]/30 p-5 sm:p-8 w-full relative z-20">
          {/* Top Label & Quick Helpline Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-500" />
              <span>
                {isHindi
                  ? 'तीर्थ यात्रा योजना बनाएं • अपनी पसंद का स्थल एवं अनुष्ठान चुनें'
                  : 'Plan Your Simhastha Pilgrimage • Select Destination & Experience'}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-amber-50 text-amber-900 px-3.5 py-1.5 rounded-full text-xs font-bold border border-amber-200">
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              <span className="font-semibold">{isHindi ? '24/7 तीर्थयात्री हेल्पलाइन:' : '24/7 Pilgrim Helpline:'}</span>
              <span className="font-mono text-xs font-bold">{isHindi ? CONFIG.HELPLINE_HI : CONFIG.HELPLINE_EN}</span>
            </div>
          </div>

          {/* 4-Column Full-Width Discovery Grid + Saffron Action Button */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-center">
            {/* Field 1: Ghats & Shrines */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-colors">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {isHindi ? 'स्थान / घाट' : 'Destination'}
                </span>
                <select
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none cursor-pointer truncate"
                >
                  <option value="Ram Ghat, Ujjain">{isHindi ? 'राम घाट एवं दत्त अखाड़ा' : 'Ram Ghat & Riverfront'}</option>
                  <option value="Mahakaleshwar">{isHindi ? 'श्री महाकालेश्वर ज्योतिर्लिंग' : 'Mahakaleshwar Temple'}</option>
                  <option value="Harsiddhi Shaktipeeth">{isHindi ? 'हरसिद्धि शक्तिपीठ' : 'Harsiddhi Shaktipeeth'}</option>
                  <option value="Kal Bhairav">{isHindi ? 'काल भैरव मंदिर' : 'Kal Bhairav Temple'}</option>
                  <option value="Sandipani Ashram">{isHindi ? 'सांदिपनि आश्रम' : 'Sandipani Ashram'}</option>
                </select>
              </div>
            </div>

            {/* Field 2: Experience / Ritual */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-colors">
              <Calendar className="w-5 h-5 text-amber-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {isHindi ? 'अनुष्ठान / अनुभव' : 'Experience'}
                </span>
                <select
                  value={categoryQuery}
                  onChange={(e) => setCategoryQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none cursor-pointer truncate"
                >
                  <option value="Shahi Snan & Darshan">{isHindi ? 'शाही स्नान एवं अमृत डुबकी' : 'Shahi Snan (Royal Baths)'}</option>
                  <option value="Evening Kshipra Aarti">{isHindi ? 'सायंकालीन क्षिप्रा महाआरती' : 'Evening Kshipra Aarti'}</option>
                  <option value="Peshwai Processions">{isHindi ? 'अखाड़ा पेशवाई शोभायात्रा' : 'Akhara Peshwai Procession'}</option>
                  <option value="Heritage Walks">{isHindi ? 'प्राचीन अवंतिका परिक्रमा' : 'Old City Heritage Walk'}</option>
                </select>
              </div>
            </div>

            {/* Field 3: Duration */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-colors">
              <Clock className="w-5 h-5 text-sky-600 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {isHindi ? 'यात्रा अवधि' : 'Trip Length'}
                </span>
                <select
                  value={durationQuery}
                  onChange={(e) => setDurationQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none cursor-pointer truncate"
                >
                  <option value="1 Day">{isHindi ? '1 दिवसीय आवश्यक दर्शन' : '1 Day (Highlights)'}</option>
                  <option value="2-3 Days">{isHindi ? '2-3 दिवसीय पूर्ण परिक्रमा' : '2-3 Days (Full Circuit)'}</option>
                  <option value="5+ Days">{isHindi ? '5+ दिवसीय महाकुंभ वास' : '5+ Days (Mahakumbh Stay)'}</option>
                </select>
              </div>
            </div>

            {/* Field 4: Saffron Search Button */}
            <a
              href="#sacred-places"
              className="w-full py-4 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-amber-glow hover:shadow-card-hover transition-all cursor-pointer group"
            >
              <Search className="w-4 h-4 text-slate-950 group-hover:scale-110 transition-transform" />
              <span>{isHindi ? 'गाइड खोजें' : 'Search Guides'}</span>
            </a>
          </div>

          {/* Trending Pilgrim Tags */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100 text-xs">
            <span className="text-slate-500 font-bold">
              {isHindi ? 'ट्रेंडिंग गाइड्स:' : 'Trending Guides:'}
            </span>
            {popularTags.map((t) => (
              <a
                key={t.href}
                href={t.href}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-amber-500 text-slate-700 hover:text-slate-950 transition-colors font-semibold"
              >
                {t.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
