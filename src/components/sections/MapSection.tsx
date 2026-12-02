import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  ExternalLink,
  Layers,
  Compass,
  Plus,
  Minus,
  Info,
  ChevronRight,
} from 'lucide-react';
import { Container } from '../shared/Container';
import { SectionHeading } from '../shared/SectionHeading';
import { ContentSchema } from '../../data/types';
import { CONFIG } from '../../config';

interface MapSectionProps {
  content: ContentSchema['map'];
  isHindi: boolean;
}

interface PilgrimageLocation {
  id: string;
  nameHi: string;
  nameEn: string;
  type: 'ghat' | 'temple';
  tagHi: string;
  tagEn: string;
  query: string;
  descHi: string;
  descEn: string;
  coords: string;
  zoom: number;
}

const PILGRIMAGE_LOCATIONS: PilgrimageLocation[] = [
  {
    id: 'mahakal',
    nameHi: 'श्री महाकालेश्वर ज्योतिर्लिंग',
    nameEn: 'Shri Mahakaleshwar Jyotirlinga',
    type: 'temple',
    tagHi: 'द्वादश ज्योतिर्लिंग • भस्म आरती',
    tagEn: 'Primary Jyotirlinga • Bhasma Aarti',
    query: 'Mahakaleshwar Jyotirlinga, Ujjain, Madhya Pradesh',
    descHi: 'भारत के 12 पवित्र ज्योतिर्लिंगों में एकमात्र दक्षिणमुखी ज्योतिर्लिंग, जहाँ नित्य प्रातः अलौकिक भस्म आरती संपन्न होती है।',
    descEn: 'The only south-facing (Dakshinmukhi) of the 12 sacred Jyotirlingas, world-renowned for its dawn Bhasma Aarti.',
    coords: '23.1827° N, 75.7682° E',
    zoom: 16,
  },
  {
    id: 'ramghat',
    nameHi: 'राम घाट (मुख्य स्नान घाट)',
    nameEn: 'Ram Ghat (Main Bathing Ghat)',
    type: 'ghat',
    tagHi: 'शाही स्नान का मुख्य केंद्र',
    tagEn: 'Central Shahi Snan Venue',
    query: 'Ram Ghat, Shipra River, Ujjain, Madhya Pradesh',
    descHi: 'पुण्यसलिला क्षिप्रा का सर्वाधिक प्राचीन व पावन घाट जहाँ सिंहस्थ महापर्व पर प्रमुख शाही स्नान व संध्या महाआरती होती है।',
    descEn: 'The most sacred and ancient ghat on the holy Shipra river, prime venue for Kumbh Shahi Snan and evening Maha Aarti.',
    coords: '23.1856° N, 75.7628° E',
    zoom: 16,
  },
  {
    id: 'dutt-akhara',
    nameHi: 'दत्त अखाड़ा घाट',
    nameEn: 'Dutt Akhara Ghat',
    type: 'ghat',
    tagHi: 'अखाड़ा संतों का पावन स्नान स्थल',
    tagEn: 'Historic Akhara Bathing Ghat',
    query: 'Datt Akhara Ghat, Ujjain, Madhya Pradesh',
    descHi: 'राम घाट के सामने स्थित ऐतिहासिक घाट, जहाँ विभिन्न अखाड़ों के साधु-संत व नागा संन्यासी अमृत स्नान करते हैं।',
    descEn: 'Facing Ram Ghat, this historic bank is revered for the royal procession and sacred bathing of Akhara Sadhus and saints.',
    coords: '23.1865° N, 75.7610° E',
    zoom: 16,
  },
  {
    id: 'mahakal-lok',
    nameHi: 'श्री महाकाल लोक कॉरिडोर',
    nameEn: 'Shri Mahakal Lok Corridor',
    type: 'temple',
    tagHi: 'भव्य शिवगाथा गलियारा',
    tagEn: 'Grand Shiva Purana Corridor',
    query: 'Mahakal Lok Corridor, Ujjain, Madhya Pradesh',
    descHi: '900 मीटर लंबा भव्य गलियारा, जिसमें 108 अलौकिक शिव स्तंभ और शिव पुराण पर आधारित 200 से अधिक भव्य प्रतिमाएं हैं।',
    descEn: 'Over 900 meters long corridor showcasing 108 ornate pillars and over 200 sculptures depicting the sacred Shiva Purana.',
    coords: '23.1815° N, 75.7695° E',
    zoom: 16,
  },
  {
    id: 'harsiddhi',
    nameHi: 'हरसिद्धि माता शक्तिपीठ',
    nameEn: 'Harsiddhi Mata Shaktipeetha',
    type: 'temple',
    tagHi: '51 शक्तिपीठों में प्रमुख • दीपस्तंभ',
    tagEn: 'Revered Shaktipeetha • Twin Deepstambhas',
    query: 'Harsiddhi Mata Mandir, Ujjain, Madhya Pradesh',
    descHi: 'माँ सती की कोहनी का पावन स्थल और सम्राट विक्रमादित्य की आराध्य देवी। यहाँ के भव्य दीपस्तंभ शाम को जगमगाते हैं।',
    descEn: 'Where the elbow of Mata Sati fell, revered as the tutelary deity of King Vikramaditya with illuminated Deepstambhas.',
    coords: '23.1802° N, 75.7645° E',
    zoom: 16,
  },
  {
    id: 'kal-bhairav',
    nameHi: 'काल भैरव मंदिर',
    nameEn: 'Kal Bhairav Temple',
    type: 'temple',
    tagHi: 'अवन्तिका के रक्षक कोतवाल',
    tagEn: 'Guardian Deity of Ancient Ujjain',
    query: 'Kal Bhairav Temple, Ujjain, Madhya Pradesh',
    descHi: 'उज्जैन नगरी के सेनापति व रक्षक देव, जिनकी अनुमति के बिना अवन्तिका की यात्रा पूर्ण नहीं मानी जाती।',
    descEn: 'The fierce guardian deity of Ujjain, traditionally visited by pilgrims to seek divine permission for their pilgrimage.',
    coords: '23.2167° N, 75.7708° E',
    zoom: 15,
  },
  {
    id: 'mangalnath',
    nameHi: 'मंगलनाथ मंदिर',
    nameEn: 'Mangalnath Temple',
    type: 'temple',
    tagHi: 'मंगल ग्रह की उत्पत्ति स्थली',
    tagEn: 'Cosmic Birthplace of Mars',
    query: 'Mangalnath Temple, Ujjain, Madhya Pradesh',
    descHi: 'मत्स्य पुराण के अनुसार मंगल ग्रह की जन्मभूमि एवं पृथ्वी का नाभि केंद्र। भात पूजा के लिए विश्वविख्यात।',
    descEn: 'Regarded in the Matsya Purana as the cosmic birthplace of Mars and the ancient geographic navel of the earth.',
    coords: '23.2097° N, 75.7656° E',
    zoom: 15,
  },
  {
    id: 'sandipani',
    nameHi: 'महर्षि सांदीपनि आश्रम',
    nameEn: 'Maharishi Sandipani Ashram',
    type: 'temple',
    tagHi: 'भगवान श्री कृष्ण की शिक्षा स्थली',
    tagEn: 'Lord Krishna Seat of Learning',
    query: 'Sandipani Ashram, Ujjain, Madhya Pradesh',
    descHi: 'जहाँ द्वापर युग में भगवान श्री कृष्ण, भाई बलराम और सुदामा ने 64 कलाओं और 14 विद्याओं की शिक्षा ग्रहण की थी।',
    descEn: 'Where Lord Krishna, Balarama, and Sudama mastered the 64 arts and 14 sciences under Guru Sandipani.',
    coords: '23.2083° N, 75.7833° E',
    zoom: 15,
  },
  {
    id: 'triveni',
    nameHi: 'त्रिवेणी संगम घाट',
    nameEn: 'Triveni Sangam Ghat',
    type: 'ghat',
    tagHi: 'क्षिप्रा, गंधवती व सरस्वती संगम',
    tagEn: 'Sacred Confluence Bathing Point',
    query: 'Triveni Sangam Ghat, Ujjain, Madhya Pradesh',
    descHi: 'तीन पवित्र नदियों का पावन संगम, जहाँ स्थित प्राचीन नवग्रह मंदिर और शनि देव की पूजा का विशेष महात्म्य है।',
    descEn: 'Holy confluence of the Shipra, Gandhavati, and invisible Saraswati rivers, renowned for its Navagraha shrines.',
    coords: '23.1550° N, 75.7720° E',
    zoom: 15,
  },
];

export const MapSection: React.FC<MapSectionProps> = ({ content, isHindi }) => {
  const [selectedPlace, setSelectedPlace] = useState<PilgrimageLocation>(PILGRIMAGE_LOCATIONS[0]);
  const [filterType, setFilterType] = useState<'all' | 'ghat' | 'temple'>('all');
  const [mapType, setMapType] = useState<'m' | 'k'>('m'); // 'm' for roadmap, 'k' for satellite
  const [zoomLevel, setZoomLevel] = useState<number>(15);

  const filteredPlaces = PILGRIMAGE_LOCATIONS.filter((loc) => {
    if (filterType === 'all') return true;
    return loc.type === filterType;
  });

  const handleSelectPlace = (place: PilgrimageLocation) => {
    setSelectedPlace(place);
    setZoomLevel(place.zoom);
  };

  // Google Maps Embed URL
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    selectedPlace.query
  )}&t=${mapType}&z=${zoomLevel}&ie=UTF8&iwloc=&output=embed`;

  // Direct Google Maps Search / Navigation link for the active place
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    selectedPlace.query
  )}`;

  // Full Ujjain Simhastha Google Maps Overview Link
  const fullUjjainMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Mahakaleshwar Temple and Ram Ghat, Ujjain, Madhya Pradesh'
  )}`;

  return (
    <section id="map" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-24 sm:scroll-mt-28">
      <Container size="default">
        {/* Section Header */}
        <SectionHeading
          badge={content.badge || (isHindi ? 'लाइव तीर्थ मानचित्र' : 'Live Pilgrimage Map')}
          title={isHindi ? 'उज्जैन तीर्थ व घाट लाइव मानचित्र' : 'Ujjain Pilgrimage & Ghats Live Map'}
          subtitle={
            isHindi
              ? 'उज्जैन के प्रमुख घाटों, महाकाल मंदिर और तीर्थ स्थलों को सीधे मैप पर देखें और एक क्लिक में Google Maps पर नेविगेट करें।'
              : 'Explore the holy ghats, Mahakal Jyotirlinga, and pilgrimage shrines of Ujjain on an interactive live map with direct Google Maps navigation.'
          }
          isHindi={isHindi}
        />

        {/* Top Control Bar: View Toggle + Big Google Maps Direct Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-sm">
          {/* Map View Mode Toggles (Roadmap vs Satellite) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-bold text-slate-700 hidden sm:inline-flex items-center gap-1 mr-1">
              <Layers className="w-4 h-4 text-amber-500" />
              {isHindi ? 'मानचित्र दृश्य:' : 'View Mode:'}
            </span>
            <button
              type="button"
              onClick={() => setMapType('m')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${mapType === 'm'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
              {isHindi ? 'मानचित्र' : 'Street Map'}
            </button>
            <button
              type="button"
              onClick={() => setMapType('k')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${mapType === 'k'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
            >
              {isHindi ? 'उपग्रह दृश्य' : 'Satellite View'}
            </button>

            {/* Zoom Controls */}
            <div className="flex items-center gap-1 border-l border-slate-200 pl-2 sm:pl-3 ml-1 sm:ml-2">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(z + 1, 18))}
                aria-label="Zoom in"
                className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(z - 1, 12))}
                aria-label="Zoom out"
                className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Action Buttons: EazNav Live Navigation + Google Maps */}
          <div className="flex flex-wrap items-center gap-2.5 ml-auto">
            <a
              href={CONFIG.EAZNAV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF9933] to-[#D4A017] hover:brightness-105 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:shadow-lg cursor-pointer"
            >
              <Compass className="w-4 h-4 text-white" />
              <span>{isHindi ? 'EazNav लाइव नेविगेशन व भीड़ मैप' : 'EazNav Crowd & Navigation'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/90" />
            </a>

            <a
              href={fullUjjainMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1A73E8] hover:bg-[#1557B0] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:shadow-lg cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-white" />
              <span>{isHindi ? 'गूगल मैप्स' : 'Google Maps'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/90" />
            </a>
          </div>
        </div>

        {/* Main Grid: Live Google Map (Left/Center) + Pilgrimage Destination Navigator (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Live Embedded Google Map with Active Location Banner */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Map Frame Card */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden group">
              {/* Active Place Header Banner */}
              <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-slate-200/90 shadow-md">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-3 h-3 rounded-full shrink-0 ${selectedPlace.type === 'ghat' ? 'bg-sky-500' : 'bg-amber-500'
                      }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      <span>{isHindi ? selectedPlace.nameHi : selectedPlace.nameEn}</span>
                      {isHindi && (
                        <span className="ml-1.5 text-xs font-semibold text-slate-500 notranslate" translate="no">
                          ({selectedPlace.nameEn})
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      <span>{isHindi ? selectedPlace.tagHi : selectedPlace.tagEn}</span>
                      {isHindi && (
                        <span className="ml-1.5 text-[10px] text-slate-400 notranslate" translate="no">
                          • {selectedPlace.tagEn}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Direct Navigate Button on Map */}
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 shrink-0 bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                  title={isHindi ? 'दिशा-निर्देश देखें' : 'Navigate in Google Maps'}
                >
                  <Navigation className="w-3.5 h-3.5 fill-current" />
                  <span className="hidden sm:inline">
                    {isHindi ? 'दिशा-निर्देश' : 'Directions'}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Live Google Map Iframe */}
              <iframe
                key={`${selectedPlace.id}-${mapType}-${zoomLevel}`}
                title={`Map of ${selectedPlace.nameEn}`}
                src={embedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Bottom Bar: Direct Click-to-Go Prompt */}
              <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2 bg-slate-950/85 backdrop-blur-md text-white px-3.5 py-2 rounded-xl text-xs border border-white/10">
                <span className="flex items-center gap-1.5 text-white/90 truncate">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">
                    {isHindi
                      ? `नक्शे पर किसी भी जगह क्लिक कर या नीचे दिए बटन से गूगल मैप्स में खोलें`
                      : `Click on the map or use the button to open directly in Google Maps`}
                  </span>
                </span>
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 font-bold shrink-0 flex items-center gap-1 hover:underline"
                >
                  <span>{isHindi ? 'खोलें ↗' : 'Open ↗'}</span>
                </a>
              </div>
            </div>

            {/* Active Place Details Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold ${selectedPlace.type === 'ghat'
                        ? 'bg-sky-100 text-sky-800'
                        : 'bg-amber-100 text-amber-800'
                      }`}
                  >
                    {selectedPlace.type === 'ghat'
                      ? isHindi
                        ? 'पावन घाट'
                        : 'Holy Ghat'
                      : isHindi
                        ? 'प्रमुख देवालय'
                        : 'Sacred Temple'}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    {selectedPlace.coords}
                  </span>
                </div>
                <h4
                  className={`text-base sm:text-lg font-bold text-slate-900 ${
                    isHindi ? 'font-hindi-heading' : 'font-en-heading'
                  }`}
                >
                  <span>{isHindi ? selectedPlace.nameHi : selectedPlace.nameEn}</span>
                  {isHindi && (
                    <span className="ml-2 text-sm font-medium text-slate-500 notranslate" translate="no">
                      ({selectedPlace.nameEn})
                    </span>
                  )}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {isHindi ? selectedPlace.descHi : selectedPlace.descEn}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#1A73E8] hover:bg-[#1557B0] text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 fill-current" />
                  <span>{isHindi ? 'यहाँ का रास्ता देखें' : 'Get Directions'}</span>
                  <ExternalLink className="w-3 h-3 text-white/80" />
                </a>

                <a
                  href="#sacred-places"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>{isHindi ? 'विवरण' : 'Details'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Pilgrimage Destination Selector (Categories + List) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {/* Destination Filters (All / Ghats / Temples) */}
            <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm flex items-center justify-between gap-1">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${filterType === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                  }`}
              >
                {isHindi ? 'सभी स्थल' : 'All Places'}
              </button>
              <button
                type="button"
                onClick={() => setFilterType('ghat')}
                className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${filterType === 'ghat'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                  }`}
              >
                {isHindi ? 'पावन घाट' : 'Ghats'}
              </button>
              <button
                type="button"
                onClick={() => setFilterType('temple')}
                className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${filterType === 'temple'
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                  }`}
              >
                {isHindi ? 'देवालय' : 'Temples'}
              </button>
            </div>

            {/* Scrollable Location List */}
            <div className="bg-white rounded-2xl p-2 sm:p-3 border border-slate-200 shadow-sm flex flex-col gap-1.5 max-h-[520px] overflow-y-auto">
              {filteredPlaces.map((place) => {
                const isSelected = place.id === selectedPlace.id;
                const isGhat = place.type === 'ghat';

                return (
                  <div
                    key={place.id}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left flex items-start justify-between gap-3 ${isSelected
                        ? 'bg-amber-50/70 border-amber-400 ring-2 ring-amber-400/40'
                        : 'bg-white hover:bg-slate-50 border-slate-100 hover:border-slate-200'
                      }`}
                    onClick={() => handleSelectPlace(place)}
                  >
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <div
                        className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center mt-0.5 ${
                          isGhat ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        <MapPin className="w-4 h-4 fill-current" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs sm:text-sm font-bold leading-tight ${
                            isSelected ? 'text-amber-950 font-black' : 'text-slate-900'
                          }`}
                        >
                          {isHindi ? place.nameHi : place.nameEn}
                        </p>
                        {isHindi && (
                          <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5 notranslate" translate="no">
                            {place.nameEn}
                          </p>
                        )}
                        <p className="text-[10px] text-amber-700/80 truncate mt-0.5">
                          {isHindi ? place.tagHi : place.tagEn}
                        </p>
                      </div>
                    </div>

                    {/* Quick Google Maps External Link */}
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                        place.query
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-lg text-slate-700 hover:text-[#1A73E8] hover:bg-blue-50 transition-colors shrink-0"
                      title={isHindi ? 'गूगल मैप्स पर खोलें' : 'Open in Google Maps'}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Helpline and Disclaimer notice */}
            <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {isHindi
                  ? 'सिंहस्थ 2028 के दौरान विशेष ट्रैफिक डायवर्जन व पार्किंग व्यवस्था लागू रहेगी। लाइव दिशा-निर्देश के लिए गूगल मैप्स या EazNav का उपयोग करें।'
                  : 'Special traffic diversions and parking zones will be in effect during Simhastha 2028. Use Google Maps or EazNav for live directions.'}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
