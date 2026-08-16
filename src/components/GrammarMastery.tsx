import React, { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Volume2,
  RefreshCw,
  Search,
  Layers,
  Award,
} from "lucide-react";
import { GrammarTopic, UserProfile } from "../types";
import { GRAMMAR_TOPICS } from "../data/grammarData";
import { requestGrammarExplain } from "../services/api";
import { speechService } from "../services/speech";
import confetti from "canvas-confetti";

interface GrammarMasteryProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

export const GrammarMastery: React.FC<GrammarMasteryProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic>(GRAMMAR_TOPICS[0]);
  const [activeTab, setActiveTab] = useState<"lesson" | "quiz" | "ai_ask">("lesson");
  const [customGrammarTopic, setCustomGrammarTopic] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiTopicData, setAiTopicData] = useState<GrammarTopic | null>(null);

  // Quiz state
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const currentTopic = aiTopicData || selectedTopic;
  const rawQuiz = currentTopic.quiz || currentTopic.practiceQuiz || [];
  const activeQuizQuestions = rawQuiz.map((q) => ({
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer !== undefined ? q.correctAnswer : (q.correctAnswerIndex ?? 0),
    explanation: q.explanation,
  }));

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, {
      rate: slowAudio ? 0.75 : 1.0,
    });
  };

  const handleSelectAnswer = (qIndex: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const xpEarned = correctCount * 15;
    onAddXp(xpEarned);
    if (correctCount > 0) {
      confetti({ particleCount: 35, spread: 55, origin: { y: 0.7 } });
    }
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
  };

  // Generate Custom Grammar Lesson with Gemini AI
  const handleAskAIGrammar = async () => {
    if (!customGrammarTopic.trim() || aiGenerating) return;
    setAiGenerating(true);
    try {
      const generated = await requestGrammarExplain(
        customGrammarTopic,
        userProfile.level,
        userProfile.nativeLanguage
      );
      setAiTopicData(generated);
      setActiveTab("lesson");
      setUserAnswers({});
      setQuizSubmitted(false);
      onAddXp(15);
    } catch (e: any) {
      console.error("AI grammar generate error:", e);
      alert("Could not generate AI grammar topic. Please select one of the built-in topics.");
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              🎓 German Grammar Mastery Hub
            </span>
            <span className="text-xs text-slate-400">مکمل جرمن گرامر کورس (اردو تشریح کے ساتھ)</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            German Grammar, Cases & Conjugation Mastery
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
            چاروں کیسز (Nominativ, Akkusativ, Dativ, Genitiv)، موڈال افعال، اور جملوں کی بناوٹ آسان انداز میں سیکھیں۔
          </p>
        </div>

        {/* Tab Switcher: Lesson vs Quiz vs Custom AI Explainer */}
        <div className="flex items-center gap-2 bg-slate-800/90 p-1.5 rounded-xl border border-slate-700">
          <button
            onClick={() => setActiveTab("lesson")}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              activeTab === "lesson"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Lesson Guide
          </button>
          <button
            onClick={() => {
              setActiveTab("quiz");
              handleResetQuiz();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              activeTab === "quiz"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Practice Quiz ({activeQuizQuestions.length})
          </button>
          <button
            onClick={() => setActiveTab("ai_ask")}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
              activeTab === "ai_ask"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask AI Topic</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Topics Navigator & Right Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Mobile Topic Selector (Visible on mobile/tablet) */}
        <div className="lg:hidden bg-slate-900/90 border border-slate-800 rounded-2xl p-3 shadow-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Select Topic (موضوع منتخب کریں):</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
              {currentTopic.level}
            </span>
          </div>
          <select
            value={aiTopicData ? "ai_custom" : selectedTopic.id}
            onChange={(e) => {
              if (e.target.value === "ai_custom") {
                setActiveTab("ai_ask");
              } else {
                const found = GRAMMAR_TOPICS.find((t) => t.id === e.target.value);
                if (found) {
                  setAiTopicData(null);
                  setSelectedTopic(found);
                  setUserAnswers({});
                  setQuizSubmitted(false);
                  setActiveTab("lesson");
                }
              }
            }}
            className="w-full bg-slate-800 text-white font-bold text-xs rounded-xl p-2.5 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
          >
            {GRAMMAR_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} ({t.level}) - {t.titleUrdu || t.urduSummary}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Left Col: Topic Selector Sidebar */}
        <div className="hidden lg:block space-y-3">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block px-2">
              Curated Grammar Units:
            </span>

            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {GRAMMAR_TOPICS.map((topic) => {
                const isSelected = !aiTopicData && selectedTopic.id === topic.id;
                return (
                  <button
                    key={topic.id}
                    onClick={() => {
                      setAiTopicData(null);
                      setSelectedTopic(topic);
                      setUserAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-sm"
                        : "bg-slate-800/80 hover:bg-slate-750 border-slate-700/80 text-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{topic.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-700">
                        {topic.level}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-sans mt-0.5">
                      {topic.titleUrdu || topic.urduSummary}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Content Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* AI Custom Question / Topic Generator Tab */}
          {activeTab === "ai_ask" && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Sparkles className="w-5 h-5" />
                <span>AI German Grammar Explainer</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-sans">
                کوئی بھی جرمن گرامر کا اصول یا سوال لکھیں (مثلاً: Konjunktiv II, Adjektivdeklination, Reflexive Verben, Passiv)۔ AI مکمل اردو اور انگریزی تشریح اور کوئز تیار کر دے گا۔
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={customGrammarTopic}
                  onChange={(e) => setCustomGrammarTopic(e.target.value)}
                  placeholder="e.g. Weil vs Denn vs Obwohl, یا Dativ Prepositions..."
                  className="flex-1 bg-slate-800 text-white border border-slate-700 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans"
                />
                <button
                  onClick={handleAskAIGrammar}
                  disabled={aiGenerating || !customGrammarTopic.trim()}
                  className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  {aiGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>Explain with AI</span>
                </button>
              </div>
            </div>
          )}

          {/* LESSON GUIDE TAB */}
          {activeTab === "lesson" && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-5">
              {/* Header */}
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {currentTopic.level} Unit
                  </span>
                  <span className="text-xs text-slate-400">{currentTopic.titleUrdu || currentTopic.urduSummary}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                  {currentTopic.title}
                </h2>
              </div>

              {/* Urdu Explanation */}
              <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-1">
                <span className="text-xs font-bold text-amber-400 block mb-1">
                  اردو میں تفصیلی تشریح:
                </span>
                <p className="text-sm text-slate-200 font-sans leading-relaxed">
                  {currentTopic.explanationUrdu}
                </p>
              </div>

              {/* English Explanation */}
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-3 text-xs text-slate-300 italic">
                {currentTopic.explanationEnglish}
              </div>

              {/* Interactive Examples List with Audio */}
              <div className="space-y-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>Real-Life Examples & Audio (مثالیں)</span>
                </h3>

                <div className="space-y-2">
                  {currentTopic.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-500/40 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="text-sm sm:text-base font-bold text-white">
                          {ex.german}
                        </div>
                        <div className="text-xs text-amber-300 font-sans">
                          {ex.urdu}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {ex.english} • <span className="text-slate-300">{ex.breakdown}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handlePlayAudio(ex.german)}
                        className="self-start sm:self-center p-2.5 rounded-xl bg-slate-700 hover:bg-slate-650 text-amber-400 transition-colors cursor-pointer"
                        title="Listen to sentence"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ready to Test Button */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setActiveTab("quiz");
                    handleResetQuiz();
                  }}
                  className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  <span>Test Your Understanding ({activeQuizQuestions.length} Questions) →</span>
                </button>
              </div>
            </div>
          )}

          {/* QUIZ TAB */}
          {activeTab === "quiz" && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white text-base">
                  Practice Quiz: {currentTopic.title}
                </h3>
                <span className="text-xs text-amber-400 font-bold">
                  {activeQuizQuestions.length} Questions
                </span>
              </div>

              <div className="space-y-6">
                {activeQuizQuestions.map((q, qIndex) => {
                  const selectedOpt = userAnswers[qIndex];
                  const isAnswered = selectedOpt !== undefined;
                  const isCorrect = selectedOpt === q.correctAnswer;

                  return (
                    <div
                      key={qIndex}
                      className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-3"
                    >
                      <div className="font-bold text-white text-sm">
                        {qIndex + 1}. {q.question}
                      </div>

                      {/* Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIndex) => {
                          const isOptionSelected = selectedOpt === optIndex;
                          const isOptionCorrect = q.correctAnswer === optIndex;

                          let btnStyle = "bg-slate-900/80 border-slate-700 text-slate-300";
                          if (quizSubmitted) {
                            if (isOptionCorrect) {
                              btnStyle = "bg-emerald-600/30 border-emerald-500 text-white font-bold";
                            } else if (isOptionSelected) {
                              btnStyle = "bg-rose-600/30 border-rose-500 text-slate-300";
                            }
                          } else if (isOptionSelected) {
                            btnStyle = "bg-amber-500/20 border-amber-500 text-amber-300 font-bold";
                          }

                          return (
                            <button
                              key={optIndex}
                              onClick={() => handleSelectAnswer(qIndex, optIndex)}
                              disabled={quizSubmitted}
                              className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation if submitted */}
                      {quizSubmitted && (
                        <div
                          className={`p-2.5 rounded-xl text-xs ${
                            isCorrect
                              ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                              : "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                          }`}
                        >
                          <span className="font-bold block mb-0.5">
                            {isCorrect ? "✅ درست جواب!" : "❌ غلط جواب!"}
                          </span>
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit / Reset Actions */}
              <div className="pt-2 flex gap-3">
                {!quizSubmitted ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(userAnswers).length === 0}
                    className="flex-1 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
                  >
                    Submit Quiz (جوابات جمع کروائیں)
                  </button>
                ) : (
                  <button
                    onClick={handleResetQuiz}
                    className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-amber-400 border border-slate-700 font-bold text-xs shadow-md transition-all cursor-pointer"
                  >
                    Try Again (دوبارہ کوشش کریں)
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
