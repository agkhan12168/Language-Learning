export interface SupportedNativeLanguage {
  code: string;
  name: string;
  englishName: string;
  flag: string;
  locales: string[];
  direction?: "rtl" | "ltr";
}

export const SUPPORTED_NATIVE_LANGUAGES: SupportedNativeLanguage[] = [
  {
    code: "Urdu",
    name: "اردو (Urdu)",
    englishName: "Urdu",
    flag: "🇵🇰",
    locales: ["ur", "ur-pk", "ur-in"],
    direction: "rtl",
  },
  {
    code: "Punjabi",
    name: "پنجابی / ਪੰਜਾਬੀ (Punjabi)",
    englishName: "Punjabi",
    flag: "🌾",
    locales: ["pa", "pa-in", "pa-pk", "pnb", "lah"],
    direction: "ltr",
  },
  {
    code: "English",
    name: "English",
    englishName: "English",
    flag: "🇬🇧",
    locales: [
      "en",
      "en-us",
      "en-gb",
      "en-ca",
      "en-au",
      "en-in",
      "en-nz",
      "en-za",
      "en-ie",
      "en-pk",
    ],
    direction: "ltr",
  },
  {
    code: "Hindi",
    name: "हिन्दी (Hindi)",
    englishName: "Hindi",
    flag: "🇮🇳",
    locales: ["hi", "hi-in"],
    direction: "ltr",
  },
  {
    code: "Arabic",
    name: "العربية (Arabic)",
    englishName: "Arabic",
    flag: "🇸🇦",
    locales: [
      "ar",
      "ar-sa",
      "ar-ae",
      "ar-eg",
      "ar-iq",
      "ar-jo",
      "ar-kw",
      "ar-lb",
      "ar-ma",
      "ar-qa",
      "ar-sy",
      "ar-om",
      "ar-ye",
    ],
    direction: "rtl",
  },
  {
    code: "Persian",
    name: "فارسی (Persian)",
    englishName: "Persian / Farsi",
    flag: "🇮🇷",
    locales: ["fa", "fa-ir", "fa-af", "prs"],
    direction: "rtl",
  },
  {
    code: "Turkish",
    name: "Türkçe",
    englishName: "Turkish",
    flag: "🇹🇷",
    locales: ["tr", "tr-tr", "tr-cy"],
    direction: "ltr",
  },
  {
    code: "French",
    name: "Français",
    englishName: "French",
    flag: "🇫🇷",
    locales: ["fr", "fr-fr", "fr-be", "fr-ca", "fr-ch", "fr-lu"],
    direction: "ltr",
  },
  {
    code: "Spanish",
    name: "Español",
    englishName: "Spanish",
    flag: "🇪🇸",
    locales: [
      "es",
      "es-es",
      "es-mx",
      "es-ar",
      "es-co",
      "es-cl",
      "es-pe",
      "es-ve",
      "es-us",
    ],
    direction: "ltr",
  },
  {
    code: "German",
    name: "Deutsch",
    englishName: "German",
    flag: "🇩🇪",
    locales: ["de", "de-de", "de-at", "de-ch", "de-li", "de-lu"],
    direction: "ltr",
  },
  {
    code: "Italian",
    name: "Italiano",
    englishName: "Italian",
    flag: "🇮🇹",
    locales: ["it", "it-it", "it-ch"],
    direction: "ltr",
  },
  {
    code: "Portuguese",
    name: "Português",
    englishName: "Portuguese",
    flag: "🇵🇹",
    locales: ["pt", "pt-br", "pt-pt"],
    direction: "ltr",
  },
  {
    code: "Russian",
    name: "Русский",
    englishName: "Russian",
    flag: "🇷🇺",
    locales: ["ru", "ru-ru", "ru-by", "ru-kz", "ru-ua"],
    direction: "ltr",
  },
  {
    code: "Bengali",
    name: "বাংলা (Bengali)",
    englishName: "Bengali",
    flag: "🇧🇩",
    locales: ["bn", "bn-bd", "bn-in"],
    direction: "ltr",
  },
  {
    code: "Indonesian",
    name: "Bahasa Indonesia",
    englishName: "Indonesian",
    flag: "🇮🇩",
    locales: ["id", "id-id"],
    direction: "ltr",
  },
  {
    code: "Chinese",
    name: "中文 (Chinese)",
    englishName: "Chinese",
    flag: "🇨🇳",
    locales: ["zh", "zh-cn", "zh-tw", "zh-hk", "zh-sg", "zh-hans", "zh-hant"],
    direction: "ltr",
  },
  {
    code: "Japanese",
    name: "日本語 (Japanese)",
    englishName: "Japanese",
    flag: "🇯🇵",
    locales: ["ja", "ja-jp"],
    direction: "ltr",
  },
  {
    code: "Polish",
    name: "Polski",
    englishName: "Polish",
    flag: "🇵🇱",
    locales: ["pl", "pl-pl"],
    direction: "ltr",
  },
  {
    code: "Dutch",
    name: "Nederlands",
    englishName: "Dutch",
    flag: "🇳🇱",
    locales: ["nl", "nl-nl", "nl-be"],
    direction: "ltr",
  },
];

export const STORAGE_KEY_LANGUAGE_SET = "linguadeutsch_native_lang_set";
export const STORAGE_KEY_PROMPT_DISMISSED = "linguadeutsch_lang_prompt_dismissed";

/**
 * Detects the user's browser language from navigator and Intl APIs
 * and returns the best matching supported language.
 */
export function detectBrowserNativeLanguage(): {
  matchedLanguage: SupportedNativeLanguage;
  detectedLocale: string;
  isExactLocaleMatch: boolean;
} {
  const candidateLocales: string[] = [];

  try {
    if (typeof navigator !== "undefined") {
      if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
        candidateLocales.push(...navigator.languages);
      }
      if (navigator.language) {
        candidateLocales.push(navigator.language);
      }
      // @ts-ignore
      if (navigator.userLanguage) {
        // @ts-ignore
        candidateLocales.push(navigator.userLanguage);
      }
    }

    if (typeof Intl !== "undefined" && Intl.DateTimeFormat) {
      const resolved = Intl.DateTimeFormat().resolvedOptions().locale;
      if (resolved) {
        candidateLocales.push(resolved);
      }
    }
  } catch (e) {
    console.warn("Error reading browser locale:", e);
  }

  // Filter and normalize locales to lowercase
  const normalizedLocales = candidateLocales
    .map((l) => (typeof l === "string" ? l.trim().toLowerCase() : ""))
    .filter(Boolean);

  const primaryDetectedLocale = normalizedLocales[0] || "en-US";

  // 1. Try exact match on full locale tag (e.g., "ur-pk", "en-us", "fr-fr")
  for (const loc of normalizedLocales) {
    const exactMatch = SUPPORTED_NATIVE_LANGUAGES.find((lang) =>
      lang.locales.some((l) => l.toLowerCase() === loc)
    );
    if (exactMatch) {
      return {
        matchedLanguage: exactMatch,
        detectedLocale: loc,
        isExactLocaleMatch: true,
      };
    }
  }

  // 2. Try primary language subtag match (e.g., "ur" from "ur-PK", "es" from "es-419")
  for (const loc of normalizedLocales) {
    const primaryCode = loc.split("-")[0].split("_")[0];
    const subtagMatch = SUPPORTED_NATIVE_LANGUAGES.find((lang) =>
      lang.locales.some((l) => l.toLowerCase().startsWith(primaryCode))
    );
    if (subtagMatch) {
      return {
        matchedLanguage: subtagMatch,
        detectedLocale: loc,
        isExactLocaleMatch: false,
      };
    }
  }

  // Default fallback to English or Urdu
  const fallback =
    SUPPORTED_NATIVE_LANGUAGES.find((l) => l.code === "English") ||
    SUPPORTED_NATIVE_LANGUAGES[0];

  return {
    matchedLanguage: fallback,
    detectedLocale: primaryDetectedLocale,
    isExactLocaleMatch: false,
  };
}

export function getLanguageByCode(code: string): SupportedNativeLanguage {
  const found = SUPPORTED_NATIVE_LANGUAGES.find(
    (l) => l.code.toLowerCase() === code.toLowerCase()
  );
  return found || SUPPORTED_NATIVE_LANGUAGES[0];
}
