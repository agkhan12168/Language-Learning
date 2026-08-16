import React, { useState, useEffect } from "react";
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  Sparkles,
  Plus,
  Trash2,
  Volume2,
  Brain,
  Search,
  Filter,
  Check,
  RotateCcw,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { ErrorNotebookItem, UserProfile, CEFRLevel } from "../types";
import { speechService } from "../services/speech";
import { requestPracticeMistakesQuiz } from "../services/api";

interface ErrorNotebookProps {
  userProfile: UserProfile;
  onAddXp: (amount: number) => void;
  slowAudio: boolean;
}

const INITIAL_MISTAKES: ErrorNotebookItem[] = [
  {
    id: "err-1",
    wrongGerman: "Ich bin 20 Jahre.",
    correctGerman: "Ich bin 20 Jahre alt.",
    category: "Grammar",
    level: "A1",
    explanationUrdu: "جرمن میں عمر بتاتے وقت 'Jahre' کے بعد 'alt' (پرانا/عمر رسیدہ) لگانا لازمی ہے۔",
    explanationEnglish: "In German, expressing age requires the word 'alt' at the end: 'Ich bin ... Jahre alt.'",
    sourceContext: "AI Tutor",
    dateAdded: "2026-08-14",
    reviewCount: 2,
    mastered: false,
  },
  {
    id: "err-2",
    wrongGerman: "Ich möchte ein Kaffee.",
    correctGerman: "Ich möchte einen Kaffee.",
    category: "Article/Gender",
    level: "A1",
    explanationUrdu: "کافی مذکر (der Kaffee) ہے، مفعولی حالت (Accusative) میں 'ein' بدل کر 'einen' بن جاتا ہے۔",
    explanationEnglish: "Kaffee is masculine ('der Kaffee'). As direct object in accusative case, 'ein' becomes 'einen'.",
    sourceContext: "Roleplay: Café",
    dateAdded: "2026-08-14",
    reviewCount: 1,
    mastered: false,
  },
  {
    id: "err-3",
    wrongGerman: "Ich lerne Deutsch, weil ich will arbeiten in Berlin.",
    correctGerman: "Ich lerne Deutsch, weil ich in Berlin arbeiten will.",
    category: "Word Order",
    level: "A2",
    explanationUrdu: "لفظ 'weil' (کیونکہ) ماتحت جملہ بناتا ہے جس میں گردان شدہ فعل 'will' جملے کے بالکل آخر میں جاتا ہے۔",
    explanationEnglish: "Subordinating conjunction 'weil' kicks the conjugated modal verb 'will' to the absolute end of the clause.",
    sourceContext: "AI Tutor",
    dateAdded: "2026-08-15",
    reviewCount: 3,
    mastered: true,
  },
  {
    id: "err-4",
    wrongGerman: "Ich habe nach Hause gegangen.",
    correctGerman: "Ich bin nach Hause gegangen.",
    category: "Grammar",
    level: "A2",
    explanationUrdu: "حرکت اور سفر والے افعال (gehen, fahren, fliegen) کا ماضی 'sein' کے ساتھ بنتا ہے، 'haben' کے ساتھ نہیں۔",
    explanationEnglish: "Verbs indicating movement from A to B (gehen, fliegen) form the Perfekt past tense with 'sein' (bin gegangen).",
    sourceContext: "Speaking Arena",
    dateAdded: "2026-08-15",
    reviewCount: 1,
    mastered: false,
  },
];

export const ErrorNotebook: React.FC<ErrorNotebookProps> = ({
  userProfile,
  onAddXp,
  slowAudio,
}) => {
  const [mistakes, setMistakes] = useState<ErrorNotebookItem[]>(() => {
    try {
      const saved = localStorage.getItem("linguadeutsch_error_notebook");
      return saved ? JSON.parse(saved) : INITIAL_MISTAKES;
    } catch {
      return INITIAL_MISTAKES;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New mistake state
  const [newWrong, setNewWrong] = useState("");
  const [newCorrect, setNewCorrect] = useState("");
  const [newCategory, setNewCategory] = useState<ErrorNotebookItem["category"]>("Grammar");
  const [newLevel, setNewLevel] = useState<CEFRLevel>("A1");
  const [newExpUrdu, setNewExpUrdu] = useState("");
  const [newExpEnglish, setNewExpEnglish] = useState("");

  // Quiz Mode State
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("linguadeutsch_error_notebook", JSON.stringify(mistakes));
    } catch (e) {
      console.warn("Storage error:", e);
    }
  }, [mistakes]);

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, { rate: slowAudio ? 0.75 : 1.0 });
  };

  const handleToggleMastered = (id: string) => {
    setMistakes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, mastered: !item.mastered, reviewCount: item.reviewCount + 1 } : item
      )
    );
  };

  const handleDeleteMistake = (id: string) => {
    setMistakes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddMistake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWrong.trim() || !newCorrect.trim()) return;

    const newItem: ErrorNotebookItem = {
      id: `err-${Date.now()}`,
      wrongGerman: newWrong.trim(),
      correctGerman: newCorrect.trim(),
      category: newCategory,
      level: newLevel,
      explanationUrdu: newExpUrdu.trim() || "درست فارم نوٹ کر لیں۔",
      explanationEnglish: newExpEnglish.trim() || "Correct usage recorded.",
      sourceContext: "Personal Log",
      dateAdded: new Date().toISOString().split("T")[0],
      reviewCount: 0,
      mastered: false,
    };

    setMistakes([newItem, ...mistakes]);
    setNewWrong("");
    setNewCorrect("");
    setNewExpUrdu("");
    setNewExpEnglish("");
    setIsAddModalOpen(false);
  };

  const handleStartPracticeQuiz = async () => {
    const unmastered = mistakes.filter((m) => !m.mastered);
    const targetMistakes = unmastered.length > 0 ? unmastered : mistakes;
    if (targetMistakes.length === 0) return;

    setIsGeneratingQuiz(true);
    setIsQuizMode(true);
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setHasSubmitted(false);
    setQuizScore(0);

    try {
      const res = await requestPracticeMistakesQuiz(targetMistakes.slice(0, 6), userProfile.level);
      if (res?.questions && res.questions.length > 0) {
        setQuizQuestions(res.questions);
      } else {
        // Fallback built-in generated quiz
        setQuizQuestions(
          targetMistakes.map((m, idx) => ({
            id: idx + 1,
            mistakeTargeted: m.wrongGerman,
            questionGerman: `Which one is the correct German sentence?`,
            questionUrdu: "درست جملہ منتخب کریں:",
            options: [m.correctGerman, m.wrongGerman, m.wrongGerman.replace(".", "!"), "Keine Ahnung"],
            correctIndex: 0,
            explanationUrdu: m.explanationUrdu,
            explanationEnglish: m.explanationEnglish,
            ruleReminder: `Category: ${m.category}`,
          }))
        );
      }
    } catch (e) {
      console.error("Quiz generation error:", e);
      // Fallback
      setQuizQuestions(
        targetMistakes.slice(0, 4).map((m, idx) => ({
          id: idx + 1,
          mistakeTargeted: m.wrongGerman,
          questionGerman: `Identify the correct German sentence:`,
          questionUrdu: "درست جملہ منتخب کریں:",
          options: [m.correctGerman, m.wrongGerman, "Ich bin nicht sicher", "Alles falsch"],
          correctIndex: 0,
          explanationUrdu: m.explanationUrdu,
          explanationEnglish: m.explanationEnglish,
          ruleReminder: `Category: ${m.category}`,
        }))
      );
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleQuizAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    setHasSubmitted(true);
    const q = quizQuestions[currentQuizIndex];
    if (selectedAnswer === q.correctIndex) {
      setQuizScore((prev) => prev + 1);
      onAddXp(15);
    }
  };

  const handleNextQuizQuestion = () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setHasSubmitted(false);
    } else {
      // Quiz Finished
      onAddXp(30);
    }
  };

  const filteredMistakes = mistakes.filter((m) => {
    const matchesCat = selectedCategory === "all" || m.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      m.wrongGerman.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.correctGerman.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.explanationEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.explanationUrdu.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  const masteredCount = mistakes.filter((m) => m.mastered).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-rose-950/30 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Smart Error Notebook</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {masteredCount} of {mistakes.length} Mastered
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            AI Error Notebook & Mistake Database 📖
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl font-urdu leading-relaxed">
            آپ کے ذریعے کی گئی تمام گرائمر اور تلفظ کی غلطیاں یہاں خودکار طور پر محفوظ ہوتی ہیں۔ اے آئی ان غلطیوں سے ذاتی کوئز تیار کرتا ہے تاکہ آپ دوبارہ وہی غلطی نہ کریں۔
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <button
            id="btn-practice-my-mistakes"
            onClick={handleStartPracticeQuiz}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-xl shadow-amber-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Practice My Mistakes ({mistakes.length})</span>
          </button>

          <button
            id="btn-add-mistake-manual"
            onClick={() => setIsAddModalOpen(true)}
            className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            title="Log a new mistake manually"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* QUIZ MODE INTERFACE */}
      {isQuizMode && (
        <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn relative">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Personalized Mistake Mastery Quiz</h3>
                <p className="text-xs text-slate-400">Question {currentQuizIndex + 1} of {quizQuestions.length}</p>
              </div>
            </div>

            <button
              onClick={() => setIsQuizMode(false)}
              className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Exit Quiz
            </button>
          </div>

          {isGeneratingQuiz ? (
            <div className="py-16 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-amber-400 animate-spin mx-auto" />
              <p className="text-sm font-semibold text-slate-200">
                AI Coach is generating questions from your personal mistake history...
              </p>
              <p className="text-xs text-slate-400 font-urdu">
                اے آئی آپ کی غلطیوں سے خصوصی کوئز تیار کر رہا ہے...
              </p>
            </div>
          ) : quizQuestions.length > 0 && currentQuizIndex < quizQuestions.length ? (
            <div className="space-y-6">
              {/* Question */}
              <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Targeted Weakness
                </div>
                <div className="text-lg font-bold text-white">
                  {quizQuestions[currentQuizIndex].questionGerman}
                </div>
                <div className="text-sm text-slate-300 font-urdu">
                  {quizQuestions[currentQuizIndex].questionUrdu}
                </div>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {quizQuestions[currentQuizIndex].options.map((opt: string, idx: number) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrect = idx === quizQuestions[currentQuizIndex].correctIndex;
                  let btnStyle = "bg-slate-850 border-slate-750 text-slate-200 hover:bg-slate-800";

                  if (hasSubmitted) {
                    if (isCorrect) {
                      btnStyle = "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-bold";
                    } else if (isSelected && !isCorrect) {
                      btnStyle = "bg-rose-500/20 border-rose-500/60 text-rose-300 font-bold";
                    } else {
                      btnStyle = "bg-slate-850/40 border-slate-800 text-slate-500";
                    }
                  } else if (isSelected) {
                    btnStyle = "bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={hasSubmitted}
                      onClick={() => setSelectedAnswer(idx)}
                      className={`w-full p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {hasSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                      {hasSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Explanation */}
              {hasSubmitted && (
                <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-2 animate-fadeIn">
                  <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4" />
                    <span>Linguistic Explanation</span>
                  </div>
                  <p className="text-xs text-slate-200">{quizQuestions[currentQuizIndex].explanationEnglish}</p>
                  <p className="text-xs text-slate-300 font-urdu">{quizQuestions[currentQuizIndex].explanationUrdu}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                {!hasSubmitted ? (
                  <button
                    disabled={selectedAnswer === null}
                    onClick={handleQuizAnswerSubmit}
                    className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer transition-all"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuizQuestion}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer transition-all"
                  >
                    <span>{currentQuizIndex < quizQuestions.length - 1 ? "Next Question" : "Complete Quiz"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Quiz Completed!</h3>
              <p className="text-sm text-slate-300 font-urdu">
                بہترین کارکردگی! آپ نے {quizQuestions.length} میں سے {quizScore} سوالات درست حل کیے۔
              </p>
              <button
                onClick={() => setIsQuizMode(false)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm"
              >
                Back to Error Notebook
              </button>
            </div>
          )}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["all", "grammar", "article/gender", "word order", "vocabulary"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider capitalize whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20"
                  : "bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search mistakes or rules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>
      </div>

      {/* Mistake Cards Grid */}
      <div className="space-y-4">
        {filteredMistakes.length === 0 ? (
          <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl space-y-2">
            <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-sm font-semibold text-slate-300">No mistakes logged under this category.</p>
            <p className="text-xs text-slate-500 font-urdu">شاباش! اس زمرے میں کوئی غلطی موجود نہیں ہے۔</p>
          </div>
        ) : (
          filteredMistakes.map((item) => (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition-all ${
                item.mastered
                  ? "bg-slate-900/60 border-slate-800/80 opacity-80"
                  : "bg-slate-900 border-slate-800 hover:border-rose-500/40 shadow-xl"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                {/* Content */}
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {item.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {item.level}
                    </span>
                    {item.sourceContext && (
                      <span className="text-[11px] text-slate-400">Source: {item.sourceContext}</span>
                    )}
                    {item.mastered && (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>Mastered</span>
                      </span>
                    )}
                  </div>

                  {/* Wrong vs Correct Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Wrong */}
                    <div className="p-3.5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400">
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span>Common German Mistake</span>
                      </div>
                      <div className="text-sm font-semibold text-rose-200 line-through">
                        {item.wrongGerman}
                      </div>
                    </div>

                    {/* Correct */}
                    <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Correct German Form</span>
                        </div>
                        <button
                          onClick={() => handlePlayAudio(item.correctGerman)}
                          className="p-1 rounded-lg hover:bg-emerald-500/20 text-emerald-300 transition-colors cursor-pointer"
                          title="Listen to correct German"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-sm font-bold text-emerald-200">
                        {item.correctGerman}
                      </div>
                    </div>
                  </div>

                  {/* Explanations */}
                  <div className="space-y-1 text-xs">
                    <p className="text-slate-300 leading-relaxed font-urdu text-xs sm:text-sm">
                      {item.explanationUrdu}
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      {item.explanationEnglish}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex md:flex-col items-center justify-end gap-2 shrink-0 pt-2 md:pt-0">
                  <button
                    onClick={() => handleToggleMastered(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      item.mastered
                        ? "bg-slate-800 text-slate-400 hover:text-white"
                        : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{item.mastered ? "Unmark" : "Mark Mastered"}</span>
                  </button>

                  <button
                    onClick={() => handleDeleteMistake(item.id)}
                    className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Delete mistake"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Manual Add Mistake Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Log a German Mistake</h3>
            <form onSubmit={handleAddMistake} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-rose-400">Mistake (Wrong German)</label>
                <input
                  type="text"
                  placeholder="e.g. Ich bin 20 Jahre."
                  value={newWrong}
                  onChange={(e) => setNewWrong(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-emerald-400">Correct German</label>
                <input
                  type="text"
                  placeholder="e.g. Ich bin 20 Jahre alt."
                  value={newCorrect}
                  onChange={(e) => setNewCorrect(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-300">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
                  >
                    <option value="Grammar">Grammar</option>
                    <option value="Article/Gender">Article/Gender</option>
                    <option value="Word Order">Word Order</option>
                    <option value="Vocabulary">Vocabulary</option>
                    <option value="Pronunciation">Pronunciation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300">CEFR Level</label>
                  <select
                    value={newLevel}
                    onChange={(e: any) => setNewLevel(e.target.value)}
                    className="w-full mt-1 p-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Urdu Explanation</label>
                <input
                  type="text"
                  placeholder="وضاحت اردو میں..."
                  value={newExpUrdu}
                  onChange={(e) => setNewExpUrdu(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white font-urdu"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">English Explanation</label>
                <input
                  type="text"
                  placeholder="Explanation in English..."
                  value={newExpEnglish}
                  onChange={(e) => setNewExpEnglish(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-500 text-xs font-bold text-white shadow-lg shadow-rose-500/20"
                >
                  Save Mistake
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
