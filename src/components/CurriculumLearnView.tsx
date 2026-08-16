import React, { useState } from "react";
import {
  BookOpen,
  Volume2,
  Headphones,
  FileCode,
  Mic,
  MessageSquare,
  Award,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Lock,
  Play,
  RotateCcw,
} from "lucide-react";
import { CurriculumLesson, CEFRLevel, UserProfile } from "../types";
import { CURRICULUM_LESSONS } from "../data/curriculumData";
import { speechService } from "../services/speech";
import { PronunciationTrainer } from "./PronunciationTrainer";

interface CurriculumLearnViewProps {
  userProfile: UserProfile;
  onAddXp: (amount: number) => void;
  slowAudio: boolean;
}

export const CurriculumLearnView: React.FC<CurriculumLearnViewProps> = ({
  userProfile,
  onAddXp,
  slowAudio,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>("A1");
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  // Active quiz state
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const activeLesson = CURRICULUM_LESSONS.find((l) => l.id === activeLessonId) || null;
  const activeStep = activeLesson ? activeLesson.steps[activeStepIndex] : null;

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, { rate: slowAudio ? 0.75 : 1.0 });
  };

  const handleStartLesson = (lesson: CurriculumLesson) => {
    setActiveLessonId(lesson.id);
    setActiveStepIndex(0);
    setQuizSubmitted(false);
    setSelectedQuizAnswers({});
  };

  const handleNextStep = () => {
    if (!activeLesson) return;
    if (activeStepIndex < activeLesson.steps.length - 1) {
      setActiveStepIndex((prev) => prev + 1);
      setQuizSubmitted(false);
    } else {
      // Lesson complete!
      onAddXp(activeLesson.xpReward);
      setActiveLessonId(null);
    }
  };

  const stepIcons: Record<string, any> = {
    vocabulary: BookOpen,
    pronunciation: Volume2,
    listening: Headphones,
    grammar: FileCode,
    speaking: Mic,
    conversation: MessageSquare,
    quiz: Award,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fadeIn">
      {/* If No Lesson Selected: Show Level Tracks & Units */}
      {!activeLesson ? (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950/30 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>7-Step Mastery Curriculum</span>
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Beginner to Advanced (A1 - C2)
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Structured German Learning Pathway 📚
              </h1>

              <p className="text-sm text-slate-300 max-w-2xl font-urdu leading-relaxed">
                ہر سبق 7 مکمل مراحل پر مشتمل ہے: الفاظ، تلفظ، سماعت، گرائمر، بولنا، مکالمہ اور کوئز۔
              </p>
            </div>

            {/* CEFR Level Selector Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-850 p-1.5 rounded-2xl border border-slate-800 shrink-0">
              {(["A1", "A2", "B1", "B2", "C1", "C2"] as CEFRLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedLevel === lvl
                      ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Lessons Grid for Selected Level */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                Level {selectedLevel} Lessons & Modules
              </h2>
              <span className="text-xs text-slate-400">
                {CURRICULUM_LESSONS.filter((l) => l.level === selectedLevel).length} units available
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CURRICULUM_LESSONS.filter((l) => l.level === selectedLevel).map((lesson) => (
                <div
                  key={lesson.id}
                  className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all shadow-xl space-y-4 flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        Unit {lesson.unitNumber} • {lesson.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        ⏱️ {lesson.durationMinutes} mins • +{lesson.xpReward} XP
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {lesson.title}
                    </h3>
                    <div className="text-xs text-amber-400/90 font-urdu">{lesson.titleUrdu}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{lesson.summary}</p>
                  </div>

                  {/* 7 step pill indicators */}
                  <div className="space-y-3 pt-2 border-t border-slate-800">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      7 Steps Included:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {lesson.steps.map((s, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-850 text-slate-300 border border-slate-750"
                        >
                          {i + 1}. {s.type}
                        </span>
                      ))}
                    </div>

                    <button
                      id={`btn-start-unit-${lesson.unitNumber}`}
                      onClick={() => handleStartLesson(lesson)}
                      className="w-full mt-2 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-slate-950" />
                      <span>Start Lesson</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Active Lesson Step-by-Step Flow */
        <div className="space-y-6">
          {/* Top Bar with back button and 7 step pills */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <button
                onClick={() => setActiveLessonId(null)}
                className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Exit to Curriculum List</span>
              </button>

              <div className="text-xs font-bold text-amber-400">
                Unit {activeLesson.unitNumber}: {activeLesson.title}
              </div>
            </div>

            {/* Steps Progress Row */}
            <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
              {activeLesson.steps.map((st, idx) => {
                const IconComponent = stepIcons[st.type] || BookOpen;
                const isActive = idx === activeStepIndex;
                const isPassed = idx < activeStepIndex;

                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20"
                        : isPassed
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-slate-850 text-slate-400 hover:text-white"
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>
                      {idx + 1}. {st.type}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Content Container */}
          {activeStep && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
              {/* Step Header */}
              <div className="space-y-1 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300">
                    Step {activeStepIndex + 1} of {activeLesson.steps.length}: {activeStep.type}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{activeStep.title}</h3>
                <div className="text-xs sm:text-sm text-slate-300 font-urdu">{activeStep.titleUrdu}</div>
                <p className="text-xs text-slate-400">{activeStep.description}</p>
              </div>

              {/* STEP 1: VOCABULARY */}
              {activeStep.type === "vocabulary" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(activeStep.content as any[]).map((v, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-2 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-base font-bold text-white">{v.german}</div>
                        <button
                          onClick={() => handlePlayAudio(v.german)}
                          className="p-1.5 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-emerald-400 font-urdu">{v.urdu}</div>
                      <div className="text-xs text-slate-300">{v.english}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{v.phonetics}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 2: PRONUNCIATION */}
              {activeStep.type === "pronunciation" && (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-3">
                    <div className="text-xs font-bold text-amber-400 uppercase">Target Sound:</div>
                    <div className="text-3xl font-black text-white">{activeStep.content.sound}</div>
                    <p className="text-xs text-slate-300 font-urdu leading-relaxed">
                      {activeStep.content.guideUrdu}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {activeStep.content.guideEnglish}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-400 uppercase">Practice Words:</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {activeStep.content.practiceWords?.map((w: string, i: number) => (
                        <button
                          key={i}
                          onClick={() => handlePlayAudio(w)}
                          className="p-3 rounded-xl bg-slate-850 hover:bg-slate-800 border border-slate-750 flex items-center justify-between text-xs font-bold text-white cursor-pointer"
                        >
                          <span>{w}</span>
                          <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: LISTENING */}
              {activeStep.type === "listening" && (
                <div className="space-y-3">
                  {activeStep.content.dialogueLines?.map((line: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-400">{line.speaker}:</span>
                        <button
                          onClick={() => handlePlayAudio(line.german)}
                          className="p-1 rounded-lg text-amber-300 hover:bg-amber-500/20"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-sm font-bold text-white">{line.german}</div>
                      <div className="text-xs text-emerald-400 font-urdu">{line.urdu}</div>
                      <div className="text-xs text-slate-300">{line.english}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 4: GRAMMAR */}
              {activeStep.type === "grammar" && (
                <div className="space-y-4">
                  {activeStep.content.table && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-800 text-amber-300">
                            {activeStep.content.table[0].map((h: string, i: number) => (
                              <th key={i} className="p-3 border border-slate-700 font-bold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {activeStep.content.table.slice(1).map((row: string[], rIdx: number) => (
                            <tr key={rIdx} className="border-b border-slate-800 hover:bg-slate-850">
                              {row.map((cell: string, cIdx: number) => (
                                <td key={cIdx} className="p-3 border border-slate-800 text-slate-200">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeStep.content.goldenRule && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-bold">
                      💡 Golden Rule: {activeStep.content.goldenRule}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: SPEAKING */}
              {activeStep.type === "speaking" && (
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 space-y-3 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase">Say this aloud:</div>
                    <div className="text-xl sm:text-2xl font-black text-white">
                      {activeStep.content.promptGerman}
                    </div>
                    <div className="text-sm text-emerald-400 font-urdu">
                      {activeStep.content.promptUrdu}
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      {activeStep.content.phonetics}
                    </div>

                    <button
                      onClick={() => handlePlayAudio(activeStep.content.promptGerman)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-bold mt-2"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Hear Native Speaker</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 6: CONVERSATION */}
              {activeStep.type === "conversation" && (
                <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-400">Tutor Greeting:</div>
                    <div className="text-base font-bold text-white">{activeStep.content.initialGreeting}</div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-xs font-bold text-emerald-400">Suggested Your Reply:</div>
                    <div className="text-sm text-slate-200">{activeStep.content.suggestedResponse}</div>
                  </div>
                </div>
              )}

              {/* STEP 7: QUIZ */}
              {activeStep.type === "quiz" && (
                <div className="space-y-4">
                  {(activeStep.content as any[]).map((q, qIdx) => (
                    <div key={qIdx} className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-3">
                      <div className="text-sm font-bold text-white">{q.question}</div>
                      <div className="text-xs text-slate-300 font-urdu">{q.questionUrdu}</div>

                      <div className="space-y-2">
                        {q.options.map((opt: string, oIdx: number) => {
                          const isSelected = selectedQuizAnswers[qIdx] === oIdx;
                          const isCorrect = oIdx === q.correctIndex;

                          let style = "bg-slate-900 border-slate-750 text-slate-300";
                          if (quizSubmitted) {
                            if (isCorrect) style = "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-bold";
                            else if (isSelected && !isCorrect) style = "bg-rose-500/20 border-rose-500/60 text-rose-300";
                          } else if (isSelected) {
                            style = "bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold";
                          }

                          return (
                            <button
                              key={oIdx}
                              disabled={quizSubmitted}
                              onClick={() => setSelectedQuizAnswers({ ...selectedQuizAnswers, [qIdx]: oIdx })}
                              className={`w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${style}`}
                            >
                              <span>{opt}</span>
                              {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="p-3 bg-slate-900 rounded-xl text-xs text-slate-300 border border-slate-800">
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}

                  <div className="flex justify-end pt-2">
                    {!quizSubmitted && (
                      <button
                        onClick={() => {
                          setQuizSubmitted(true);
                          onAddXp(25);
                        }}
                        className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                      >
                        Submit Quiz
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Bottom Next Step Button */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => prev - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-30 text-xs font-bold text-slate-300"
                >
                  Previous Step
                </button>

                <button
                  onClick={handleNextStep}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer shadow-lg shadow-amber-500/20 transition-all"
                >
                  <span>{activeStepIndex < activeLesson.steps.length - 1 ? "Next Step" : "Complete Lesson (+XP)"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
