import React from "react";
import {
  X,
  Flame,
  Sparkles,
  Award,
  Trophy,
  CheckCircle2,
  Calendar,
  Zap,
  Target,
} from "lucide-react";
import { UserProfile, GamificationBadge } from "../types";

interface GamificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
}

const ALL_BADGES: GamificationBadge[] = [
  {
    id: "first_words",
    name: "A1 Pioneer",
    nameUrdu: "پہلا قدم",
    description: "Master your first 10 German vocabulary words",
    icon: "🌱",
    unlockedAt: "2026-08-15",
  },
  {
    id: "perfect_accent",
    name: "Native Accent Master",
    nameUrdu: "عمدہ تلفظ",
    description: "Score above 85% in pronunciation acoustic analysis",
    icon: "🎙️",
    unlockedAt: "2026-08-15",
  },
  {
    id: "grammar_guru",
    name: "Akkusativ & Dativ Hero",
    nameUrdu: "گرامر چیمپئن",
    description: "Complete 5 German grammar quizzes with full marks",
    icon: "👑",
  },
  {
    id: "arena_master",
    name: "Airport & Visa Speaker",
    nameUrdu: "مکالمہ ماسٹر",
    description: "Complete all 6 real-world conversational simulations",
    icon: "✈️",
  },
  {
    id: "exam_ready",
    name: "Goethe Certified Ready",
    nameUrdu: "امتحان کے لیے تیار",
    description: "Pass a full A1 or B1 mock test simulation",
    icon: "🇩🇪",
  },
  {
    id: "polyglot_star",
    name: "Urdu-Punjabi Polyglot",
    nameUrdu: "کثیر اللسانی ماہر",
    description: "Translate 25 sentences with deep linguistic breakdown",
    icon: "🌟",
  },
];

export const GamificationModal: React.FC<GamificationModalProps> = ({
  isOpen,
  onClose,
  userProfile,
}) => {
  if (!isOpen) return null;

  const nextLevelXp = 500;
  const currentLevelProgress = (userProfile.xp % nextLevelXp) / nextLevelXp;
  const calculatedLevel = Math.floor(userProfile.xp / nextLevelXp) + 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-5 sm:space-y-6 relative">
        {/* Glow Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600" />

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h2 className="text-lg sm:text-xl font-black text-white">
              Learning Stats & Milestones
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Level & XP Banner */}
        <div className="bg-gradient-to-br from-amber-500/15 via-rose-500/10 to-slate-800/60 border border-amber-500/30 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Current Learner Rank
              </span>
              <div className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <span>Tier {calculatedLevel} Scholar</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold">
                  {userProfile.level}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1 text-amber-400 font-black text-xl">
                <Sparkles className="w-5 h-5" />
                <span>{userProfile.xp} XP</span>
              </div>
              <span className="text-[11px] text-slate-400">Total Points</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Next Rank Progress</span>
              <span>{Math.round(currentLevelProgress * 100)}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(10, currentLevelProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Daily Streak & Goals */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-850 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-orange-500/20 text-orange-400">
              <Flame className="w-6 h-6 fill-orange-500" />
            </div>
            <div>
              <div className="text-xl font-black text-white">{userProfile.streak} Days</div>
              <div className="text-[11px] text-slate-400 font-sans">مسلسل سیکھنے کا تسلسل</div>
            </div>
          </div>

          <div className="bg-slate-850 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-black text-white">
                {userProfile.todayMinutes ?? 0}/{userProfile.dailyGoalMinutes ?? 15} min
              </div>
              <div className="text-[11px] text-slate-400 font-sans">
                روزانہ کا ہدف ({Math.min(100, Math.round(((userProfile.todayMinutes ?? 0) / Math.max(1, userProfile.dailyGoalMinutes ?? 15)) * 100))}% مکمل)
              </div>
            </div>
          </div>
        </div>

        {/* Badges Collection */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Earned Badges & Achievements:
            </span>
            <span className="text-xs text-amber-400 font-bold">2 / 6 Unlocked</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {ALL_BADGES.map((b) => {
              const isUnlocked = !!b.unlockedAt;
              return (
                <div
                  key={b.id}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    isUnlocked
                      ? "bg-slate-800/90 border-amber-500/40 text-white shadow-md"
                      : "bg-slate-900/60 border-slate-800 text-slate-500 opacity-60"
                  }`}
                >
                  <div className="text-2xl mb-1">{b.icon}</div>
                  <div className="text-xs font-bold truncate">{b.name}</div>
                  <div className="text-[10px] text-slate-400 font-sans">{b.nameUrdu}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs transition-all cursor-pointer"
        >
          Close & Continue Learning (سیکھنا جاری رکھیں)
        </button>
      </div>
    </div>
  );
};
