import React, { useState } from "react";
import {
  Volume2,
  BookOpen,
  Eye,
  CheckCircle,
  HelpCircle,
  Sparkles,
  Award,
  Filter,
} from "lucide-react";
import { AlphabetItem, UserProfile } from "../types";
import { GERMAN_ALPHABET } from "../data/alphabetData";
import { speechService } from "../services/speech";
import { MouthAnimation } from "./MouthAnimation";
import confetti from "canvas-confetti";

interface AlphabetTrainerProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

export const AlphabetTrainer: React.FC<AlphabetTrainerProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedItem, setSelectedItem] = useState<AlphabetItem>(GERMAN_ALPHABET[0]);
  const [filterType, setFilterType] = useState<string>("all");
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [quizQuestion, setQuizQuestion] = useState<{
    target: AlphabetItem;
    options: AlphabetItem[];
    answered: boolean;
    isCorrect: boolean;
  } | null>(null);

  const filteredList =
    filterType === "all"
      ? GERMAN_ALPHABET
      : GERMAN_ALPHABET.filter((item) => item.type === filterType);

  const handlePlaySound = (text: string) => {
    speechService.speakGerman(text, {
      rate: slowAudio ? 0.75 : 1.0,
    });
  };

  // Start Quiz
  const startNewQuizQuestion = () => {
    const randomIndex = Math.floor(Math.random() * GERMAN_ALPHABET.length);
    const target = GERMAN_ALPHABET[randomIndex];

    // Generate 3 wrong distractors
    const distractors: AlphabetItem[] = [];
    while (distractors.length < 3) {
      const d = GERMAN_ALPHABET[Math.floor(Math.random() * GERMAN_ALPHABET.length)];
      if (d.letter !== target.letter && !distractors.some((x) => x.letter === d.letter)) {
        distractors.push(d);
      }
    }

    const options = [target, ...distractors].sort(() => Math.random() - 0.5);

    setQuizQuestion({
      target,
      options,
      answered: false,
      isCorrect: false,
    });

    handlePlaySound(target.letter.split(" ")[0]);
  };

  const handleAnswerQuiz = (selected: AlphabetItem) => {
    if (!quizQuestion || quizQuestion.answered) return;
    const isCorrect = selected.letter === quizQuestion.target.letter;
    setQuizQuestion({
      ...quizQuestion,
      answered: true,
      isCorrect,
    });

    if (isCorrect) {
      onAddXp(15);
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Header & Filter Controls */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              🔤 German Alphabet & Sound Master
            </span>
            <span className="text-xs text-slate-400">جرمن حروفِ تہجی، اُملاؤٹ اور صوتیات</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            German Alphabet, Umlauts & Sound Clusters
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
            جرمن کے 26 بنیادی حروف، خاص اُملاؤٹ (Ä, Ö, Ü)، شارپ ایس (ß) اور مرکب آوازیں سنیں اور سیکھیں۔
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setQuizMode(!quizMode);
              if (!quizMode) startNewQuizQuestion();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              quizMode
                ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20"
                : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{quizMode ? "Back to Matrix" : "Take Sound Quiz (صوتی کوئز)"}</span>
          </button>
        </div>
      </div>

      {/* QUIZ MODE VIEW */}
      {quizMode && quizQuestion ? (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-6 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-amber-400 font-bold text-sm">
            <HelpCircle className="w-5 h-5" />
            <span>Which German letter / sound did you hear?</span>
          </div>

          {/* Sound Replay Button */}
          <button
            onClick={() => handlePlaySound(quizQuestion.target.letter.split(" ")[0])}
            className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-500 to-rose-600 text-slate-950 mx-auto flex flex-col items-center justify-center shadow-xl hover:scale-105 transition-all cursor-pointer"
          >
            <Volume2 className="w-8 h-8" />
            <span className="text-[10px] font-bold uppercase mt-1">Replay Audio</span>
          </button>

          <p className="text-xs text-slate-400 font-sans">
            اوپر آڈیو سنیں اور نیچے دیے گئے چار اختیارات میں سے درست حرف منتخب کریں۔
          </p>

          {/* 4 Option Buttons */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {quizQuestion.options.map((opt, i) => {
              const isSelected = quizQuestion.answered;
              const isThisCorrect = opt.letter === quizQuestion.target.letter;
              return (
                <button
                  key={i}
                  onClick={() => handleAnswerQuiz(opt)}
                  disabled={quizQuestion.answered}
                  className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                    isSelected
                      ? isThisCorrect
                        ? "bg-emerald-600/30 border-emerald-500 text-white font-bold"
                        : "bg-slate-800 border-slate-700 text-slate-500 opacity-50"
                      : "bg-slate-800/90 hover:bg-slate-750 border-slate-700 text-white hover:border-amber-500/50"
                  }`}
                >
                  <div className="text-2xl font-black">{opt.letter}</div>
                  <div className="text-xs text-slate-300 font-sans mt-1">
                    {opt.urduPhonetic} ({opt.englishPhonetics})
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feedback & Next Button */}
          {quizQuestion.answered && (
            <div className="pt-2 space-y-3">
              <div
                className={`p-3 rounded-2xl text-xs sm:text-sm font-bold font-sans ${
                  quizQuestion.isCorrect
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                }`}
              >
                {quizQuestion.isCorrect
                  ? "🎉 زبردست! آپ کا جواب بالکل درست ہے۔ (+15 XP)"
                  : `❌ غلط جواب۔ درست حرف '${quizQuestion.target.letter}' تھا (${quizQuestion.target.urduPhonetic})۔`}
              </div>

              <button
                onClick={startNewQuizQuestion}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Next Sound (اگلا سوال) →
              </button>
            </div>
          )}
        </div>
      ) : (
        /* MATRIX & DETAIL VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Filter Tabs & Alphabet Grid */}
          <div className="lg:col-span-2 space-y-4">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: "all", label: "All Sounds" },
                { id: "vowel", label: "Vowels (A, E, I, O, U)" },
                { id: "umlaut", label: "Umlauts (Ä, Ö, Ü)" },
                { id: "special", label: "Special (ß)" },
                { id: "dipthong", label: "Diphthongs (EI, IE, EU)" },
                { id: "combination", label: "Clusters (CH, ST, SP, SCH)" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterType(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    filterType === f.id
                      ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-750 border border-slate-700"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Matrix of Letters */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
              {filteredList.map((item, idx) => {
                const isSelected = selectedItem.letter === item.letter;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedItem(item);
                      handlePlaySound(item.letter.split(" ")[0]);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden group ${
                      isSelected
                        ? "bg-gradient-to-b from-amber-500/25 to-slate-800 border-amber-500 shadow-md ring-1 ring-amber-500"
                        : "bg-slate-900/80 hover:bg-slate-800 border-slate-800 text-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg sm:text-xl font-black text-white group-hover:text-amber-400 transition-colors">
                        {item.letter}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400" />
                    </div>

                    <div className="text-[11px] font-bold text-amber-300 font-sans mt-1">
                      {item.urduPhonetic}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {item.ipa}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Col: Selected Sound Detail & Mouth Animation Card */}
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4 sticky top-28">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Letter Name & IPA
                  </span>
                  <div className="text-3xl font-black text-white">
                    {selectedItem.letter}
                  </div>
                </div>

                <button
                  onClick={() => handlePlaySound(selectedItem.letter.split(" ")[0])}
                  className="p-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md cursor-pointer transition-all"
                  title="Listen to Sound"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Mouth Movement Visualizer */}
              <MouthAnimation
                shape={selectedItem.mouthGuide.shape}
                soundLetter={selectedItem.letter.split(" ")[0]}
              />

              {/* Articulation Guide in Urdu */}
              <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-400 block">
                  تلفظ اور منہ کی حرکت (How to pronounce):
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                  {selectedItem.mouthGuide.descriptionUrdu}
                </p>
                <p className="text-[11px] text-slate-400 italic">
                  EN: {selectedItem.mouthGuide.descriptionEnglish}
                </p>
              </div>

              {/* Example Word */}
              <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Example German Word:
                  </span>
                  <button
                    onClick={() => handlePlaySound(selectedItem.exampleWord)}
                    className="flex items-center gap-1 text-[11px] text-amber-300 font-bold hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Play Word</span>
                  </button>
                </div>

                <div className="text-lg font-bold text-white">
                  {selectedItem.exampleWord}
                </div>
                <div className="text-xs text-slate-300 font-sans">
                  اردو معنی: <strong>{selectedItem.exampleMeaningUrdu}</strong> ({selectedItem.exampleMeaningEnglish})
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
