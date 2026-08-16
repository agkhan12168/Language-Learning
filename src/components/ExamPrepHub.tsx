import React, { useState } from "react";
import {
  Award,
  BookOpen,
  Headphones,
  FileText,
  Mic,
  CheckCircle,
  AlertCircle,
  Volume2,
  Sparkles,
  RefreshCw,
  Clock,
  Send,
} from "lucide-react";
import { ExamMock, ExamEvaluationResult, UserProfile } from "../types";
import { EXAM_MOCKS } from "../data/scenariosData";
import { requestExamEvaluation } from "../services/api";
import { speechService } from "../services/speech";
import confetti from "canvas-confetti";

interface ExamPrepHubProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

export const ExamPrepHub: React.FC<ExamPrepHubProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedMock, setSelectedMock] = useState<ExamMock>(EXAM_MOCKS[0]);
  const [activeModule, setActiveModule] = useState<"lesen" | "hoeren" | "schreiben" | "sprechen">("lesen");

  // Reading answers
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [readingSubmitted, setReadingSubmitted] = useState(false);

  // Listening answers
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [listeningSubmitted, setListeningSubmitted] = useState(false);

  // Writing essay state
  const [writingEssay, setWritingEssay] = useState("");
  const [evaluatingEssay, setEvaluatingEssay] = useState(false);
  const [essayResult, setEssayResult] = useState<ExamEvaluationResult | null>(null);

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, {
      rate: slowAudio ? 0.75 : 1.0,
    });
  };

  const handleEvaluateEssay = async () => {
    if (!writingEssay.trim() || evaluatingEssay) return;
    setEvaluatingEssay(true);
    try {
      const result = await requestExamEvaluation(
        selectedMock.examType,
        selectedMock.level,
        "Schreiben (Writing Task)",
        selectedMock.sections.writing.prompt,
        writingEssay
      );
      setEssayResult(result);
      if (result.scorePercent >= 60) {
        onAddXp(50);
        confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
      } else {
        onAddXp(20);
      }
    } catch (e: any) {
      console.error("Exam eval error:", e);
      alert("Error evaluating writing submission. Please check your text.");
    } finally {
      setEvaluatingEssay(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              🇩🇪 Goethe-Zertifikat, TELC & TestDaF Hub
            </span>
            <span className="text-xs text-slate-400">بین الاقوامی امتحانات کا ماک ٹیسٹ</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            Official German Exam Preparation & Grading
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
            گوئٹے انسٹیٹیوٹ کے معیاری 4 ماڈیولز (Lesen, Hören, Schreiben, Sprechen) کی باقاعدہ تیاری اور AI جانچ۔
          </p>
        </div>

        {/* Exam Level Selector */}
        <div className="flex items-center gap-2">
          {EXAM_MOCKS.map((mock) => (
            <button
              key={mock.id}
              onClick={() => {
                setSelectedMock(mock);
                setReadingSubmitted(false);
                setListeningSubmitted(false);
                setEssayResult(null);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedMock.id === mock.id
                  ? "bg-amber-500 text-slate-950 shadow-md"
                  : "bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-750"
              }`}
            >
              {mock.title}
            </button>
          ))}
        </div>
      </div>

      {/* Module Selector Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: "lesen", label: "Lesen (Reading)", icon: BookOpen, sub: "پڑھنا اور سمجھنا" },
          { id: "hoeren", label: "Hören (Listening)", icon: Headphones, sub: "سننا اور سمجھنا" },
          { id: "schreiben", label: "Schreiben (Writing)", icon: FileText, sub: "ای میل / مضمون نگاری" },
          { id: "sprechen", label: "Sprechen (Speaking)", icon: Mic, sub: "زبانی گفتگو و تعارف" },
        ].map((mod) => {
          const Icon = mod.icon;
          const isActive = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveModule(mod.id as any)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                isActive
                  ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20 border-amber-400"
                  : "bg-slate-900/80 hover:bg-slate-800 text-slate-300 border-slate-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5" />
                <span className="text-[10px] uppercase tracking-wider font-extrabold opacity-80">
                  Part
                </span>
              </div>
              <div className="text-sm font-extrabold mt-1">{mod.label}</div>
              <div
                className={`text-[11px] font-sans ${
                  isActive ? "text-slate-900" : "text-slate-400"
                }`}
              >
                {mod.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* MODULE 1: LESEN (READING COMPREHENSION) */}
      {activeModule === "lesen" && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base sm:text-lg">
              Teil 1: Leseverstehen (Reading Passage)
            </h3>
            <span className="text-xs text-amber-400 font-bold">
              Level: {selectedMock.level}
            </span>
          </div>

          {/* Reading Passage Box */}
          <div className="bg-slate-850 border border-slate-700/80 rounded-2xl p-4 sm:p-5 text-sm sm:text-base font-serif text-slate-100 whitespace-pre-line leading-relaxed shadow-inner">
            {selectedMock.sections.reading.text}
          </div>

          {/* Questions */}
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase text-slate-400 block">
              Beantworten Sie die Fragen zum Text:
            </span>

            {selectedMock.sections.reading.questions.map((q, qIndex) => {
              const selectedOpt = readingAnswers[qIndex];
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div
                  key={qIndex}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-3"
                >
                  <div className="font-bold text-white text-sm">
                    {qIndex + 1}. {q.question}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIndex) => {
                      const isSelected = selectedOpt === optIndex;
                      let btnStyle = "bg-slate-900/80 border-slate-700 text-slate-300";
                      if (readingSubmitted) {
                        if (optIndex === q.correctIndex) {
                          btnStyle = "bg-emerald-600/30 border-emerald-500 text-white font-bold";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-600/30 border-rose-500 text-slate-300";
                        }
                      } else if (isSelected) {
                        btnStyle = "bg-amber-500/20 border-amber-500 text-amber-300 font-bold";
                      }

                      return (
                        <button
                          key={optIndex}
                          onClick={() =>
                            !readingSubmitted &&
                            setReadingAnswers((prev) => ({ ...prev, [qIndex]: optIndex }))
                          }
                          className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {readingSubmitted && (
                    <div
                      className={`p-2.5 rounded-xl text-xs ${
                        isCorrect
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                      }`}
                    >
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            {!readingSubmitted ? (
              <button
                onClick={() => {
                  setReadingSubmitted(true);
                  onAddXp(20);
                  confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
                }}
                disabled={Object.keys(readingAnswers).length === 0}
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Submit Reading Answers (جوابات جمع کروائیں)
              </button>
            ) : (
              <button
                onClick={() => {
                  setReadingSubmitted(false);
                  setReadingAnswers({});
                }}
                className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-amber-400 border border-slate-700 font-bold text-xs cursor-pointer"
              >
                Reset & Try Again
              </button>
            )}
          </div>
        </div>
      )}

      {/* MODULE 2: HÖREN (LISTENING COMPREHENSION) */}
      {activeModule === "hoeren" && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base sm:text-lg">
              Teil 2: Hörverstehen (Listening Audio & Questions)
            </h3>
            <span className="text-xs text-amber-400 font-bold">
              Level: {selectedMock.level}
            </span>
          </div>

          {/* Audio Player Card */}
          <div className="bg-slate-850 border border-slate-700 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                Official Audio Announcement:
              </span>
              <p className="text-sm text-slate-200 mt-1 font-sans">
                {selectedMock.sections.listening.prompt}
              </p>
            </div>

            <button
              onClick={() => handlePlayAudio(selectedMock.sections.listening.audioScript)}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-slate-950 font-bold text-xs shadow-xl flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-5 h-5" />
              <span>Play Listening Track 🔊</span>
            </button>
          </div>

          {/* Questions */}
          <div className="space-y-4">
            {selectedMock.sections.listening.questions.map((q, qIndex) => {
              const selectedOpt = listeningAnswers[qIndex];
              return (
                <div
                  key={qIndex}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-3"
                >
                  <div className="font-bold text-white text-sm">
                    {qIndex + 1}. {q.question}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIndex) => (
                      <button
                        key={optIndex}
                        onClick={() =>
                          !listeningSubmitted &&
                          setListeningAnswers((prev) => ({ ...prev, [qIndex]: optIndex }))
                        }
                        className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                          listeningSubmitted
                            ? optIndex === q.correctIndex
                              ? "bg-emerald-600/30 border-emerald-500 text-white font-bold"
                              : "bg-slate-900 border-slate-800 text-slate-500"
                            : selectedOpt === optIndex
                            ? "bg-amber-500/20 border-amber-500 text-amber-300 font-bold"
                            : "bg-slate-900/80 border-slate-700 text-slate-300"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            {!listeningSubmitted ? (
              <button
                onClick={() => {
                  setListeningSubmitted(true);
                  onAddXp(20);
                }}
                disabled={Object.keys(listeningAnswers).length === 0}
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-md cursor-pointer"
              >
                Submit Listening Answers
              </button>
            ) : (
              <button
                onClick={() => {
                  setListeningSubmitted(false);
                  setListeningAnswers({});
                }}
                className="w-full py-3 rounded-2xl bg-slate-800 text-amber-400 border border-slate-700 font-bold text-xs cursor-pointer"
              >
                Reset Listening Test
              </button>
            )}
          </div>
        </div>
      )}

      {/* MODULE 3: SCHREIBEN (WRITING + AI CEFR EVALUATION) */}
      {activeModule === "schreiben" && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base sm:text-lg">
              Teil 3: Schriftlicher Ausdruck (Writing Assignment)
            </h3>
            <span className="text-xs text-amber-400 font-bold">
              Min. {selectedMock.sections.writing.minWords} Words
            </span>
          </div>

          {/* Prompt */}
          <div className="bg-slate-850 border border-slate-700 rounded-2xl p-4 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Aufgabe (Writing Prompt):
            </span>
            <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
              {selectedMock.sections.writing.prompt}
            </p>
            <p className="text-xs text-slate-400 font-sans border-t border-slate-700/60 pt-2">
              اردو ہدایت: {selectedMock.sections.writing.promptUrdu}
            </p>
          </div>

          {/* Writing Editor */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Write your German text below:</span>
              <span>
                Word count:{" "}
                <strong className="text-amber-400">
                  {writingEssay.trim() ? writingEssay.trim().split(/\s+/).length : 0}
                </strong>
              </span>
            </div>

            <textarea
              rows={8}
              value={writingEssay}
              onChange={(e) => setWritingEssay(e.target.value)}
              placeholder="Sehr geehrte Damen und Herren, ..."
              className="w-full bg-slate-800/90 text-white placeholder:text-slate-500 border border-slate-700 rounded-2xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-sans leading-relaxed"
            />
          </div>

          <button
            onClick={handleEvaluateEssay}
            disabled={evaluatingEssay || !writingEssay.trim()}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {evaluatingEssay ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI Goethe Examiner is evaluating your essay...</span>
              </>
            ) : (
              <>
                <Award className="w-4 h-4" />
                <span>Submit & Grade with AI Examiner (امتحانی جانچ)</span>
              </>
            )}
          </button>

          {/* Detailed CEFR AI Evaluation Card */}
          {essayResult && (
            <div className="bg-slate-850 border border-amber-500/40 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    CEFR Performance Grade
                  </span>
                  <div className="text-2xl sm:text-3xl font-black text-amber-400">
                    {essayResult.scorePercent}% ({essayResult.scorePercent >= 60 ? "BESTANDEN / PASSED 🎉" : "NICHT BESTANDEN"})
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                    Assessed Level: {essayResult.cefrLevelAchieved}
                  </span>
                </div>
              </div>

              {/* Urdu Feedback */}
              <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-3.5 space-y-1">
                <span className="text-xs font-bold text-amber-400 block">
                  اردو میں تفصیلی رپورٹ (Examiner Feedback):
                </span>
                <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                  {essayResult.examinerFeedbackUrdu}
                </p>
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-3">
                  <span className="font-bold text-emerald-400 block mb-1">
                    ✅ Strengths (مضبوط نکات):
                  </span>
                  <ul className="space-y-1 text-slate-300">
                    {essayResult.strengths.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-rose-950/30 border border-rose-500/30 rounded-2xl p-3">
                  <span className="font-bold text-rose-400 block mb-1">
                    ⚠️ Areas for Improvement (اصلاح):
                  </span>
                  <ul className="space-y-1 text-slate-300">
                    {essayResult.improvements.map((im, i) => (
                      <li key={i}>• {im}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sample Model Answer */}
              {essayResult.sampleModelAnswer && (
                <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 space-y-1">
                  <span className="text-xs font-bold text-amber-400 block">
                    🌟 Exemplary Model Answer (بہترین نمونہ):
                  </span>
                  <p className="text-xs text-slate-200 italic leading-relaxed">
                    "{essayResult.sampleModelAnswer}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODULE 4: SPRECHEN (SPEAKING DRILL & MOCK) */}
      {activeModule === "sprechen" && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base sm:text-lg">
              Teil 4: Mündliche Prüfung (Speaking Exam Practice)
            </h3>
            <span className="text-xs text-amber-400 font-bold">
              Level: {selectedMock.level}
            </span>
          </div>

          <div className="bg-slate-850 border border-slate-700 rounded-2xl p-4 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Speaking Topic (موضوع):
            </span>
            <p className="text-sm text-slate-200 font-bold">
              {selectedMock.sections.speaking.prompt}
            </p>
            <p className="text-xs text-slate-400 font-sans">
              {selectedMock.sections.speaking.promptUrdu}
            </p>
          </div>

          {/* Talking Points */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Recommended Talking Points (اہم جملے اور فقرے):
            </span>
            <div className="space-y-2">
              {selectedMock.sections.speaking.talkingPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                >
                  <span className="text-sm font-semibold text-white">{point}</span>
                  <button
                    onClick={() => handlePlayAudio(point)}
                    className="p-2 rounded-xl bg-slate-700 hover:bg-slate-650 text-amber-400 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
