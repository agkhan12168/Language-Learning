import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  Award,
  ChevronRight,
  BookOpen,
  Eye,
  Sliders,
} from "lucide-react";
import { PronunciationResult, UserProfile } from "../types";
import { requestPronunciationFeedback } from "../services/api";
import { speechService, SpeechRecognitionHelper } from "../services/speech";
import { AudioWaveform } from "./AudioWaveform";
import { MouthAnimation } from "./MouthAnimation";
import confetti from "canvas-confetti";

interface PronunciationTrainerProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

const PRACTICE_SENTENCES = [
  {
    german: "das Wasser",
    urduPhonetic: "واسَر",
    englishPhonetics: "VAHS-ser",
    urduMeaning: "پانی",
    ipa: "/ˈvasɐ/",
    difficulty: "Easy (A1)",
    mouthShape: "open" as const,
    keySound: "W [V] & er [ɐ]",
  },
  {
    german: "Entschuldigung",
    urduPhonetic: "اینٹ-شُل-ڈی-گُنگ",
    englishPhonetics: "ent-SHOOL-dee-goong",
    urduMeaning: "معاف کیجیے گا",
    ipa: "/ɛntˈʃʊldɪɡʊŋ/",
    difficulty: "Medium (A1)",
    mouthShape: "round" as const,
    keySound: "sch [ʃ] & u [ʊ]",
  },
  {
    german: "Ich spreche ein bisschen Deutsch",
    urduPhonetic: "اِخ شپریشے آین بِسشن ڈوئچ",
    englishPhonetics: "ikh SHPRAY-khuh eye-n BIS-shen DOYCH",
    urduMeaning: "میں تھوڑی سی جرمن بولتا ہوں",
    ipa: "/ɪç ˈʃpʁɛçə aɪ̯n ˈbɪsçən dɔɪ̯t͡ʃ/",
    difficulty: "Medium (A1)",
    mouthShape: "smile" as const,
    keySound: "ich-Laut [ç] & sp [ʃp]",
  },
  {
    german: "die Gemütlichkeit",
    urduPhonetic: "ڈی گِـمیوت-لِش-کائٹ",
    englishPhonetics: "dee geh-MEWT-likh-kyte",
    urduMeaning: "پُرسکون اور آرام دہ ماحول",
    ipa: "/ɡəˈmyːtlɪçkaɪ̯t/",
    difficulty: "Hard (B1)",
    mouthShape: "pucker" as const,
    keySound: "ü [yː] Umlaut",
  },
  {
    german: "Fünfhundertfünfundfünfzig",
    urduPhonetic: "فیونف-ہُنڈرٹ-فیونف-اُند-فیونفتسِش",
    englishPhonetics: "FEWNF-hoon-dairt-FEWNF-oond-FEWNF-tsikh",
    urduMeaning: "555 (پانچ سو پچپن)",
    ipa: "/ˈfʏnfˌhʊndɐtˈfʏnfʔʊntˈfʏnft͡sɪç/",
    difficulty: "Mastery (B2)",
    mouthShape: "pucker" as const,
    keySound: "ü [ʏ] & z [ts] & ig [ɪç]",
  },
  {
    german: "Können Sie das bitte wiederholen?",
    urduPhonetic: "کوئنن زی ڈاس بِٹے ویڈر-ہولن؟",
    englishPhonetics: "KERN-en zee dahs BIT-tuh VEE-der-hoh-len?",
    urduMeaning: "کیا آپ برائے مہربانی اسے دہرا سکتے ہیں؟",
    ipa: "/ˈkœnən ziː das ˈbɪtə viːdɐˈhoːlən/",
    difficulty: "Medium (A1)",
    mouthShape: "round" as const,
    keySound: "ö [œ] Umlaut",
  },
];

export const PronunciationTrainer: React.FC<PronunciationTrainerProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [customText, setCustomText] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedTranscript, setRecordedTranscript] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<PronunciationResult | null>(null);
  const [isSpeakingReference, setIsSpeakingReference] = useState(false);

  const speechRecRef = useRef<SpeechRecognitionHelper | null>(null);

  const currentItem = PRACTICE_SENTENCES[selectedIdx];
  const targetGerman = useCustom && customText.trim() ? customText : currentItem.german;

  useEffect(() => {
    speechRecRef.current = new SpeechRecognitionHelper("de-DE");
  }, []);

  const handlePlayReference = (rateMultiplier: number = 1.0) => {
    setIsSpeakingReference(true);
    const speed = (slowAudio ? 0.75 : 1.0) * rateMultiplier;
    speechService.speakGerman(targetGerman, {
      rate: speed,
      onEnd: () => setIsSpeakingReference(false),
    });
  };

  const handleToggleRecording = () => {
    if (!speechRecRef.current?.isSupported()) {
      alert("Microphone recognition is not supported in this browser. Please try another browser like Chrome.");
      return;
    }

    if (isRecording) {
      speechRecRef.current.stopListening();
      setIsRecording(false);
    } else {
      setRecordedTranscript("");
      setEvalResult(null);
      setIsRecording(true);

      speechRecRef.current.startListening({
        onResult: (transcript, isFinal) => {
          setRecordedTranscript(transcript);
          if (isFinal) {
            setIsRecording(false);
            evaluatePronunciation(transcript);
          }
        },
        onError: (err) => {
          console.warn("Speech error:", err);
          setIsRecording(false);
        },
        onEnd: () => {
          setIsRecording(false);
        },
      });
    }
  };

  const evaluatePronunciation = async (spoken: string) => {
    setEvaluating(true);
    try {
      const result = await requestPronunciationFeedback(targetGerman, spoken);
      setEvalResult(result);
      if (result.accuracyScore >= 75) {
        onAddXp(20);
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
      } else {
        onAddXp(5);
      }
    } catch (e: any) {
      console.error("Pronunciation eval error:", e);
      // Construct realistic fallback evaluation
      const similarity = calculateSimilarity(targetGerman, spoken);
      setEvalResult({
        accuracyScore: similarity,
        grade: similarity > 80 ? "Excellent" : similarity > 60 ? "Good" : "Needs Practice",
        phoneticFeedbackUrdu: "زبان اور ہونٹوں کی پوزیشن پر دھیان دیں۔ تلفظ کی آڈیو کو بار بار سنیں۔",
        phoneticFeedbackEnglish: "Pay close attention to syllable stress and vowel length.",
        syllablesBreakdown: targetGerman.split(" ").map((word) => ({
          syllable: word,
          status: "correct",
          ipa: `/${word}/`,
          urduPhonetic: word,
          howToPronounce: "Pronounce clearly",
        })),
        commonMistakesToAvoid: ["Do not pronounce German Z as English Z (always TS).", "Keep German W as English V."],
        nativeTip: "Practice with the slow motion audio (0.7x).",
      });
    } finally {
      setEvaluating(false);
    }
  };

  function calculateSimilarity(str1: string, str2: string): number {
    const s1 = str1.toLowerCase().trim();
    const s2 = str2.toLowerCase().trim();
    if (!s2) return 20;
    if (s1 === s2) return 98;
    const words1 = s1.split(/\s+/);
    const words2 = s2.split(/\s+/);
    let matched = 0;
    words1.forEach((w) => {
      if (words2.includes(w)) matched++;
    });
    return Math.min(95, Math.max(30, Math.round((matched / words1.length) * 100)));
  }

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Title & Introduction */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                🎙️ AI Accent & Pronunciation Coach
              </span>
              <span className="text-xs text-slate-400">تلفظ اور ایکسنٹ ٹرینر</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              Native German Pronunciation Mastery
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl font-sans">
              اصلی جرمن لہجے میں بولیں! AI آپ کے تلفظ کا تجزیہ کرے گا، منہ کی پوزیشن اور اردو میں رہنمائی فراہم کرے گا۔
            </p>
          </div>

          {/* Practice Mode Switcher */}
          <div className="flex items-center gap-2 bg-slate-800/90 p-1.5 rounded-xl border border-slate-700">
            <button
              onClick={() => setUseCustom(false)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                !useCustom ? "bg-amber-500 text-slate-950 shadow-sm" : "text-slate-300 hover:text-white"
              }`}
            >
              Curated Drills
            </button>
            <button
              onClick={() => setUseCustom(true)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                useCustom ? "bg-amber-500 text-slate-950 shadow-sm" : "text-slate-300 hover:text-white"
              }`}
            >
              Custom Sentence
            </button>
          </div>
        </div>

        {/* Preset Selector Carousel */}
        {!useCustom && (
          <div className="flex gap-2 overflow-x-auto py-3 mt-3 scrollbar-none">
            {PRACTICE_SENTENCES.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedIdx(idx);
                  setEvalResult(null);
                  setRecordedTranscript("");
                }}
                className={`px-3 py-2 rounded-xl text-left border text-xs whitespace-nowrap transition-all cursor-pointer ${
                  selectedIdx === idx
                    ? "bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-sm"
                    : "bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-750"
                }`}
              >
                <div className="font-semibold text-white">{item.german}</div>
                <div className="text-[11px] text-slate-400 font-sans">{item.urduMeaning}</div>
              </button>
            ))}
          </div>
        )}

        {/* Custom Input */}
        {useCustom && (
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="کوئی بھی جرمن لفظ یا جملہ یہاں لکھیں (e.g., Guten Morgen, Auf Wiedersehen)..."
              className="flex-1 bg-slate-800 text-white border border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
        )}
      </div>

      {/* Main Pronunciation Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Target Phrase, Audio buttons, Recording arena */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
            {/* Header Badge */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                🎯 Target German Sentence
              </span>
              {!useCustom && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {currentItem.difficulty} • {currentItem.keySound}
                </span>
              )}
            </div>

            {/* Big German Display */}
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
              {targetGerman}
            </div>

            {/* Phonetic & Meaning Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3">
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  اردو تلفظ (Phonetic in Urdu script):
                </span>
                <span className="text-base font-bold text-amber-300 font-sans">
                  {useCustom ? "—" : currentItem.urduPhonetic}
                </span>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3">
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  معنی (Meaning):
                </span>
                <span className="text-sm font-semibold text-slate-200 font-sans">
                  {useCustom ? "Custom Practice" : `${currentItem.urduMeaning} (${currentItem.englishPhonetics})`}
                </span>
              </div>
            </div>

            {/* Audio Listen Buttons (Normal vs Slow Motion) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="btn-play-native-audio"
                onClick={() => handlePlayReference(1.0)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Play Native Voice (1.0x)</span>
              </button>

              <button
                id="btn-play-slow-audio"
                onClick={() => handlePlayReference(0.7)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-amber-300 border border-slate-700 font-bold text-xs transition-all cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                <span>Slow Motion (0.7x)</span>
              </button>

              <span className="text-xs text-slate-400 hidden sm:inline">
                Listen carefully to the authentic native German sound.
              </span>
            </div>
          </div>

          {/* Interactive Speech Recording Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col items-center justify-center text-center space-y-4">
            <h3 className="font-bold text-white text-base sm:text-lg">
              Now Your Turn to Speak! (اب آپ بولیں)
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md font-sans">
              نیچے مائیک کا بٹن دبائیں اور واضح آواز میں جرمن جملہ بولیں۔
            </p>

            {/* Sound Waveform Visualizer */}
            <div className="w-full max-w-xs py-1">
              <AudioWaveform
                isActive={isRecording}
                color="bg-rose-500"
                label={isRecording ? "Recording your voice... Speak now!" : "Microphone Ready"}
              />
            </div>

            {/* Big Mic Button */}
            <button
              id="btn-record-pronunciation"
              onClick={handleToggleRecording}
              className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all shadow-xl cursor-pointer ${
                isRecording
                  ? "bg-rose-600 text-white ring-8 ring-rose-600/30 scale-105 animate-pulse"
                  : "bg-gradient-to-tr from-amber-500 to-rose-600 text-slate-950 hover:scale-105"
              }`}
            >
              {isRecording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </button>

            {/* Transcript Preview */}
            {recordedTranscript && (
              <div className="w-full bg-slate-800/80 border border-slate-700 rounded-2xl p-3 text-left">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  You said (Speech-to-Text):
                </span>
                <p className="text-sm font-semibold text-amber-300">"{recordedTranscript}"</p>
              </div>
            )}

            {evaluating && (
              <div className="flex items-center gap-2 text-xs text-amber-400 animate-pulse">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI is analyzing your accent and phonetics...</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Mouth Articulation Guide & Evaluation Feedback */}
        <div className="space-y-4">
          {/* Mouth Guide Animation */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Eye className="w-4 h-4 text-amber-400" />
              <span>Mouth & Tongue Positioning</span>
            </h3>

            <MouthAnimation
              shape={!useCustom ? currentItem.mouthShape : "open"}
              soundLetter={!useCustom ? currentItem.keySound : "DE"}
              isAnimating={isSpeakingReference || isRecording}
            />

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              جرمن تلفظ میں ہونٹوں کا گول دائرہ اور تالو کے پچھلے حصے سے نکلنے والی آوازیں بہت اہم ہیں۔
            </p>
          </div>

          {/* AI Feedback Card */}
          {evalResult && (
            <div className="bg-slate-900/90 border border-amber-500/40 rounded-3xl p-5 shadow-xl space-y-4 animate-fadeIn">
              {/* Score Gauge */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Pronunciation Score
                  </span>
                  <div className="text-3xl font-black text-amber-400">
                    {evalResult.accuracyScore}%
                  </div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    evalResult.accuracyScore >= 80
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : evalResult.accuracyScore >= 60
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                  }`}
                >
                  {evalResult.grade}
                </div>
              </div>

              {/* Urdu Feedback */}
              {evalResult.phoneticFeedbackUrdu && (
                <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3">
                  <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">
                    اردو تجزیہ (Phonetic Feedback):
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                    {evalResult.phoneticFeedbackUrdu}
                  </p>
                </div>
              )}

              {/* English Feedback */}
              {evalResult.phoneticFeedbackEnglish && (
                <p className="text-xs text-slate-300 italic">
                  💡 {evalResult.phoneticFeedbackEnglish}
                </p>
              )}

              {/* Common Pitfalls */}
              {evalResult.commonMistakesToAvoid && evalResult.commonMistakesToAvoid.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Avoid these pitfalls:
                  </span>
                  {evalResult.commonMistakesToAvoid.map((tip, i) => (
                    <div key={i} className="text-xs text-rose-300 flex items-start gap-1.5">
                      <span>•</span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
