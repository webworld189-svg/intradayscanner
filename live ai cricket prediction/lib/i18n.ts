// Internationalization support
export type Language = 'en' | 'hi' | 'ur' | 'bn' | 'ta' | 'te'

export const translations: { [key in Language]: { [key: string]: string } } = {
  en: {
    'nav.home': 'Home',
    'nav.matches': 'Matches',
    'nav.predictions': 'Predictions',
    'nav.news': 'News',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'home.hero.title': 'Real-Time AI Cricket Predictions',
    'home.hero.subtitle': 'Live Data + Machine Learning + Ball-by-Ball Insights',
    'matches.title': 'Global Matches Hub',
    'matches.filter.all': 'All',
    'matches.filter.live': 'Live',
    'matches.filter.upcoming': 'Upcoming',
    'matches.filter.completed': 'Completed',
    'match.viewDetails': 'View Details',
    'match.watchLive': 'Watch Live',
    'news.title': 'Cricket News & Articles',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.readMore': 'Read More',
  },
  hi: {
    'nav.home': 'होम',
    'nav.matches': 'मैच',
    'nav.predictions': 'भविष्यवाणियां',
    'nav.news': 'समाचार',
    'nav.about': 'के बारे में',
    'nav.contact': 'संपर्क',
    'home.hero.title': 'रियल-टाइम AI क्रिकेट भविष्यवाणियां',
    'home.hero.subtitle': 'लाइव डेटा + मशीन लर्निंग + बॉल-बाय-बॉल अंतर्दृष्टि',
    'matches.title': 'वैश्विक मैच हब',
    'matches.filter.all': 'सभी',
    'matches.filter.live': 'लाइव',
    'matches.filter.upcoming': 'आगामी',
    'matches.filter.completed': 'पूर्ण',
    'match.viewDetails': 'विवरण देखें',
    'match.watchLive': 'लाइव देखें',
    'news.title': 'क्रिकेट समाचार और लेख',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.readMore': 'और पढ़ें',
  },
  ur: {
    'nav.home': 'ہوم',
    'nav.matches': 'میچز',
    'nav.predictions': 'پیش گوئیاں',
    'nav.news': 'خبریں',
    'nav.about': 'کے بارے میں',
    'nav.contact': 'رابطہ',
    'home.hero.title': 'ریل ٹائم AI کرکٹ پیش گوئیاں',
    'home.hero.subtitle': 'لائیو ڈیٹا + مشین لرننگ + بال بائی بال بصیرت',
    'matches.title': 'عالمی میچ ہب',
    'matches.filter.all': 'سب',
    'matches.filter.live': 'لائیو',
    'matches.filter.upcoming': 'آنے والے',
    'matches.filter.completed': 'مکمل',
    'match.viewDetails': 'تفصیلات دیکھیں',
    'match.watchLive': 'لائیو دیکھیں',
    'news.title': 'کرکٹ خبریں اور مضامین',
    'common.loading': 'لوڈ ہو رہا ہے...',
    'common.error': 'خرابی',
    'common.readMore': 'مزید پڑھیں',
  },
  bn: {
    'nav.home': 'হোম',
    'nav.matches': 'ম্যাচ',
    'nav.predictions': 'ভবিষ্যদ্বাণী',
    'nav.news': 'খবর',
    'nav.about': 'সম্পর্কে',
    'nav.contact': 'যোগাযোগ',
    'home.hero.title': 'রিয়েল-টাইম AI ক্রিকেট ভবিষ্যদ্বাণী',
    'home.hero.subtitle': 'লাইভ ডেটা + মেশিন লার্নিং + বল-বাই-বল অন্তর্দৃষ্টি',
    'matches.title': 'গ্লোবাল ম্যাচ হাব',
    'matches.filter.all': 'সব',
    'matches.filter.live': 'লাইভ',
    'matches.filter.upcoming': 'আসন্ন',
    'matches.filter.completed': 'সম্পন্ন',
    'match.viewDetails': 'বিবরণ দেখুন',
    'match.watchLive': 'লাইভ দেখুন',
    'news.title': 'ক্রিকেট খবর এবং নিবন্ধ',
    'common.loading': 'লোড হচ্ছে...',
    'common.error': 'ত্রুটি',
    'common.readMore': 'আরও পড়ুন',
  },
  ta: {
    'nav.home': 'வீடு',
    'nav.matches': 'போட்டிகள்',
    'nav.predictions': 'கணிப்புகள்',
    'nav.news': 'செய்திகள்',
    'nav.about': 'பற்றி',
    'nav.contact': 'தொடர்பு',
    'home.hero.title': 'ரியல்-டைம் AI கிரிக்கெட் கணிப்புகள்',
    'home.hero.subtitle': 'நேரடி தரவு + இயந்திர கற்றல் + பந்து-பந்து நுண்ணறிவு',
    'matches.title': 'உலகளாவிய போட்டி மையம்',
    'matches.filter.all': 'அனைத்தும்',
    'matches.filter.live': 'நேரடி',
    'matches.filter.upcoming': 'வரவிருக்கும்',
    'matches.filter.completed': 'முடிந்தது',
    'match.viewDetails': 'விவரங்களைக் காண்க',
    'match.watchLive': 'நேரடியாக பார்க்க',
    'news.title': 'கிரிக்கெட் செய்திகள் மற்றும் கட்டுரைகள்',
    'common.loading': 'ஏற்றுகிறது...',
    'common.error': 'பிழை',
    'common.readMore': 'மேலும் படிக்க',
  },
  te: {
    'nav.home': 'హోమ్',
    'nav.matches': 'మ్యాచ్‌లు',
    'nav.predictions': 'అంచనాలు',
    'nav.news': 'వార్తలు',
    'nav.about': 'గురించి',
    'nav.contact': 'సంప్రదించండి',
    'home.hero.title': 'రియల్-టైమ్ AI క్రికెట్ అంచనాలు',
    'home.hero.subtitle': 'లైవ్ డేటా + మెషిన్ లెర్నింగ్ + బాల్-బై-బాల్ అంతర్దృష్టులు',
    'matches.title': 'గ్లోబల్ మ్యాచ్ హబ్',
    'matches.filter.all': 'అన్నీ',
    'matches.filter.live': 'లైవ్',
    'matches.filter.upcoming': 'రాబోయే',
    'matches.filter.completed': 'పూర్తయింది',
    'match.viewDetails': 'వివరాలను వీక్షించండి',
    'match.watchLive': 'లైవ్ చూడండి',
    'news.title': 'క్రికెట్ వార్తలు మరియు వ్యాసాలు',
    'common.loading': 'లోడ్ అవుతోంది...',
    'common.error': 'దోషం',
    'common.readMore': 'మరింత చదవండి',
  },
}

export function getTranslation(key: string, lang: Language = 'en'): string {
  return translations[lang]?.[key] || translations.en[key] || key
}

export function setLanguage(lang: Language) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('language', lang)
  }
}

export function getLanguage(): Language {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('language') as Language
    return stored && translations[stored] ? stored : 'en'
  }
  return 'en'
}

