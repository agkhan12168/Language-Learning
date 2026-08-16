import React, { useState, useEffect } from "react";
import {
  RotateCcw,
  Sparkles,
  Volume2,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Brain,
  Layers,
  ChevronRight,
  ArrowRight,
  Clock,
  Zap,
} from "lucide-react";
import { SpacedRepetitionCard, UserProfile, VocabWord } from "../types";
import { VOCABULARY_LIST } from "../data/vocabularyData";
import { speechService } from "../services/speech";

interface SpacedRepetitionTrainerProps {
  userProfile: UserProfile;
  onAddXp: (amount: number) => void;
  slowAudio: boolean;
}

export const SpacedRepetitionTrainer: React.FC<SpacedRepetitionTrainerProps> = ({
  userProfile,
  onAddXp,
  slowAudio,
}) => {
  // Initialize or load cards with memory scores
  const [cards, setCards] = useState<SpacedRepetitionCard[]>(() => {
    try {
      const saved = localStorage.getItem("linguadeutsch_spaced_cards");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("Storage load error:", e);
    }

    // Default initial cards derived from VOCABULARY_LIST
    return VOCABULARY_LIST.slice(0, 15).map((v, idx) => {
      const memoryScores = [92, 61, 38, 45, 88, 55, 30, 95, 70, 62, 40, 85, 78, 35, 91];
      const mem = memoryScores[idx % memoryScores.length];
      return {
        wordId: v.id,
        german: v.german,
        article: v.article,
        english: v.english,
        urdu: v.urdu,
        urduPhonetic: v.urduPhonetic,
        memoryStrength: mem,
        intervalDays: mem > 80 ? 4 : mem > 50 ? 2 : 1,
        easeFactor: 2.5,
        repetitionCount: mem > 80 ? 3 : 1,
        nextDueDate: new Date().toISOString().split("T")[0],
        exampleGerman: v.exampleGerman,
        exampleEnglish: v.exampleEnglish,
        exampleUrdu: v.exampleUrdu,
      };
    });
  });

  const [activeTab, setActiveTab] = useState<"due" | "all" | "mastered">("due");
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedInSession, setReviewedInSession] = useState(0);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("linguadeutsch_spaced_cards", JSON.stringify(cards));
    } catch (e) {
      console.warn("Storage save error:", e);
    }
  }, [cards]);

  const dueCards = cards.filter((c) => c.memoryStrength < 75);
  const masteredCards = cards.filter((c) => c.memoryStrength >= 85);
  const reviewQueue = activeTab === "due" ? dueCards : activeTab === "mastered" ? masteredCards : cards;

  const currentCard = reviewQueue[currentReviewIndex] || reviewQueue[0];

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, { rate: slowAudio ? 0.75 : 1.0 });
  };

  const handleGradeCard = (grade: "hard" | "good" | "easy") => {
    if (!currentCard) return;

    let newMemory = currentCard.memoryStrength;
    let newInterval = currentCard.intervalDays;
    let xpGain = 10;

    if (grade === "hard") {
      newMemory = Math.max(25, currentCard.memoryStrength - 20);
      newInterval = 1;
      xpGain = 5;
    } else if (grade === "good") {
      newMemory = Math.min(85, currentCard.memoryStrength + 15);
      newInterval = Math.max(2, currentCard.intervalDays + 1);
      xpGain = 15;
    } else if (grade === "easy") {
      newMemory = Math.min(100, Math.max(90, currentCard.memoryStrength + 25));
      newInterval = currentCard.intervalDays * 2;
      xpGain = 25;
    }

    setCards((prev) =>
      prev.map((c) =>
        c.wordId === currentCard.wordId
          ? {
              ...c,
              memoryStrength: newMemory,
              intervalDays: newInterval,
              repetitionCount: c.repetitionCount + 1,
              lastReviewedDate: new Date().toISOString().split("T")[0],
            }
          : c
      )
    );

    onAddXp(xpGain);
    setReviewedInSession((prev) => prev + 1);
    setIsFlipped(false);

    if (currentReviewIndex < reviewQueue.length - 1) {
      setCurrentReviewIndex((prev) => prev + 1);
    } else {
      setCurrentReviewIndex(0);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950/30 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Smart Memory Algorithm (SM-2)</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {dueCards.length} Words Due for Review
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Smart Spaced Repetition Flashcards 🔄
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl font-urdu leading-relaxed">
            اے آئی میموری ریٹینشن سسٹم ہر لفظ کی یادداشت کا فیصد حساب کرتا ہے۔ جن الفاظ کو آپ بھولنے کے قریب ہوتے ہیں، سسٹم ان کی بر وقت دہرائی کرواتا ہے۔
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-850 p-4 rounded-2xl border border-slate-800 shrink-0">
          <div className="text-center">
            <div className="text-xl font-extrabold text-emerald-400">{masteredCards.length}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Mastered</div>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="text-center">
            <div className="text-xl font-extrabold text-amber-400">{dueCards.length}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Due Today</div>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="text-center">
            <div className="text-xl font-extrabold text-cyan-400">{reviewedInSession}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Reviewed</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => {
            setActiveTab("due");
            setCurrentReviewIndex(0);
            setIsFlipped(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "due"
              ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
              : "bg-slate-900 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Due for Review ({dueCards.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("all");
            setCurrentReviewIndex(0);
            setIsFlipped(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "all"
              ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
              : "bg-slate-900 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>All Words ({cards.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("mastered");
            setCurrentReviewIndex(0);
            setIsFlipped(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === "mastered"
              ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
              : "bg-slate-900 text-slate-300 hover:bg-slate-800"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Mastered ({masteredCards.length})</span>
        </button>
      </div>

      {/* Main Flashcard Arena */}
      {reviewQueue.length === 0 ? (
        <div className="py-20 text-center bg-slate-900 border border-slate-800 rounded-3xl space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">All Due Words Reviewed! 🎉</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto font-urdu">
            شاباش! آپ نے آج کے تمام الفاظ کامیابی سے دہرائے ہیں۔ کل نئے الفاظ کی باری ہوگی۔
          </p>
          <button
            onClick={() => setActiveTab("all")}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold"
          >
            Review All Library Words
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Card Meta Bar */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Card {currentReviewIndex + 1} of {reviewQueue.length}
            </span>
            <span className="flex items-center gap-1.5 font-bold text-slate-300">
              <Brain className="w-4 h-4 text-emerald-400" />
              <span>Memory Score: {currentCard.memoryStrength}%</span>
            </span>
          </div>

          {/* Interactive Flip Card */}
          <div
            id="spaced-flashcard"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="w-full min-h-[340px] bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 border border-slate-750 hover:border-amber-500/40 rounded-3xl p-8 shadow-2xl flex flex-col justify-between cursor-pointer transition-all duration-300 relative overflow-hidden group select-none"
          >
            {/* Top Bar of card */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {currentCard.article && (
                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider ${
                      currentCard.article === "der"
                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                        : currentCard.article === "die"
                        ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                        : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    }`}
                  >
                    {currentCard.article}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
                  Interval: {currentCard.intervalDays}d
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayAudio(
                    currentCard.article ? `${currentCard.article} ${currentCard.german}` : currentCard.german
                  );
                }}
                className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-colors"
                title="Play native audio"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Center Content */}
            <div className="text-center py-6 space-y-4">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  {currentCard.article ? `${currentCard.article} ` : ""}
                  {currentCard.german}
                </h2>
                {currentCard.urduPhonetic && (
                  <div className="text-sm sm:text-base text-amber-300/90 font-urdu mt-2">
                    تلفظ: {currentCard.urduPhonetic}
                  </div>
                )}
              </div>

              {/* Flipped Revealed Content */}
              {isFlipped ? (
                <div className="space-y-3 pt-4 border-t border-slate-800 animate-fadeIn">
                  <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-urdu">
                    {currentCard.urdu}
                  </div>
                  <div className="text-sm font-semibold text-slate-300">
                    {currentCard.english}
                  </div>

                  {currentCard.exampleGerman && (
                    <div className="mt-4 p-3 bg-slate-900/80 rounded-2xl border border-slate-800 text-xs text-left space-y-1">
                      <div className="font-semibold text-slate-200">{currentCard.exampleGerman}</div>
                      <div className="text-slate-400 font-urdu">{currentCard.exampleUrdu}</div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest pt-6 animate-pulse">
                  Click card to reveal meaning & grammar
                </div>
              )}
            </div>

            {/* Bottom Memory Progress */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-slate-400">Memory Strength</span>
                <span
                  className={
                    currentCard.memoryStrength >= 80
                      ? "text-emerald-400"
                      : currentCard.memoryStrength >= 50
                      ? "text-amber-400"
                      : "text-rose-400"
                  }
                >
                  {currentCard.memoryStrength}%
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    currentCard.memoryStrength >= 80
                      ? "bg-emerald-500"
                      : currentCard.memoryStrength >= 50
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                  style={{ width: `${currentCard.memoryStrength}%` }}
                />
              </div>
            </div>
          </div>

          {/* Spaced Review Grading Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              id="btn-grade-hard"
              onClick={() => handleGradeCard("hard")}
              className="p-3.5 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col items-center gap-1 shadow-lg"
            >
              <span>Hard / Forgot</span>
              <span className="text-[10px] font-normal text-rose-400">Review Tomorrow (1d)</span>
            </button>

            <button
              id="btn-grade-good"
              onClick={() => handleGradeCard("good")}
              className="p-3.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col items-center gap-1 shadow-lg"
            >
              <span>Good</span>
              <span className="text-[10px] font-normal text-amber-400">+15% Memory (2-3d)</span>
            </button>

            <button
              id="btn-grade-easy"
              onClick={() => handleGradeCard("easy")}
              className="p-3.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 font-bold text-xs sm:text-sm transition-all cursor-pointer flex flex-col items-center gap-1 shadow-lg"
            >
              <span>Easy / Mastered</span>
              <span className="text-[10px] font-normal text-emerald-400">+25% Memory (4-7d)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
