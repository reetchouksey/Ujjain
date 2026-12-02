export interface NavItem {
  name: string;
  desc: string;
  href: string;
}

export interface NavMenu {
  title: string;
  items: NavItem[];
}

export interface QuickLink {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  icon: 'Calendar' | 'MapPin' | 'Compass' | 'Home' | 'Landmark' | 'PhoneCall';
}

export interface KeyInfoCard {
  label: string;
  value: string;
  note: string;
  icon: 'Calendar' | 'MapPin' | 'Droplet' | 'Clock';
}

export interface SacredPlaceItem {
  id: string;
  imageId: string;
  name: string;
  category: 'temple' | 'ghat' | 'heritage';
  categoryLabel: string;
  desc: string;
  tag: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  imageId?: string;
  videoId?: string;
  title: string;
  subtitle: string;
  desc: string;
  ritualType: string;
}

export interface MapPin {
  id: string;
  name: string;
  type: 'ghat' | 'temple';
  x: number; // percentage
  y: number; // percentage
  desc: string;
}

export interface TravelGuideSubItem {
  icon: string;
  title: string;
  detail: string;
  tag: string;
}

export interface TravelGuideTab {
  id: string;
  label: string;
  description: string;
  items: TravelGuideSubItem[];
}

export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  title: string;
  caption: string;
  category: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  source: string;
  summary: string;
  placeholderTag: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContentSchema {
  topInfoBar: {
    helplineLabel: string;
    helplineValue: string;
    textResizeLabel: string;
    switchLangLabel: string;
    reportedBadge: string;
  };
  navbar: {
    brandTitle: string;
    brandSubtitle: string;
    simhasthaMenu: NavMenu;
    historyMenu: NavMenu;
    travelMenu: NavMenu;
    templesMenu: NavMenu;
    newsMenu: NavMenu;
    planVisitButton: string;
    menuButtonAria: string;
    closeMenuAria: string;
  };
  hero: {
    sacredBadge: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    quickLinksHeading: string;
    quickLinks: QuickLink[];
    slides: Array<{
      id: string;
      videoId: string;
      filename: string;
      posterFilename: string;
      captionHeadline: string;
      captionSubline: string;
    }>;
  };
  keyFacts: {
    heading: string;
    cards: KeyInfoCard[];
  };
  about: {
    badge: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    highlights: Array<{
      title: string;
      desc: string;
    }>;
    jupiterExplainer: {
      title: string;
      body: string;
      astronomicalSignificance: string;
    };
    imageCaption: string;
  };
  shahiSnanSection: {
    badge: string;
    title: string;
    subtitle: string;
    reportedNotice: string;
    timelineTitle: string;
    timelineStart: string;
    timelineEnd: string;
    parvaSnanTitle: string;
    parvaSnanCountText: string;
    viewScheduleLinkText: string;
  };
  sacredPlaces: {
    badge: string;
    title: string;
    subtitle: string;
    detailsButtonText: string;
    filters: Array<{ id: string; label: string }>;
    items: SacredPlaceItem[];
  };
  rituals: {
    badge: string;
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  map: {
    badge: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    legendGhat: string;
    legendTemple: string;
    riverName: string;
    pins: MapPin[];
  };
  travelGuide: {
    badge: string;
    title: string;
    subtitle: string;
    airportNote: string;
    tabs: TravelGuideTab[];
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
    clickPrompt: string;
    items: GalleryMediaItem[];
  };
  guidelines: {
    badge: string;
    title: string;
    subtitle: string;
    dosTitle: string;
    dontsTitle: string;
    dos: string[];
    donts: string[];
  };
  emergency: {
    badge: string;
    title: string;
    subtitle: string;
    emergencyLine: string;
    helplineCardTitle: string;
    helplineNumber: string;
    helplineAction: string;
    cards: Array<{
      icon: string;
      title: string;
      desc: string;
      placeholderTag: string;
    }>;
  };
  news: {
    badge: string;
    title: string;
    subtitle: string;
    officialTag: string;
    items: NewsItem[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  finalCta: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  footer: {
    brandTitle: string;
    brandSubtitle: string;
    aboutText: string;
    simhasthaTitle: string;
    simhasthaLinks: Array<{ label: string; href: string }>;
    travelTitle: string;
    travelLinks: Array<{ label: string; href: string }>;
    templesTitle: string;
    templesLinks: Array<{ label: string; href: string }>;
    helpTitle: string;
    helpLinks: Array<{ label: string; href: string }>;
    aboutTitle: string;
    aboutLinks: Array<{ label: string; href: string }>;
    helplineLabel: string;
    emailLabel: string;
    disclaimer: string;
    credit: string;
    rights: string;
  };
}
