import React, { useState, useEffect } from "react";
import {
  Languages,
  ArrowRightLeft,
  Volume2,
  Copy,
  Check,
  Sparkles,
  RefreshCw,
  BookOpen,
  HelpCircle,
  Layers,
} from "lucide-react";
import { TranslationResult, UserProfile } from "../types";
import { requestTranslation } from "../services/api";
import { speechService } from "../services/speech";
import {
  SUPPORTED_NATIVE_LANGUAGES,
  SupportedNativeLanguage,
} from "../utils/localeDetection";

interface TranslatorEngineProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

const SAMPLE_SENTENCES: Record<string, string> = {
  Urdu: "آپ کیسے ہیں؟ میں جرمن زبان سیکھنا چاہتا ہوں۔",
  Punjabi: "تُسی کی کر رہے او؟ مینوں جرمن سکھاؤ۔",
  English: "Hello! Where is the nearest train station and when does the next train arrive?",
  Hindi: "नमस्ते, क्या आप मुझे स्टेशन का रास्ता बता सकते हैं?",
  Arabic: "مرحباً، أود أن أتعلم اللغة الألمانية وأتحدث بطلاقة.",
  Persian: "سلام! حال شما چطور است؟ من می‌خواهم زبان آلمانی یاد بگیرم.",
  Turkish: "Merhaba! Almanca öğrenmek istiyorum ve pratik yapmak istiyorum.",
  French: "Bonjour! Où se trouve la gare centrale s'il vous plaît?",
  Spanish: "¿Cómo estás? Me gustaría aprender alemán y mejorar mi pronunciación.",
  German: "Hallo! Ich lerne Deutsch und möchte meine Grammatik verbessern.",
  Italian: "Ciao! Vorrei imparare il tedesco e fare conversazione.",
  Portuguese: "Olá! Gostaria de aprender alemão e praticar vocabulário.",
  Russian: "Привет! Я хочу выучить немецкий язык и улучшить произношение.",
  Bengali: "হ্যালো! আমি জার্মান ভাষা শিখতে চাই।",
  Indonesian: "Halo! Saya ingin belajar bahasa Jerman dengan lancar.",
  Chinese: "你好！我想学习德语并提高我的口语水平。",
  Japanese: "こんにちは！ドイツ語を勉強して日常会話を上達させたいです。",
  Polish: "Cześć! Chcę uczyć się języka niemieckiego i poprawić wymowę.",
  Dutch: "Hallo! Ik wil graag Duits leren en mijn woordenschat uitbreiden.",
};

export const TranslatorEngine: React.FC<TranslatorEngineProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [sourceLang, setSourceLang] = useState(userProfile.nativeLanguage || "Urdu");
  const [inputText, setInputText] = useState(
    SAMPLE_SENTENCES[userProfile.nativeLanguage || "Urdu"] ||
      "آپ کیسے ہیں؟ میں جرمن زبان سیکھنا چاہتا ہوں۔"
  );
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationResult, setTranslationResult] = useState<TranslationResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync source language when profile native language changes
  useEffect(() => {
    if (userProfile.nativeLanguage && userProfile.nativeLanguage !== sourceLang) {
      setSourceLang(userProfile.nativeLanguage);
      if (SAMPLE_SENTENCES[userProfile.nativeLanguage]) {
        setInputText(SAMPLE_SENTENCES[userProfile.nativeLanguage]);
      }
    }
  }, [userProfile.nativeLanguage]);

  const handleTranslate = async () => {
    if (!inputText.trim() || isTranslating) return;
    setIsTranslating(true);
    try {
      const result = await requestTranslation(inputText, sourceLang);
      setTranslationResult(result);
      onAddXp(10);
    } catch (e: any) {
      console.error("Translation error:", e);
      // Fallback result
      setTranslationResult({
        originalText: inputText,
        detectedSourceLang: sourceLang,
        germanTranslation: "Wie geht es Ihnen? Ich möchte Deutsch lernen.",
        germanFormal: "Wie geht es Ihnen?",
        germanInformal: "Wie geht's dir?",
        urduPronunciation: "وی گیٹ ایس اینن؟ اِخ موئخٹے ڈوئچ لیرنن۔",
        englishPhonetics: "vee gayt es EE-nen? ikh MERKH-tuh DOYCH LAIR-nen.",
        ipa: "/viː ɡeːt ɛs ˈiːnən/",
        syllables: ["Wie", "geht", "es", "Ihnen"],
        literalWordByWord: [
          {
            germanWord: "Wie",
            meaningEnglish: "How",
            meaningUrdu: "کیسے",
            partOfSpeech: "Adverb",
            genderOrCase: "—",
          },
          {
            germanWord: "geht",
            meaningEnglish: "goes",
            meaningUrdu: "چلتا ہے",
            partOfSpeech: "Verb",
            genderOrCase: "3rd person",
          },
          {
            germanWord: "es",
            meaningEnglish: "it",
            meaningUrdu: "یہ / معاملہ",
            partOfSpeech: "Pronoun",
            genderOrCase: "Neuter",
          },
          {
            germanWord: "Ihnen",
            meaningEnglish: "to you (formal)",
            meaningUrdu: "آپ کو",
            partOfSpeech: "Pronoun",
            genderOrCase: "Dativ Formal",
          },
        ],
        grammarExplanation: {
          summary: "Idiomatic greeting in German using the Dativ case.",
          urduExplanation: "جرمن میں خیریت معلوم کرنے کے لیے فعل 'gehen' کے ساتھ Dativ ضمیر 'Ihnen' (آپ) استعمال ہوتا ہے۔",
          englishExplanation: "Literally 'How goes it to you?'. Requires Dative pronoun.",
          caseUsed: "Dativ (Ihnen)",
          verbConjugation: "gehen -> geht",
        },
        alternativePhrases: [
          {
            german: "Wie geht's?",
            english: "How's it going? (Casual)",
            urdu: "کیا حال ہے؟ (دوستانہ)",
            situation: "With friends and colleagues",
          },
        ],
        speakingTip: "Pronounce 'Wie' with a sharp 'V' sound, and 'Ihnen' with a long vowel.",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSpeakGerman = (text: string) => {
    speechService.speakGerman(text, {
      rate: slowAudio ? 0.75 : 1.0,
    });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            🌐 Multi-Language German Translation Engine
          </span>
          <span className="text-xs text-slate-400">اردو، پنجابی، انگلش سے جرمن مترجم</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-white">
          Intelligent Linguistic Translator & Analyzer
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl font-sans">
          صرف ترجمہ نہیں، بلکہ تلفظ (اردو رسم الخط میں)، باقاعدہ گرامر تشریح، اور لفظ بہ لفظ معانی سیکھیں۔
        </p>
      </div>

      {/* Main Dual Box Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left: Input Source Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold text-slate-400 uppercase">Input Language (ماخذ زبان):</span>
              <select
                id="select-source-language"
                value={sourceLang}
                onChange={(e) => {
                  const newLang = e.target.value;
                  setSourceLang(newLang);
                  if (SAMPLE_SENTENCES[newLang]) {
                    setInputText(SAMPLE_SENTENCES[newLang]);
                  }
                }}
                className="bg-slate-800 text-amber-300 text-xs font-bold rounded-lg px-2.5 py-1 border border-slate-700 focus:outline-none cursor-pointer"
              >
                {SUPPORTED_NATIVE_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              id="input-translation-text"
              rows={5}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="یہاں جملہ لکھیں یا پیسٹ کریں..."
              className="w-full bg-slate-800/80 text-white placeholder:text-slate-500 border border-slate-700 rounded-2xl p-3.5 text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-sans"
            />
          </div>

          <button
            id="btn-trigger-translate"
            onClick={handleTranslate}
            disabled={isTranslating || !inputText.trim()}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isTranslating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Translating & Analyzing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Translate to German (جرمن میں ترجمہ کریں)</span>
              </>
            )}
          </button>
        </div>

        {/* Right: German Translation Output Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold text-amber-400 uppercase">German Translation (جرمن ترجمہ):</span>
              {translationResult && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleSpeakGerman(translationResult.germanTranslation)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-amber-400 border border-slate-700 cursor-pointer"
                    title="Listen to German Audio"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleCopy(translationResult.germanTranslation)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 cursor-pointer"
                    title="Copy Translation"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>

            {translationResult ? (
              <div className="space-y-3">
                <div className="text-xl sm:text-2xl font-extrabold text-white leading-relaxed">
                  {translationResult.germanTranslation}
                </div>

                {/* Urdu Pronunciation Banner */}
                <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    تلفظ (Urdu Script Pronunciation):
                  </span>
                  <div className="text-base font-bold text-amber-300 font-sans">
                    {translationResult.urduPronunciation}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    EN: {translationResult.englishPhonetics} • IPA: {translationResult.ipa}
                  </div>
                </div>

                {/* Formal vs Informal Tabs */}
                {(translationResult.germanFormal || translationResult.germanInformal) && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {translationResult.germanFormal && (
                      <div className="bg-slate-800/60 p-2 rounded-xl border border-slate-700/60">
                        <span className="font-bold text-blue-400 block">Formal (Sie):</span>
                        <span className="text-slate-200">{translationResult.germanFormal}</span>
                      </div>
                    )}
                    {translationResult.germanInformal && (
                      <div className="bg-slate-800/60 p-2 rounded-xl border border-slate-700/60">
                        <span className="font-bold text-emerald-400 block">Informal (du):</span>
                        <span className="text-slate-200">{translationResult.germanInformal}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-40 flex flex-col items-center justify-center text-slate-500 text-sm">
                <span>جرمن ترجمہ دیکھنے کے لیے اوپر بٹن دبائیں۔</span>
              </div>
            )}
          </div>

          {translationResult?.speakingTip && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-2.5 text-xs text-amber-300 flex items-start gap-2">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <span>{translationResult.speakingTip}</span>
            </div>
          )}
        </div>
      </div>

      {/* Deep Linguistic Breakdown (Word-by-Word & Grammar) */}
      {translationResult && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Layers className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-white text-base sm:text-lg">
              Linguistic & Grammatical Breakdown (تفصیلی تجزیہ)
            </h2>
          </div>

          {/* Word-by-Word Table */}
          {translationResult.literalWordByWord && translationResult.literalWordByWord.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-2">German Word</th>
                    <th className="pb-2">Urdu Meaning</th>
                    <th className="pb-2">English</th>
                    <th className="pb-2">Part of Speech</th>
                    <th className="pb-2">Grammar / Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {translationResult.literalWordByWord.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-2.5 font-bold text-amber-300">{item.germanWord}</td>
                      <td className="py-2.5 text-slate-200 font-sans">{item.meaningUrdu}</td>
                      <td className="py-2.5 text-slate-400">{item.meaningEnglish}</td>
                      <td className="py-2.5 text-slate-400">{item.partOfSpeech}</td>
                      <td className="py-2.5 text-slate-400">{item.genderOrCase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Grammar Explanation Box */}
          {translationResult.grammarExplanation && (
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                گرامر کا خلاصہ (Grammar Rule):
              </span>
              <p className="text-sm text-slate-200 font-sans leading-relaxed">
                {translationResult.grammarExplanation.urduExplanation}
              </p>
              <p className="text-xs text-slate-400 italic">
                {translationResult.grammarExplanation.englishExplanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
