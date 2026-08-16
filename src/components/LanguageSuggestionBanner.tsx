import React, { useState } from "react";
import {
  Globe,
  Check,
  X,
  Languages,
  Sparkles,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import {
  SupportedNativeLanguage,
  SUPPORTED_NATIVE_LANGUAGES,
} from "../utils/localeDetection";

interface LanguageSuggestionBannerProps {
  suggestedLanguage: SupportedNativeLanguage;
  detectedLocale: string;
  currentLanguage: string;
  onAcceptLanguage: (langCode: string) => void;
  onDismiss: () => void;
}

export const LanguageSuggestionBanner: React.FC<LanguageSuggestionBannerProps> = ({
  suggestedLanguage,
  detectedLocale,
  currentLanguage,
  onAcceptLanguage,
  onDismiss,
}) => {
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  return (
    <div
      id="native-language-suggestion-banner"
      className="relative z-30 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-b border-amber-500/40 text-white shadow-lg animate-fadeIn"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          {/* Left: Icon & Explanation */}
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shrink-0 mt-0.5 sm:mt-0">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
            </div>

            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-bold text-slate-100">
                  Native Language Suggestion
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-slate-800 text-amber-300 border border-slate-700">
                  <span>Browser:</span>
                  <span className="font-bold">{detectedLocale}</span>
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                We detected your browser locale is{" "}
                <strong className="text-amber-300 font-semibold">
                  {suggestedLanguage.flag} {suggestedLanguage.name}
                </strong>
                . Would you like to use this for translations, explanations, and phonetics?
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 self-end md:self-center shrink-0 w-full sm:w-auto justify-end">
            {/* Accept Suggested Language Button */}
            <button
              id="btn-accept-suggested-lang"
              onClick={() => onAcceptLanguage(suggestedLanguage.code)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>
                Set to {suggestedLanguage.flag} {suggestedLanguage.englishName}
              </span>
            </button>

            {/* Choose Other Language Trigger */}
            <div className="relative">
              <button
                id="btn-choose-other-lang"
                onClick={() => setShowLanguagePicker((prev) => !prev)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
                title="Select another native language"
              >
                <Languages className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Other</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {/* Language Dropdown Picker */}
              {showLanguagePicker && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowLanguagePicker(false)}
                  />
                  <div
                    id="lang-picker-dropdown"
                    className="absolute right-0 top-full mt-2 w-64 max-h-72 overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl p-2 shadow-2xl z-50 space-y-1"
                  >
                    <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 mb-1">
                      Choose Native Language
                    </div>
                    {SUPPORTED_NATIVE_LANGUAGES.map((lang) => {
                      const isCurrent =
                        lang.code.toLowerCase() === currentLanguage.toLowerCase();
                      return (
                        <button
                          key={lang.code}
                          id={`btn-select-lang-${lang.code.toLowerCase()}`}
                          onClick={() => {
                            onAcceptLanguage(lang.code);
                            setShowLanguagePicker(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left ${
                            isCurrent
                              ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30"
                              : "hover:bg-slate-800 text-slate-200"
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span className="text-sm">{lang.flag}</span>
                            <span className="truncate">{lang.name}</span>
                          </div>
                          {isCurrent && (
                            <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Dismiss Button */}
            <button
              id="btn-dismiss-lang-suggestion"
              onClick={onDismiss}
              title="Dismiss and keep current language"
              className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 text-slate-400 hover:text-slate-200 border border-slate-700/80 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
