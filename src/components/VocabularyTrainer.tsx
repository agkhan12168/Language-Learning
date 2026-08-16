import React, { useState } from "react";
import {
  Layers,
  Volume2,
  Sparkles,
  Search,
  Filter,
  Check,
  Rotate3d,
  ChevronLeft,
  ChevronRight,
  Heart,
  BookOpen,
  Award,
} from "lucide-react";
import { VocabWord, UserProfile } from "../types";
import { VOCABULARY_CATEGORIES, VOCABULARY_LIST } from "../data/vocabularyData";
import { speechService } from "../services/speech";
import confetti from "canvas-confetti";

interface VocabularyTrainerProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

export const VocabularyTrainer: React.FC<VocabularyTrainerProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [masteredWords, setMasteredWords] = useState<string[]>([]);
  const [studyMode, setStudyMode] = useState<"flashcard" | "list">("flashcard");

  // Filtered words
  const filteredWords = VOCABULARY_LIST.filter((word) => {
    const matchesCat = selectedCategory === "all" || word.category === selectedCategory;
    const matchesLevel = selectedLevel === "all" || word.level === selectedLevel;
    const matchesSearch =
      searchQuery === "" ||
      word.german.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.urdu.includes(searchQuery);
    return matchesCat && matchesLevel && matchesSearch;
  });

  const currentWord: VocabWord | undefined = filteredWords[cardIndex] || filteredWords[0];

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, {
      rate: slowAudio ? 0.75 : 1.0,
    });
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % (filteredWords.length || 1));
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + filteredWords.length) % (filteredWords.length || 1));
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleMarkMastered = (id: string) => {
    if (!masteredWords.includes(id)) {
      setMasteredWords((prev) => [...prev, id]);
      onAddXp(10);
      confetti({ particleCount: 20, spread: 40, origin: { y: 0.8 } });
    }
    handleNextCard();
  };

  // Gender colors
  const getGenderStyle = (article?: string) => {
    switch (article) {
      case "der":
        return {
          badge: "bg-blue-500/20 text-blue-300 border-blue-500/40",
          text: "text-blue-400",
          border: "border-blue-500/40",
          label: "Masculine (der) 🔵",
        };
      case "die":
        return {
          badge: "bg-rose-500/20 text-rose-300 border-rose-500/40",
          text: "text-rose-400",
          border: "border-rose-500/40",
          label: "Feminine (die) 🔴",
        };
      case "das":
        return {
          badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
          text: "text-emerald-400",
          border: "border-emerald-500/40",
          label: "Neuter (das) 🟢",
        };
      default:
        return {
          badge: "bg-slate-700 text-slate-300 border-slate-600",
          text: "text-amber-400",
          border: "border-slate-700",
          label: "General / Phrase",
        };
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              📚 Smart German Vocabulary Engine
            </span>
            <span className="text-xs text-slate-400">12 اہم کیٹیگریز اور فلیش کارڈز</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            German Vocabulary & Flashcard Trainer
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
            مذکر، مؤنث، نیوٹرل رنگوں کے ساتھ الفاظ، اردو تلفظ، مثالیں اور آڈیو حفظ کریں۔
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-2 bg-slate-800/90 p-1.5 rounded-xl border border-slate-700">
          <button
            onClick={() => setStudyMode("flashcard")}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              studyMode === "flashcard"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            3D Flashcards
          </button>
          <button
            onClick={() => setStudyMode("list")}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              studyMode === "list"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Word List ({filteredWords.length})
          </button>
        </div>
      </div>

      {/* Categories & Search Bar */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search words (e.g., Wasser, Pass, کھانا, یا انگریزی)..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans"
            />
          </div>

          {/* Level Filter */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="bg-slate-900 text-amber-300 text-xs font-bold border border-slate-800 rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
          >
            <option value="all">All Levels (A1-C1)</option>
            <option value="A1">Level A1</option>
            <option value="A2">Level A2</option>
            <option value="B1">Level B1</option>
            <option value="B2">Level B2</option>
          </select>
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {VOCABULARY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                  : "bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800"
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-[10px] ml-1 opacity-70 font-sans">({cat.labelUrdu})</span>
            </button>
          ))}
        </div>
      </div>

      {/* FLASHCARD VIEW */}
      {studyMode === "flashcard" && currentWord ? (
        <div className="flex flex-col items-center space-y-4 max-w-xl mx-auto">
          {/* Card Counter & Favorite */}
          <div className="w-full flex items-center justify-between px-2 text-xs text-slate-400">
            <span>
              Card <strong>{cardIndex + 1}</strong> of <strong>{filteredWords.length}</strong>
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700 font-bold">
                {currentWord.level}
              </span>
              <button
                onClick={() => toggleFavorite(currentWord.id)}
                className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-500 cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(currentWord.id) ? "fill-rose-500 text-rose-500" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {/* 3D Flip Card Container */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[320px] rounded-3xl bg-gradient-to-b from-slate-850 to-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col justify-between cursor-pointer hover:border-amber-500/40 transition-all relative overflow-hidden"
          >
            {/* Gender Color Pill */}
            <div className="flex items-center justify-between">
              <span
                className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  getGenderStyle(currentWord.article).badge
                }`}
              >
                {getGenderStyle(currentWord.article).label}
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayAudio(currentWord.german);
                }}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 cursor-pointer"
                title="Listen to German Word"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Card Content (Front: German + Phonetics / Back: Urdu & English Meanings) */}
            <div className="text-center py-6 space-y-3">
              {!isFlipped ? (
                <>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide">
                    {currentWord.german}
                  </div>
                  {currentWord.plural && (
                    <div className="text-xs text-slate-400 font-medium">
                      Plural: {currentWord.plural}
                    </div>
                  )}

                  {/* Urdu Phonetic Guide */}
                  <div className="inline-block bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-xl text-amber-300 text-sm font-bold font-sans">
                    تلفظ: {currentWord.urduPhonetic} ({currentWord.englishPhonetics})
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    IPA: {currentWord.ipa}
                  </div>
                  <div className="text-[10px] text-slate-500 flex items-center justify-center gap-1 pt-2">
                    <Rotate3d className="w-3.5 h-3.5" />
                    <span>Click to reveal Urdu & English meanings</span>
                  </div>
                </>
              ) : (
                <div className="space-y-4 animate-fadeIn">
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-sans">
                    {currentWord.urdu}
                  </div>
                  <div className="text-base text-slate-300 font-medium">
                    EN: {currentWord.english}
                  </div>

                  {/* Example sentence */}
                  <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-3 text-left space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-slate-400">
                        Example Sentence:
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayAudio(currentWord.exampleGerman);
                        }}
                        className="text-amber-400 hover:text-amber-300"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-xs font-semibold text-white">
                      {currentWord.exampleGerman}
                    </div>
                    <div className="text-xs text-slate-300 font-sans">
                      {currentWord.exampleUrdu}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
              <span>Category: {currentWord.category}</span>
              <span className="text-[11px] text-amber-400">LinguaDeutsch AI</span>
            </div>
          </div>

          {/* Navigation & Spaced Repetition Buttons */}
          <div className="flex items-center gap-3 w-full justify-between pt-2">
            <button
              onClick={handlePrevCard}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => handleMarkMastered(currentWord.id)}
              className="flex-1 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Mark as Mastered (حفظ ہو گیا) +10 XP</span>
            </button>

            <button
              onClick={handleNextCard}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        /* LIST VIEW */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3">German Word & Article</th>
                <th className="pb-3">Urdu Phonetic (تلفظ)</th>
                <th className="pb-3">Urdu Meaning (معنی)</th>
                <th className="pb-3">English</th>
                <th className="pb-3">Level</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredWords.map((word) => (
                <tr key={word.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 font-bold text-white flex items-center gap-2">
                    <button
                      onClick={() => handlePlayAudio(word.german)}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-400"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <span className={getGenderStyle(word.article).text}>{word.german}</span>
                  </td>
                  <td className="py-3 text-amber-300 font-sans font-medium">{word.urduPhonetic}</td>
                  <td className="py-3 text-slate-200 font-sans font-bold">{word.urdu}</td>
                  <td className="py-3 text-slate-400">{word.english}</td>
                  <td className="py-3">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {word.level}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => handlePlayAudio(word.exampleGerman)}
                      className="text-xs text-slate-400 hover:text-amber-400 underline cursor-pointer"
                    >
                      Example
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
