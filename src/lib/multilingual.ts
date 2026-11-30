/**
 * VASTUU Multilingual & Cross-Lingual Search Translation Engine
 * Supports 7 major Indian languages with semantic dictionary,
 * cross-lingual synonyms normalization, and Roman-script transliteration expansion.
 */

export type SupportedLanguage = "en" | "hi" | "ta" | "te" | "kn" | "bn" | "mr";

export interface LanguageMeta {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  speechLocale: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: Record<SupportedLanguage, LanguageMeta> = {
  en: { code: "en", name: "English", nativeName: "English", speechLocale: "en-IN", flag: "🇮🇳" },
  hi: { code: "hi", name: "Hindi", nativeName: "हिन्दी", speechLocale: "hi-IN", flag: "🇮🇳" },
  ta: { code: "ta", name: "Tamil", nativeName: "தமிழ்", speechLocale: "ta-IN", flag: "🇮🇳" },
  te: { code: "te", name: "Telugu", nativeName: "తెలుగు", speechLocale: "te-IN", flag: "🇮🇳" },
  kn: { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", speechLocale: "kn-IN", flag: "🇮🇳" },
  bn: { code: "bn", name: "Bengali", nativeName: "বাংলা", speechLocale: "bn-IN", flag: "🇮🇳" },
  mr: { code: "mr", name: "Marathi", nativeName: "मराठी", speechLocale: "mr-IN", flag: "🇮🇳" },
};

// ─── Cross-Lingual Synonym Expansion Dictionary ──────────────────────────────
// Maps colloquial, regional, and native terms to canonical search concepts
export const CROSS_LINGUAL_TERMS: Record<string, string[]> = {
  wallet: ["batua", "बटुआ", "purse", "paise ka batua", "பணப்பை", "panappai", "వాలెట్", "సంచి", "ಪಾಕೆಟ್", "manibag", "পাথর", "ব্যাগ"],
  laptop: ["computer", "notebook", "dell", "macbook", "hp", "lenovo", "लैपटॉप", "கணினி", "మடிக்கணினி", "ಲ್ಯಾಪ್ಟಾಪ್"],
  phone: ["mobile", "cellphone", "smartphone", "iphone", "samsung", "फोन", "मोबाइल", "தொலைபேசி", "ఫోన్", "ಮೊಬೈಲ್", "মোবাইল"],
  spectacles: ["chashma", "chasma", "glasses", "sunglasses", "eyewear", "चश्मा", "கண்ணாடி", "kannadi", "కళ్ళజోడు", "ಕನ್ನಡಕ", "চশমা"],
  watch: ["ghadi", "ghari", "smartwatch", "titan", "rolex", "घड़ी", "கடிகாரம்", "kadikaram", "గడియారం", "ಗಡಿಯಾರ", "ঘড়ি"],
  bag: ["backpack", "rucksack", "pithu bag", "jhola", "thaila", "बस्ता", "झोला", "थैला", "பை", "pai", "సంచి", "ಬ್ಯಾಗ್", "থলে"],
  passport: ["id card", "documents", "aadhaar", "pan card", "pass", "कागजात", "पहचान पत्र", "ஆவணம்", "గుర్తింపు కార్డు", "ದಾಖಲೆ", "নথিপত্র"],
  keys: ["chaabi", "chabi", "keychain", "bike key", "car key", "चाबी", "चाबियां", "சாவி", "savi", "తాళంచెవి", "ಕೀಲಿ", "চাবি"],
  earphones: ["airpods", "headphones", "earbuds", "tws", "ईयरफोन", "हेडफोन", "ஹெட்போன்", "చెవిపోగులు", "ಇಯರ್‌ಫೋನ್", "ইয়ারফোন"],
  umbrella: ["chhatri", "chata", "raincoat", "छतरी", "छाता", "குடை", "kudai", "గొడుగు", "ಛತ್ರಿ", "ছাতা"],
  jewellery: ["gold", "chain", "ring", "necklace", "sona", "gahne", "सोना", "गहने", "நகை", "బంగారం", "ಚಿನ್ನ", "গয়না"],
  shoes: ["joota", "chappal", "sandals", "sneakers", "जूता", "चप्पल", "காலணி", "చెప్పులు", "ಚಪ್ಪಲಿ", "জুতো"],
};

/**
 * Expands a search query with cross-lingual synonyms so Indian-language terms
 * naturally match catalog records written in English or transliterated Hindi.
 */
export function expandCrossLingualQuery(query: string): string[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  const matchedKeywords = new Set<string>([clean]);

  for (const [canonical, variants] of Object.entries(CROSS_LINGUAL_TERMS)) {
    // Check if query contains the canonical word
    if (clean.includes(canonical)) {
      matchedKeywords.add(canonical);
      variants.slice(0, 3).forEach((v) => matchedKeywords.add(v));
    }

    // Check if query matches any variant
    for (const variant of variants) {
      if (clean.includes(variant.toLowerCase())) {
        matchedKeywords.add(canonical);
        matchedKeywords.add(variant);
      }
    }
  }

  return Array.from(matchedKeywords);
}

// ─── UI Translations for Core Platform Strings ────────────────────────────────
export const UI_TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    explore: "Explore",
    ai_matches: "AI Matches",
    how_it_works: "How It Works",
    findnet: "FINDNET",
    safety: "Safety",
    corridors: "Transit Corridors",
    contact: "Contact",
    report_lost: "Report Lost",
    report_found: "I Found Item",
    voice_search_tooltip: "Voice Search in English or Hindi",
    search_placeholder: "Search by keyword, brand (Apple, Dell), airport, train, or city...",
    listening: "Listening... speak now",
    listening_sub: "Try saying 'Black laptop bag on Rajdhani' or 'Dell XPS at Delhi Airport'",
  },
  hi: {
    explore: "खोजें",
    ai_matches: "एआई मिलान",
    how_it_works: "यह कैसे काम करता है",
    findnet: "फाइंडनेट",
    safety: "सुरक्षा",
    corridors: "यात्रा गलियारे",
    contact: "संपर्क करें",
    report_lost: "खोया सामान दर्ज करें",
    report_found: "मिला सामान दर्ज करें",
    voice_search_tooltip: "हिन्दी या अंग्रेज़ी में आवाज़ से खोजें",
    search_placeholder: "सामान, ब्रांड, स्टेशन या एयरपोर्ट का नाम खोजें...",
    listening: "सुन रहे हैं... कृपया बोलें",
    listening_sub: "बोलें: 'राजधानी एक्सप्रेस में छूटा बैग' या 'दिल्ली एयरपोर्ट पर चश्मा'",
  },
  ta: {
    explore: "தேடுக",
    ai_matches: "AI பொருத்தம்",
    how_it_works: "எப்படி செயல்படுகிறது",
    findnet: "FINDNET",
    safety: "பாதுகாப்பு",
    corridors: "பயண வழித்தடங்கள்",
    contact: "தொடர்பு",
    report_lost: "தொலைந்ததை பதிவு செய்க",
    report_found: "கண்டெடுத்ததை பதிவு செய்க",
    voice_search_tooltip: "குரல் மூலம் தேடுங்கள்",
    search_placeholder: "பொருட்கள், பிராண்ட், ரயில் நிலையம் அல்லது விமான நிலையம் தேடவும்...",
    listening: "கேட்கிறது... பேசுங்கள்",
    listening_sub: "பேசுக: 'ரயிலில் தொலைந்த பை' அல்லது 'விமான நிலையத்தில் மடிக்கணினி'",
  },
  te: {
    explore: "అన్వేషించండి",
    ai_matches: "AI మ్యాచింగ్",
    how_it_works: "ఇది ఎలా పనిచేస్తుంది",
    findnet: "ఫైండ్‌నెట్",
    safety: "రక్షణ",
    corridors: "రవాణా మార్గాలు",
    contact: "సంప్రదించండి",
    report_lost: "పోగొట్టుకున్న వస్తువు",
    report_found: "దొరికిన వస్తువు నమోదు",
    voice_search_tooltip: "వాయిస్ శోధన",
    search_placeholder: "కీవర్డ్, బ్రాండ్, రైలు లేదా విమానాశ్రయం ద్వారా శోధించండి...",
    listening: "వింటున్నాము... మాట్లాడండి",
    listening_sub: "చెప్పండి: 'రైలులో పోయిన ల్యాప్‌టాప్' లేదా 'ఎయిర్‌పోర్టులో బ్యాగ్'",
  },
  kn: {
    explore: "ಹುಡುಕಿ",
    ai_matches: "AI ಹೊಂದಾಣಿಕೆ",
    how_it_works: "ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    findnet: "FINDNET",
    safety: "ಸುರಕ್ಷತೆ",
    corridors: "ಸಾರಿಗೆ ಕಾರಿಡಾರ್‌ಗಳು",
    contact: "ಸಂಪರ್ಕ",
    report_lost: "ಕಳೆದುಹೋದ ವಸ್ತು ದಾಖಲಿಸಿ",
    report_found: "ದೊರೆತ ವಸ್ತು ದಾಖಲಿಸಿ",
    voice_search_tooltip: "ಧ್ವನಿ ಹುಡುಕಾಟ",
    search_placeholder: "ಕೀವರ್ಡ್, ಬ್ರ್ಯಾಂಡ್, ರೈಲ್ವೆ ಅಥವಾ ವಿಮಾನ ನಿಲ್ದಾಣ ಹುಡುಕಿ...",
    listening: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ... ಮಾತನಾಡಿ",
    listening_sub: "ಹೇಳಿ: 'ರೈಲಿನಲ್ಲಿ ಕಳೆದುಹೋದ ಬ್ಯಾಗ್' ಅಥವಾ 'ಲ್ಯಾಪ್‌ಟಾಪ್'",
  },
  bn: {
    explore: "অনুসন্ধান",
    ai_matches: "AI ম্যাচ",
    how_it_works: "এটি কীভাবে কাজ করে",
    findnet: "ফাইন্ডনেট",
    safety: "নিরাপত্তা",
    corridors: "ট্রানজিট করিডোর",
    contact: "যোগাযোগ",
    report_lost: "হারিয়ে যাওয়া রিপোর্ট",
    report_found: "পাওয়া জিনিস রিপোর্ট",
    voice_search_tooltip: "ভয়েস অনুসন্ধান",
    search_placeholder: "কীওয়ার্ড, ব্র্যান্ড, স্টেশন বা বিমানবন্দর খুঁজুন...",
    listening: "শুনছি... এখন কথা বলুন",
    listening_sub: "বলুন: 'ট্রেনে হারিয়ে যাওয়া ব্যাগ' বা 'ল্যাপটপ'",
  },
  mr: {
    explore: "शोधा",
    ai_matches: "AI जुळणी",
    how_it_works: "हे कसे कार्य करते",
    findnet: "फाइंडनेट",
    safety: "सुरक्षा",
    corridors: "प्रवास मार्ग",
    contact: "संपर्क",
    report_lost: "हरवलेली वस्तू नोंदवा",
    report_found: "सापडलेली वस्तू नोंदवा",
    voice_search_tooltip: "आवाजाने शोधा",
    search_placeholder: "वस्तू, ब्रँड, स्टेशन किंवा विमानतळ शोधा...",
    listening: "ऐकत आहे... बोला",
    listening_sub: "बोला: 'ट्रेनमध्ये हरवलेली बॅग' किंवा 'लॅपटॉप'",
  },
};
