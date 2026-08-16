import React, { useState } from "react";
import {
  X,
  Award,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Brain,
  TrendingUp,
  RotateCcw,
} from "lucide-react";
import { CEFRLevel, UserProfile } from "../types";
import { PLACEMENT_TEST_QUESTIONS } from "../data/placementTestData";
import { requestPlacementTestEvaluation } from "../services/api";

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateLevel: (level: CEFRLevel) => void;
  onAddXp: (amount: number) => void;
}

export const PlacementTestModal: React.FC<PlacementTestModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateLevel,
  onAddXp,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<any>(null);

  if (!isOpen) return null;

  const currentQ = PLACEMENT_TEST_QUESTIONS[currentIdx];
  const progressPct = Math.round(((currentIdx + 1) / PLACEMENT_TEST_QUESTIONS.length) * 100);

  const handleSelectOption = (optIndex: number) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQ.id]: optIndex });
  };

  const handleNext = async () => {
    if (currentIdx < PLACEMENT_TEST_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Complete test & evaluate
      setIsEvaluating(true);
      const answerPayload = PLACEMENT_TEST_QUESTIONS.map((q) => {
        const userChoice = selectedAnswers[q.id] ?? -1;
        return {
          questionId: q.id,
          level: q.level,
          questionGerman: q.questionGerman,
          userChoice: q.options[userChoice] || "No answer",
          correctAnswer: q.options[q.correctIndex],
          isCorrect: userChoice === q.correctIndex,
        };
      });

      try {
        const res = await requestPlacementTestEvaluation(answerPayload, PLACEMENT_TEST_QUESTIONS.length);
        setEvaluationResult(res);
        onAddXp(100);
      } catch (e) {
        console.error("Evaluation error:", e);
        // Fallback calculation
        const correctCount = answerPayload.filter((a) => a.isCorrect).length;
        let estimatedLevel: CEFRLevel = "A1";
        if (correctCount >= 8) estimatedLevel = "B2";
        else if (correctCount >= 6) estimatedLevel = "B1";
        else if (correctCount >= 4) estimatedLevel = "A2";

        setEvaluationResult({
          recommendedLevel: estimatedLevel,
          scorePercentage: Math.round((correctCount / PLACEMENT_TEST_QUESTIONS.length) * 100),
          estimatedProficiency: `${estimatedLevel} Proficiency`,
          strengths: ["Basic Vocabulary", "Sentence Fundamentals"],
          areasToImprove: ["Complex Subordinate Clauses", "Modal Passive"],
          personalizedPlanUrdu: `آپ کی کارکردگی کے مطابق آپ کا موزوں لیول ${estimatedLevel} ہے۔ ہماری تجویز ہے کہ آپ روزانہ 15 منٹ مشق کریں۔`,
          personalizedPlanEnglish: `Based on your test results, your optimal starting level is ${estimatedLevel}.`,
        });
      } finally {
        setIsEvaluating(false);
      }
    }
  };

  const handleApplyResult = () => {
    if (evaluationResult?.recommendedLevel) {
      onUpdateLevel(evaluationResult.recommendedLevel as CEFRLevel);
    }
    onClose();
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setEvaluationResult(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">CEFR German Placement Assessment</h3>
              <p className="text-xs text-slate-400 font-urdu">جرمن زبان کی سطح جانچنے کا ٹیسٹ</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Evaluation In Progress */}
        {isEvaluating ? (
          <div className="py-20 text-center space-y-4">
            <Sparkles className="w-10 h-10 text-amber-400 animate-spin mx-auto" />
            <h4 className="text-lg font-bold text-white">Evaluating Language Profile...</h4>
            <p className="text-xs text-slate-400 font-urdu">
              اے آئی آپ کے جوابات کا تجزیہ کر کے موزوں لیول اور لرننگ پلان تیار کر رہا ہے...
            </p>
          </div>
        ) : evaluationResult ? (
          /* Result Screen */
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-sm font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Assessment Completed (+100 XP)</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Recommended Level: <span className="text-amber-400">{evaluationResult.recommendedLevel}</span>
              </h3>
              <div className="text-xs text-slate-400 font-mono">
                Accuracy Score: {evaluationResult.scorePercentage}%
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                <div className="text-xs font-bold text-emerald-400">Identified Strengths:</div>
                <div className="text-xs text-slate-300">
                  {evaluationResult.strengths?.join(", ") || "Foundational Grammar"}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-1">
                <div className="text-xs font-bold text-amber-400">Focus Areas:</div>
                <div className="text-xs text-slate-300">
                  {evaluationResult.areasToImprove?.join(", ") || "Advanced subordinate clauses"}
                </div>
              </div>
            </div>

            {/* Personalized Plan */}
            <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <Brain className="w-4 h-4" />
                <span>Personalized Learning Recommendation</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-urdu">
                {evaluationResult.personalizedPlanUrdu}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {evaluationResult.personalizedPlanEnglish}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleRestart}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Test</span>
              </button>

              <button
                onClick={handleApplyResult}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20"
              >
                Set My Profile to {evaluationResult.recommendedLevel} & Start
              </button>
            </div>
          </div>
        ) : (
          /* Active Question Flow */
          <div className="space-y-6">
            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-semibold">
                <span>
                  Question {currentIdx + 1} of {PLACEMENT_TEST_QUESTIONS.length}
                </span>
                <span className="text-amber-400 font-bold">Target CEFR: {currentQ.level}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Question Box */}
            <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 space-y-2">
              <div className="text-lg sm:text-xl font-bold text-white">
                {currentQ.questionGerman}
              </div>
              <div className="text-xs text-slate-300 font-urdu">{currentQ.questionUrdu}</div>
              <div className="text-xs text-slate-400">{currentQ.questionEnglish}</div>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedAnswers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-amber-500/20 border-amber-500 text-amber-300"
                        : "bg-slate-850 hover:bg-slate-800 border-slate-750 text-slate-200"
                    }`}
                  >
                    <span>{opt}</span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected
                          ? "border-amber-400 bg-amber-400 text-slate-950"
                          : "border-slate-600"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex justify-between items-center pt-2">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((prev) => prev - 1)}
                className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-30 text-xs font-bold text-slate-300"
              >
                Back
              </button>

              <button
                disabled={selectedAnswers[currentQ.id] === undefined}
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer shadow-lg shadow-amber-500/20 transition-all"
              >
                <span>{currentIdx === PLACEMENT_TEST_QUESTIONS.length - 1 ? "Submit Assessment" : "Next Question"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
