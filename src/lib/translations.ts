export type Language = 'en' | 'hi' | 'ta' | 'ml' | 'te';

export interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    ta: string;
    ml: string;
    te: string;
  };
}

export const translations: Translations = {
  // App Name
  appName: {
    en: 'DriveLegal AI',
    hi: 'ड्राइवलीगल एआई',
    ta: 'ட்ரைவ்லீகல் AI',
    ml: 'ഡ്രൈവ്ലീഗൽ AI',
    te: 'డ్రైవ్లీగల్ AI',
  },
  appTagline: {
    en: 'Your AI-Powered Road Safety Assistant',
    hi: 'आपका एआई-संचालित सड़क सुरक्षा सहायक',
    ta: 'உங்கள் AI சாலை பாதுகாப்பு உதவியாளர்',
    ml: 'നിങ്ങളുടെ AI റോഡ് സുരക്ഷാ സഹായി',
    te: 'మీ AI రోడ్ భద్రతా సహాయకుడు',
  },

  // Navigation
  home: {
    en: 'Home',
    hi: 'होम',
    ta: 'முகப்பு',
    ml: 'ഹോം',
    te: 'హోమ్',
  },
  login: {
    en: 'Login',
    hi: 'लॉग इन',
    ta: 'உள்நுழைய',
    ml: 'പ്രവേശിക്കുക',
    te: 'లాగిన్',
  },
  register: {
    en: 'Register',
    hi: 'रजिस्टर',
    ta: 'பதிவு செய்ய',
    ml: 'രജിസ്റ്റർ',
    te: 'నమోదు',
  },
  dashboard: {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    ta: 'டாஷ்போர்டு',
    ml: 'ഡാഷ്ബോർഡ്',
    te: 'డాష్‌బోర్డ్',
  },
  profile: {
    en: 'Profile',
    hi: 'प्रोफ़ाइल',
    ta: 'சுயவிவரம்',
    ml: 'പ്രൊഫൈൽ',
    te: 'ప్రొఫైల్',
  },
  logout: {
    en: 'Logout',
    hi: 'लॉग आउट',
    ta: 'வெளியேறு',
    ml: 'ലോഗ്ഔട്ട്',
    te: 'లాగ్అవుట్',
  },

  // Authentication
  email: {
    en: 'Email',
    hi: 'ईमेल',
    ta: 'மின்னஞ்சல்',
    ml: 'ഇമെയിൽ',
    te: 'ఇమెయిల్',
  },
  password: {
    en: 'Password',
    hi: 'पासवर्ड',
    ta: 'கடவுச்சொல்',
    ml: 'പാസ്‌വേഡ്',
    te: 'పాస్‌వర్డ్',
  },
  name: {
    en: 'Name',
    hi: 'नाम',
    ta: 'பெயர்',
    ml: 'പേര്',
    te: 'పేరు',
  },
  phone: {
    en: 'Phone',
    hi: 'फोन',
    ta: 'தொலைபேசி',
    ml: 'ഫോൺ',
    te: 'ఫోన్',
  },
  forgotPassword: {
    en: 'Forgot Password?',
    hi: 'पासवर्ड भूल गए?',
    ta: 'கடவுச்சொல்லை மறந்துவிட்டீர்களா?',
    ml: 'പാസ്‌വേഡ് മറന്നോ?',
    te: 'పాస్‌వర్డ్ మర్చిపోయారా?',
  },
  loginWithGoogle: {
    en: 'Login with Google',
    hi: 'Google से लॉग इन करें',
    ta: 'Google மூலம் உள்நுழைய',
    ml: 'Google വഴി പ്രവേശിക്കുക',
    te: 'Google తో లాగిన్',
  },
  loginWithOTP: {
    en: 'Login with OTP',
    hi: 'OTP से लॉग इन करें',
    ta: 'OTP மூலம் உள்நுழைய',
    ml: 'OTP വഴി പ്രവേശിക്കുക',
    te: 'OTP తో లాగిన్',
  },

  // Location
  allowLocation: {
    en: 'Allow Location Access',
    hi: 'स्थान अनुमति दें',
    ta: 'இருப்பிட அனுமதி வழங்கவும்',
    ml: 'ലൊക്കേഷൻ അനുമതി നൽകുക',
    te: 'లొకేషన్ అనుమతి ఇవ్వండి',
  },
  locationMessage: {
    en: 'We need your location to show relevant traffic rules for your area',
    hi: 'हमें आपके क्षेत्र के लिए प्रासंगिक यातायात नियम दिखाने के लिए आपके स्थान की आवश्यकता है',
    ta: 'உங்கள் பகுதிக்கான போக்குவரத்து விதிகளைக் காண்பிக்க உங்கள் இருப்பிடம் தேவை',
    ml: 'നിങ്ങളുടെ പ്രദേശത്തിന് പ്രസക്തമായ ട്രാഫിക് നിയമങ്ങൾ കാണിക്കാൻ നിങ്ങളുടെ ലൊക്കേഷൻ ആവശ്യമാണ്',
    te: 'మీ ప్రాంతానికి సంబంధించిన ట్రాఫిక్ నియమాలను చూపించడానికి మాకు మీ లొకేషన్ కావాలి',
  },
  detectLocation: {
    en: 'Detect My Location',
    hi: 'मेरा स्थान पता करें',
    ta: 'என் இருப்பிடத்தைக் கண்டறியவும்',
    ml: 'എന്റെ ലൊക്കേഷൻ കണ്ടെത്തുക',
    te: 'నా లొకేషన్‌ను గుర్తించండి',
  },
  enterManually: {
    en: 'Enter Manually',
    hi: 'मैन्युअल रूप से दर्ज करें',
    ta: 'கைமுறையாக உள்ளிடவும்',
    ml: 'സ്വയം നൽകുക',
    te: 'మాన్యువల్‌గా నమోదు చేయండి',
  },
  state: {
    en: 'State',
    hi: 'राज्य',
    ta: 'மாநிலம்',
    ml: 'സംസ്ഥാനം',
    te: 'రాష్ట్రం',
  },
  district: {
    en: 'District',
    hi: 'जिला',
    ta: 'மாவட்டம்',
    ml: 'ജില്ല',
    te: 'జిల్లా',
  },
  city: {
    en: 'City',
    hi: 'शहर',
    ta: 'நகரம்',
    ml: 'നഗരം',
    te: 'నగరం',
  },

  // Traffic Rules
  trafficRules: {
    en: 'Traffic Rules',
    hi: 'यातायात नियम',
    ta: 'போக்குவரத்து விதிகள்',
    ml: 'ട്രാഫിക് നിയമങ്ങൾ',
    te: 'ట్రాఫిక్ నియమాలు',
  },
  fineCalculator: {
    en: 'Fine Calculator',
    hi: 'जुर्माना कैलकुलेटर',
    ta: 'அபராத கணக்கீட்டாளர்',
    ml: 'പിഴ കാൽക്കുലേറ്റർ',
    te: 'జరిమానా కాల్క్యులేటర్',
  },
  helmetRules: {
    en: 'Helmet Rules',
    hi: 'हेलमेट नियम',
    ta: 'ஹெல்மெட் விதிகள்',
    ml: 'ഹെൽമെറ്റ് നിയമങ്ങൾ',
    te: 'హెల్మెట్ నియమాలు',
  },
  seatbeltRules: {
    en: 'Seatbelt Rules',
    hi: 'सीटबेल्ट नियम',
    ta: 'சீட்பெல்ட் விதிகள்',
    ml: 'സീറ്റ്ബെൽട്ട് നിയമങ്ങൾ',
    te: 'సీట్‌బెల్ట్ నియమాలు',
  },
  speedLimits: {
    en: 'Speed Limits',
    hi: 'गति सीमा',
    ta: 'வேக வரம்புகள்',
    ml: 'വേഗപരിധി',
    te: 'వేగ పరిమితులు',
  },
  drivingLicense: {
    en: 'Driving License',
    hi: 'ड्राइविंग लाइसेंस',
    ta: 'ஓட்டுநர் உரிமம்',
    ml: 'ഡ്രൈവിംഗ് ലൈസൻസ്',
    te: 'డ్రైవింగ్ లైసెన్స్',
  },

  // Chat
  aiAssistant: {
    en: 'AI Assistant',
    hi: 'एआई सहायक',
    ta: 'AI உதவியாளர்',
    ml: 'AI സഹായി',
    te: 'AI సహాయకుడు',
  },
  askQuestion: {
    en: 'Ask a question...',
    hi: 'एक प्रश्न पूछें...',
    ta: 'ஒரு கேள்வி கேளுங்கள்...',
    ml: 'ഒരു ചോദ്യം ചോദിക്കുക...',
    te: 'ఒక ప్రశ్న అడగండి...',
  },
  voiceInput: {
    en: 'Voice Input',
    hi: 'वॉयस इनपुट',
    ta: 'குரல் உள்ளீடு',
    ml: 'വോയ്‌സ് ഇൻപുട്ട്',
    te: 'వాయిస్ ఇన్‌పుట్',
  },
  listening: {
    en: 'Listening...',
    hi: 'सुन रहा है...',
    ta: 'கேட்கிறது...',
    ml: 'ശ്രവിക്കുന്നു...',
    te: 'వింటోంది...',
  },

  // Common
  submit: {
    en: 'Submit',
    hi: 'सबमिट करें',
    ta: 'சமர்ப்பிக்கவும்',
    ml: 'സമർപ്പിക്കുക',
    te: 'సమర్పించండి',
  },
  cancel: {
    en: 'Cancel',
    hi: 'रद्द करें',
    ta: 'ரத்துசெய்',
    ml: 'റദ്ദാക്കുക',
    te: 'రద్దు చేయండి',
  },
  save: {
    en: 'Save',
    hi: 'सहेजें',
    ta: 'சேமி',
    ml: 'സംരക്ഷിക്കുക',
    te: 'సేవ్ చేయండి',
  },
  edit: {
    en: 'Edit',
    hi: 'संपादित करें',
    ta: 'திருத்து',
    ml: 'എഡിറ്റ് ചെയ്യുക',
    te: 'సవరించండి',
  },
  delete: {
    en: 'Delete',
    hi: 'हटाएं',
    ta: 'நீக்கு',
    ml: 'ഇല്ലാതാക്കുക',
    te: 'తొలగించండి',
  },
  search: {
    en: 'Search',
    hi: 'खोजें',
    ta: 'தேடு',
    ml: 'തിരയുക',
    te: 'వెతకండి',
  },
  loading: {
    en: 'Loading...',
    hi: 'लोड हो रहा है...',
    ta: 'ஏற்றுகிறது...',
    ml: 'ലോഡ് ചെയ്യുന്നു...',
    te: 'లోడ్ అవుతోంది...',
  },
  welcomeMessage: {
    en: 'Welcome to DriveLegal AI! How can I help you today?',
    hi: 'ड्राइवलीगल एआई में आपका स्वागत है! आज मैं आपकी कैसे मदद कर सकता हूं?',
    ta: 'ட்ரைவ்லீகல் AI க்கு வரவேற்கிறோம்! இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    ml: 'ഡ്രൈവ്ലീഗൽ AI ലേക്ക് സ്വാഗതം! ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?',
    te: 'డ్రైవ్లీగల్ AI కి స్వాగతం! ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?',
  },
};

export function t(key: string, lang: Language): string {
  return translations[key]?.[lang] || translations[key]?.en || key;
}
