/**
 * Simhastha Ujjain 2028 Configuration
 * 
 * STRICT RULES:
 * All dates, contact numbers, crowd numbers, timings, prices, and links
 * MUST remain editable in this file with confirmed: false flags until verified
 * by the official administration.
 */

export interface DateItem {
  id: string;
  titleEn: string;
  titleHi: string;
  dateEn: string;
  dateHi: string;
  dayEn: string;
  dayHi: string;
  typeEn: 'Shahi Snan' | 'Parva Snan' | 'Festival';
  typeHi: 'शाही स्नान' | 'पर्व स्नान' | 'पर्व उत्सव';
  confirmed: boolean;
  descEn: string;
  descHi: string;
  tithiEn?: string;
  tithiHi?: string;
  venueEn: string;
  venueHi: string;
}

export const CONFIG = {
  PORTAL_NAME_EN: "Simhastha Ujjain 2028",
  PORTAL_NAME_HI: "सिंहस्थ उज्जैन 2028",
  SUBTITLE_EN: "The Sacred Mahakumbh • Ujjain, Madhya Pradesh",
  SUBTITLE_HI: "महाकुंभ महापर्व • अवंतिका पुरी, मध्य प्रदेश",

  // EazNav Official Project URL
  EAZNAV_URL: "https://event-management-sage-five.vercel.app/",

  // Dates configuration with confirmed: false flag per requirements
  DATES: {
    confirmed: false,
    reportedNoticeBadgeEn: "Reported dates. Please confirm with official announcements.",
    reportedNoticeBadgeHi: "प्रतीक्षित संभावित तिथियां। कृपया आधिकारिक घोषणा से पुष्टि करें।",
    periodEn: "27 March to 27 May 2028",
    periodHi: "27 मार्च से 27 मई 2028",
    durationDaysEn: "About 62 Days",
    durationDaysHi: "लगभग 62 दिवसीय महापर्व",
    startDateEn: "27 March 2028",
    startDateHi: "27 मार्च 2028",
    endDateEn: "27 May 2028",
    endDateHi: "27 मई 2028",
    
    // 3 Reported Shahi / Amrit Snan days
    shahiSnan: [
      {
        id: "shahi-1",
        titleEn: "1st Shahi (Amrit) Snan",
        titleHi: "प्रथम शाही (अमृत) स्नान",
        dateEn: "9 April 2028",
        dateHi: "9 अप्रैल 2028",
        dayEn: "Sunday",
        dayHi: "रविवार",
        typeEn: "Shahi Snan",
        typeHi: "शाही स्नान",
        confirmed: false,
        descEn: "Grand inaugural royal bath of revered Akhara saints, mahants, and millions of devotees.",
        descHi: "परंपरागत अखाड़ों के पूज्य संतों, महामंडलेश्वरों एवं श्रद्धालुओं का प्रथम पावन अमृत स्नान।",
        tithiEn: "Chaitra Shukla Purnima",
        tithiHi: "चैत्र शुक्ल पूर्णिमा",
        venueEn: "Ram Ghat & Dutt Akhara Ghat, Shipra",
        venueHi: "राम घाट एवं दत्त अखाड़ा घाट, क्षिप्रा",
      },
      {
        id: "shahi-2",
        titleEn: "2nd Shahi (Amrit) Snan",
        titleHi: "द्वितीय शाही (अमृत) स्नान",
        dateEn: "23 April 2028",
        dateHi: "23 अप्रैल 2028",
        dayEn: "Sunday",
        dayHi: "रविवार",
        typeEn: "Shahi Snan",
        typeHi: "शाही स्नान",
        confirmed: false,
        descEn: "Core celestial bathing conjunction with magnificent Akhara Peshwai processions.",
        descHi: "सिंहस्थ महापर्व का मुख्य अमृत स्नान योग एवं अखाड़ों की भव्य पेशवाई शोभायात्रा।",
        tithiEn: "Vaishakha Krishna Amavasya",
        tithiHi: "वैशाख कृष्ण अमावस्या",
        venueEn: "Ram Ghat & Shipra Riverfront",
        venueHi: "राम घाट एवं क्षिप्रा नदी तट",
      },
      {
        id: "shahi-3",
        titleEn: "3rd Shahi (Amrit) Snan",
        titleHi: "तृतीय शाही (अमृत) स्नान",
        dateEn: "8 May 2028",
        dateHi: "8 मई 2028",
        dayEn: "Monday",
        dayHi: "सोमवार",
        typeEn: "Shahi Snan",
        typeHi: "शाही स्नान",
        confirmed: false,
        descEn: "Culminating royal bath of the Mahakumbh assembly with holy river aarti rituals.",
        descHi: "सिंहस्थ महाकुंभ का अंतिम पावन शाही अमृत स्नान एवं क्षिप्रा महाआरती अनुष्ठान।",
        tithiEn: "Vaishakha Shukla Purnima",
        tithiHi: "वैशाख शुक्ल पूर्णिमा",
        venueEn: "Ram Ghat & Dutt Akhara Ghat",
        venueHi: "राम घाट एवं दत्त अखाड़ा घाट",
      },
    ] as DateItem[],

    // 7 Parva Snan placeholder rows
    parvaSnanCount: 7,
    parvaSnanPlaceholderEn: "Dates to be announced officially",
    parvaSnanPlaceholderHi: "आधिकारिक घोषणा प्रतीक्षित",
    parvaSnanList: [
      {
        id: "parva-1",
        titleEn: "Chaitra Shukla Pratipada Snan (Nav Samvatsar)",
        titleHi: "चैत्र शुक्ल प्रतिपदा स्नान (नव संवत्सर)",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Holy dip marking Hindu New Year Nav Samvatsar and commencement of Simhastha festivities.",
        descHi: "नव संवत्सर आगमन एवं सिंहस्थ महापर्व के पावन धार्मिक अनुष्ठानों का शुभारंभ स्नान।",
        venueEn: "Shipra Ghats, Ujjain",
        venueHi: "क्षिप्रा घाट, उज्जैन",
      },
      {
        id: "parva-2",
        titleEn: "Ram Navami Parva Snan",
        titleHi: "श्री राम नवमी पर्व स्नान",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Auspicious bath on the sacred birthday of Bhagwan Shri Ram at Ram Ghat.",
        descHi: "मर्यादा पुरुषोत्तम भगवान श्री राम के जन्मोत्सव पर पावन राम घाट स्नान।",
        venueEn: "Ram Ghat, Shipra",
        venueHi: "राम घाट, क्षिप्रा",
      },
      {
        id: "parva-3",
        titleEn: "Chaitra Purnima Parva Snan",
        titleHi: "चैत्र पूर्णिमा पर्व स्नान",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Full moon holy bath commemorating Hanuman Janmotsav.",
        descHi: "श्री हनुमान जन्मोत्सव के पावन उपलक्ष्य पर पुण्य क्षिप्रा स्नान।",
        venueEn: "Shipra Ghats",
        venueHi: "क्षिप्रा घाट",
      },
      {
        id: "parva-4",
        titleEn: "Vaishakha Krishna Ekadashi Snan",
        titleHi: "वैशाख कृष्ण एकादशी स्नान (वरूथिनी एकादशी)",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Holy merit-bestowing bath on Varuthini Ekadashi.",
        descHi: "वरूथिनी एकादशी के पुण्य फलदायी अवसर पर तीर्थ स्नान।",
        venueEn: "Ram Ghat & Mangalnath Ghat",
        venueHi: "राम घाट एवं मंगलनाथ घाट",
      },
      {
        id: "parva-5",
        titleEn: "Akshaya Tritiya Parva Snan",
        titleHi: "अक्षय तृतीया पर्व स्नान",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Immense spiritual fruit on the eternal golden day of Akshaya Tritiya.",
        descHi: "अक्षय पुण्य प्रदान करने वाली पावन अक्षय तृतीया तिथि पर अमृत स्नान।",
        venueEn: "Shipra Riverfront",
        venueHi: "क्षिप्रा नदी तट",
      },
      {
        id: "parva-6",
        titleEn: "Mohini Ekadashi Parva Snan",
        titleHi: "मोहिनी एकादशी पर्व स्नान",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Sacred observance bath commemorating the churning of the ocean (Samudra Manthan).",
        descHi: "समुद्र मंथन एवं अमृत वितरण से जुड़ी मोहिनी एकादशी का पावन स्नान।",
        venueEn: "Ram Ghat & Triveni Sangam",
        venueHi: "राम घाट एवं त्रिवेणी संगम",
      },
      {
        id: "parva-7",
        titleEn: "Nrusimha Jayanti & Purnahuti Snan",
        titleHi: "नृसिंह जयंती एवं पूर्णाहुति स्नान",
        dateEn: "To be announced",
        dateHi: "शीघ्र घोषित",
        dayEn: "Auspicious Tithi",
        dayHi: "शुभ तिथि",
        typeEn: "Parva Snan",
        typeHi: "पर्व स्नान",
        confirmed: false,
        descEn: "Grand concluding festival bath and Maha Aarti on the culmination of the Kumbh.",
        descHi: "सिंहस्थ महापर्व का पावन पूर्णाहुति स्नान एवं विदाई महाआरती अनुष्ठान।",
        venueEn: "All Sacred Ghats, Ujjain",
        venueHi: "समस्त पावन घाट, उज्जैन",
      },
    ] as DateItem[],
  },

  // Contact, portal & administrative placeholders
  PORTAL_URL: "https://simhastha.mp.gov.in",
  HELPLINE: "1800-233-1008",
  HELPLINE_PRIMARY: "1800-233-1008",
  HELPLINE_EN: "1800-233-1008 (Toll Free)",
  HELPLINE_HI: "1800-233-1008 (टोल फ्री)",
  EMAIL: "contact@simhastha.mp.gov.in",
  LOCATION_NAME_EN: "Ujjain, Madhya Pradesh",
  LOCATION_NAME_HI: "उज्जैन, मध्य प्रदेश (अवंतिका पुरी)",
  SACRED_RIVER_EN: "Shipra (Kshipra) River",
  SACRED_RIVER_HI: "पुण्यसलिला क्षिप्रा नदी",
  NEAREST_AIRPORT_EN: "Devi Ahilya Bai Holkar Airport, Indore (~55 km)",
  NEAREST_AIRPORT_HI: "देवी अहिल्याबाई होल्कर अंतरराष्ट्रीय विमानक्षेत्र, इंदौर (लगभग 55 किमी)",
  CROWD_ESTIMATE: "10+ करोड़ (अनुमानित)",
  CROWD_ESTIMATE_EN: "100+ Million (Estimated)",
  CROWD_ESTIMATE_HI: "10+ करोड़ (अनुमानित)",
  
  DISCLAIMER_NOTE_EN: "This is an informational portal. Please follow official announcements.",
  DISCLAIMER_NOTE_HI: "यह एक सूचनात्मक तीर्थ पोर्टल है। कृपया आधिकारिक सरकारी घोषणाओं का पालन करें।",
  EMERGENCY_LINE_EN: "In an emergency, contact local authorities immediately.",
  EMERGENCY_LINE_HI: "आपातकाल में तुरंत स्थानीय प्रशासनिक व पुलिस अधिकारियों से संपर्क करें।",
  ADMINISTRATION_CREDIT_EN: "Built by Netlink",
  ADMINISTRATION_CREDIT_HI: "नेटलिंक द्वारा निर्मित",
} as const;
