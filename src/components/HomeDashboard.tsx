import React from "react";
import {
  Sparkles,
  Flame,
  Zap,
  Target,
  Clock,
  Compass,
  ArrowRight,
  TrendingUp,
  Brain,
  MessageSquare,
  BookOpen,
  Headphones,
  Mic,
  AlertCircle,
  CheckCircle2,
  Play,
  RotateCcw,
  Youtube,
  FileText,
  Award,
  ChevronRight,
} from "lucide-react";
import { UserProfile, CEFRLevel } from "../types";
import { NavTab } from "./Navbar";

interface HomeDashboardProps {
  userProfile: UserProfile;
  onNavigate: (tab: NavTab) => void;
  onOpenPlacementTest: () => void;
  onOpenGamification: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  userProfile,
  onNavigate,
  onOpenPlacementTest,
  onOpenGamification,
}) => {
  const dailyGoal = userProfile.dailyGoalMinutes || 15;
  const todayMins = userProfile.todayMinutes || 8;
  const progressPct = Math.min(100, Math.round((todayMins / dailyGoal) * 100));

  // Language profile breakdown
  const skillsBreakdown = [
    { skill: "Vocabulary", score: 82, color: "bg-emerald-500", text: "text-emerald-400" },
    { skill: "Listening", score: 74, color: "bg-cyan-500", text: "text-cyan-400" },
    { skill: "Grammar", score: 61, color: "bg-indigo-500", text: "text-indigo-400" },
    { skill: "Pronunciation", score: 65, color: "bg-amber-500", text: "text-amber-400" },
    { skill: "Writing", score: 71, color: "bg-purple-500", text: "text-purple-400" },
    { skill: "Speaking", score: 53, color: "bg-rose-500", text: "text-rose-400", isWeakest: true },
  ];

  const dailyMissions = [
    {
      id: "m1",
      icon: "🎯",
      title: "Review 15 Vocabulary Words",
      titleUrdu: "15 الفاظ کی دہرائی کریں",
      xp: "+30 XP",
      completed: true,
      actionTab: "spaced" as NavTab,
    },
    {
      id: "m2",
      icon: "🗣️",
      title: "5-Minute AI Spoken Conversation",
      titleUrdu: "5 منٹ جرمن میں آواز کے ذریعے گفتگو",
      xp: "+50 XP",
      completed: false,
      actionTab: "scenarios" as NavTab,
    },
    {
      id: "m3",
      icon: "🎧",
      title: "Listen to Daily Audio Scenario",
      titleUrdu: "روزمرہ گفتگو کی سماعت",
      xp: "+25 XP",
      completed: false,
      actionTab: "learn" as NavTab,
    },
    {
      id: "m4",
      icon: "📖",
      title: "Clear 3 Errors in Error Notebook",
      titleUrdu: "اپنی ماضی کی 3 غلطیوں کی تصحیح کریں",
      xp: "+40 XP",
      completed: false,
      actionTab: "errors" as NavTab,
    },
  ];

  const realWorldChallenges = [
    { id: "c1", title: "Order a Coffee at a Café", desc: "Use accusative 'einen Kaffee mit Milch'", icon: "☕", tab: "scenarios" as NavTab, level: "A1" },
    { id: "c2", title: "Introduce Yourself & Origin", desc: "Tell your name, city, and profession in German", icon: "👋", tab: "tutor" as NavTab, level: "A1" },
    { id: "c3", title: "Ask for Directions to the Train", desc: "Find Gleis 4 at the Hauptbahnhof", icon: "🚆", tab: "scenarios" as NavTab, level: "A2" },
    { id: "c4", title: "Job Interview Elevator Pitch", desc: "Explain your experience and skills in formal German", icon: "💼", tab: "tutor" as NavTab, level: "B1" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-fadeIn">
      {/* 1. Header Greeting & Goal Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Main Welcome Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Language Engine Active</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                Target: German via {userProfile.nativeLanguage || "Urdu"}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Level: {userProfile.level}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Guten Tag, {userProfile.name || "German Learner"}! 👋
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-urdu">
              آج کا مقصد: روزمرہ گفتگو اور بولنے کی مشق کریں۔ آپ کا ذاتی اے آئی ٹیوٹر حاضر ہے۔
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-amber-400 font-extrabold text-sm">
                <Flame className="w-4 h-4 fill-amber-400" />
                <span>{userProfile.streak} Day Streak</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 font-extrabold text-sm">
                <Zap className="w-4 h-4 fill-emerald-400" />
                <span>{userProfile.xp} XP</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-home-start-lesson"
                onClick={() => onNavigate("learn")}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Start Today's Lesson</span>
              </button>
              <button
                id="btn-home-placement-test"
                onClick={onOpenPlacementTest}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>Level Assessment</span>
              </button>
            </div>
          </div>
        </div>

        {/* Daily Goal & Practice Progress Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Daily Learning Goal</h3>
                  <p className="text-[11px] text-slate-400 font-urdu">آج کا روزانہ ہدف</p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-400">{progressPct}%</span>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700/80">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex justify-between text-xs text-slate-300 font-medium">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{todayMins} mins done</span>
              </span>
              <span className="text-slate-400 font-mono">Goal: {dailyGoal} mins</span>
            </div>

            {/* Micro Breakdown stats */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <div className="bg-slate-850 p-2.5 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Spoken Minutes</div>
                <div className="text-sm font-extrabold text-rose-400 flex items-center gap-1">
                  <Mic className="w-3.5 h-3.5" />
                  <span>3 mins</span>
                </div>
              </div>
              <div className="bg-slate-850 p-2.5 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Words Practiced</div>
                <div className="text-sm font-extrabold text-emerald-400 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>18 words</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenGamification}
            className="mt-4 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>View Badges & Stats</span>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
          </button>
        </div>
      </div>

      {/* 2. Adaptive AI Recommendation Banner */}
      <div className="bg-gradient-to-r from-rose-950/40 via-slate-900 to-amber-950/30 border border-rose-500/30 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 shrink-0 mt-0.5">
            <Brain className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40">
                AI Personalization Insight
              </span>
              <span className="text-xs text-slate-400">Calculated from recent speaking exercises</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white">
              Your biggest weakness is <span className="text-rose-400 underline decoration-rose-500/60">Speaking & Spoken Fluency (53%)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-urdu">
              تجویز: آج 10 منٹ اے آئی آواز کے ساتھ گفتگو کریں۔ اس سے آپ کی روانی میں فوری اضافہ ہوگا۔
            </p>
          </div>
        </div>

        <button
          id="btn-home-practice-weakness"
          onClick={() => onNavigate("scenarios")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs sm:text-sm shrink-0 shadow-lg shadow-rose-500/20 transition-all cursor-pointer"
        >
          <Mic className="w-4 h-4" />
          <span>Practice 10-Min Conversation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Two Column Grid: Language Profile Breakdown & Daily AI Missions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Overall Language Profile Strengths */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Language Profile Strengths</h3>
                <p className="text-xs text-slate-400 font-urdu">مہارتوں کی تفصیلی صورتحال</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-extrabold text-amber-400">Overall: 68%</div>
              <div className="text-[10px] text-slate-400">CEFR {userProfile.level} Active</div>
            </div>
          </div>

          <div className="space-y-3.5 pt-2">
            {skillsBreakdown.map((item) => (
              <div key={item.skill} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    {item.skill}
                    {item.isWeakest && (
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        Needs Focus
                      </span>
                    )}
                  </span>
                  <span className={`font-mono font-bold ${item.text}`}>{item.score}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className={`${item.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-slate-850 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-3">
            <span className="font-urdu text-[11px] text-slate-400 leading-relaxed">
              ہر روز کے سیشن سے یہ گراف خودکار طور پر بہتر ہوتا ہے۔
            </span>
            <button
              onClick={() => onNavigate("learn")}
              className="text-amber-400 hover:text-amber-300 font-bold text-xs shrink-0 flex items-center gap-1 cursor-pointer"
            >
              <span>View Curriculum</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Today's Daily AI Missions */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Daily AI Missions</h3>
                  <p className="text-xs text-slate-400 font-urdu">آج کے اہم ٹاسک</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400">1 of 4 completed</span>
            </div>

            <div className="space-y-2.5 mt-4">
              {dailyMissions.map((m) => (
                <div
                  key={m.id}
                  onClick={() => onNavigate(m.actionTab)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    m.completed
                      ? "bg-slate-850/60 border-slate-800 opacity-75"
                      : "bg-slate-850 hover:bg-slate-800 border-slate-750 hover:border-amber-500/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{m.icon}</span>
                    <div>
                      <div className={`text-xs font-bold ${m.completed ? "line-through text-slate-400" : "text-white"}`}>
                        {m.title}
                      </div>
                      <div className="text-[11px] text-slate-400 font-urdu">{m.titleUrdu}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold text-amber-400 font-mono">{m.xp}</span>
                    {m.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Reset in 14h 22m</span>
            <span className="text-amber-400 font-bold">Complete all for +100 Bonus XP</span>
          </div>
        </div>
      </div>

      {/* 4. Feature Quick Launcher Bento Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Smart Learning Tools</h3>
            <p className="text-xs text-slate-400 font-urdu">جدید اے آئی زبان کے اوزار</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Spaced Repetition Flashcards */}
          <div
            id="card-home-spaced-rep"
            onClick={() => onNavigate("spaced")}
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-850 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer hover:-translate-y-1 shadow-lg group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <RotateCcw className="w-5 h-5 group-hover:rotate-45 transition-transform" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                Smart Spaced Repetition
              </h4>
              <p className="text-[11px] text-slate-400 font-urdu">الفاظ کا سمارٹ میموری سسٹم</p>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed">
              AI calculates when each word will be forgotten (e.g. Haus 92%, sprechen 38%).
            </div>
            <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 pt-1">
              <span>5 Words Due Today</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>

          {/* AI Error Notebook */}
          <div
            id="card-home-error-notebook"
            onClick={() => onNavigate("errors")}
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-850 border border-slate-800 hover:border-rose-500/40 transition-all cursor-pointer hover:-translate-y-1 shadow-lg group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-rose-300 transition-colors">
                AI Error Notebook
              </h4>
              <p className="text-[11px] text-slate-400 font-urdu">غلطیوں کی ذاتی نوٹ بک</p>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed">
              Auto-logs your grammar and pronunciation mistakes and creates personalized quizzes.
            </div>
            <div className="text-[11px] font-bold text-rose-400 flex items-center gap-1 pt-1">
              <span>Practice Past Mistakes</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>

          {/* Learn from YouTube & Docs */}
          <div
            id="card-home-media-learn"
            onClick={() => onNavigate("media")}
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-850 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer hover:-translate-y-1 shadow-lg group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
              <Youtube className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                YouTube & Document AI
              </h4>
              <p className="text-[11px] text-slate-400 font-urdu">یوٹیوب اور مضامین سے سیکھیں</p>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed">
              Paste any German YouTube clip or book page to extract vocab, grammar rules, and quizzes.
            </div>
            <div className="text-[11px] font-bold text-cyan-400 flex items-center gap-1 pt-1">
              <span>Analyze Media / Article</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>

          {/* Roleplay & Voice Scenarios */}
          <div
            id="card-home-roleplay-scenarios"
            onClick={() => onNavigate("scenarios")}
            className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-850 border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer hover:-translate-y-1 shadow-lg group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                Real-World Role-Play
              </h4>
              <p className="text-[11px] text-slate-400 font-urdu">حقیقی حالات میں گفتگو</p>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed">
              Airport, Café, DB Train, Job Interview, Doctor clinic simulations with instant 4D voice feedback.
            </div>
            <div className="text-[11px] font-bold text-amber-400 flex items-center gap-1 pt-1">
              <span>Enter Speaking Arena</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Real-World Practical Missions */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white">Real-World Practical Challenges</h3>
              <p className="text-xs text-slate-400 font-urdu">حقیقی زندگی کے عملی چیلنجز</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {realWorldChallenges.map((c) => (
            <div
              key={c.id}
              onClick={() => onNavigate(c.tab)}
              className="p-4 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-750 hover:border-amber-500/40 transition-all cursor-pointer space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{c.icon}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-amber-300 border border-slate-700">
                  {c.level}
                </span>
              </div>
              <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">
                {c.title}
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
