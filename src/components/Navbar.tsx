import React, { useState } from "react";
import {
  Bot,
  Mic,
  Languages,
  BookOpen,
  Layers,
  GraduationCap,
  MessageSquare,
  Award,
  Sparkles,
  Flame,
  Volume2,
  Settings,
  Baby,
  UserCheck,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  MoreHorizontal,
  Target,
  CheckCircle2,
  Clock,
  Plus,
  Zap,
  Globe,
  Check,
  Home,
  RotateCcw,
  Youtube,
} from "lucide-react";
import { AppMode, CEFRLevel, UserProfile } from "../types";
import {
  SUPPORTED_NATIVE_LANGUAGES,
  getLanguageByCode,
  STORAGE_KEY_LANGUAGE_SET,
} from "../utils/localeDetection";

export type NavTab =
  | "home"
  | "learn"
  | "tutor"
  | "spaced"
  | "errors"
  | "media"
  | "pronunciation"
  | "translator"
  | "scenarios"
  | "grammar"
  | "vocabulary"
  | "alphabet"
  | "exams";

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  userProfile: UserProfile;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  slowAudio: boolean;
  onToggleSlowAudio: () => void;
  onOpenGamification: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  userProfile,
  onUpdateProfile,
  slowAudio,
  onToggleSlowAudio,
  onOpenGamification,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [goalPopoverOpen, setGoalPopoverOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const activeLang = getLanguageByCode(userProfile.nativeLanguage || "Urdu");

  const handleSelectLanguage = (langCode: string) => {
    onUpdateProfile({
      nativeLanguage: langCode,
      isNativeLanguageSet: true,
    });
    try {
      localStorage.setItem(STORAGE_KEY_LANGUAGE_SET, "true");
    } catch (e) {
      console.warn("Storage error:", e);
    }
    setLangMenuOpen(false);
  };

  const dailyGoalMinutes = userProfile.dailyGoalMinutes ?? 15;
  const todayMinutes = userProfile.todayMinutes ?? 0;
  const goalProgressPercent = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, dailyGoalMinutes)) * 100)
  );
  const isGoalCompleted = todayMinutes >= dailyGoalMinutes;

  const tabs: Array<{ id: NavTab; label: string; labelUrdu: string; shortLabel: string; icon: any }> = [
    { id: "home", label: "Home Dashboard", labelUrdu: "ڈیش بورڈ", shortLabel: "Home", icon: Home },
    { id: "learn", label: "7-Step Curriculum", labelUrdu: "نصاب و اسباق", shortLabel: "Curriculum", icon: BookOpen },
    { id: "tutor", label: "AI Tutor Robot", labelUrdu: "اے آئی استاد", shortLabel: "AI Tutor", icon: Bot },
    { id: "scenarios", label: "Speaking Arena", labelUrdu: "مکالمہ پریکٹس", shortLabel: "Speaking", icon: MessageSquare },
    { id: "spaced", label: "Spaced Repetition", labelUrdu: "سمارٹ فلیش کارڈز", shortLabel: "Memory", icon: RotateCcw },
    { id: "errors", label: "AI Error Notebook", labelUrdu: "غلطیوں کی نوٹ بک", shortLabel: "Errors", icon: BookOpen },
    { id: "media", label: "YouTube & Docs AI", labelUrdu: "یوٹیوب و مضامین", shortLabel: "YouTube", icon: Youtube },
    { id: "pronunciation", label: "Pronunciation Coach", labelUrdu: "تلفظ ٹرینر", shortLabel: "Pronounce", icon: Mic },
    { id: "grammar", label: "Grammar Mastery", labelUrdu: "گرامر ماسٹری", shortLabel: "Grammar", icon: GraduationCap },
    { id: "translator", label: "Multi-Lang Translator", labelUrdu: "مترجم (اردو/پنجابی)", shortLabel: "Translate", icon: Languages },
    { id: "vocabulary", label: "Smart Vocabulary", labelUrdu: "الفاظ کا خزانہ", shortLabel: "Vocab", icon: Layers },
    { id: "exams", label: "Goethe / TestDaF", labelUrdu: "امتحان کی تیاری", shortLabel: "Exams", icon: Award },
  ];

  const primaryMobileTabs: NavTab[] = ["tutor", "pronunciation", "translator", "vocabulary"];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
        {/* Top Header Bar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
            {/* Logo & Identity */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400 via-rose-600 to-black p-0.5 shadow-md shrink-0">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-sm sm:text-lg tracking-tight bg-gradient-to-r from-amber-400 via-rose-300 to-amber-200 bg-clip-text text-transparent truncate">
                    LinguaDeutsch
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                    {userProfile.mode === "kids" ? "Kids 🧸" : "Pro 🇩🇪"}
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-400 hidden sm:block truncate">
                  جرمن زبان کا ذہین اے آئی استاد (اردو • پنجابی • English)
                </p>
              </div>
            </div>

            {/* Middle: Daily Goal Progress Bar (Visible on medium+ screens) */}
            <div className="relative hidden md:flex items-center">
              <button
                id="btn-daily-goal-bar"
                onClick={() => setGoalPopoverOpen((prev) => !prev)}
                title="Click to view & customize your Daily Goal target"
                className={`group flex items-center gap-3 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                  isGoalCompleted
                    ? "bg-emerald-950/40 border-emerald-500/40 hover:border-emerald-400 shadow-sm shadow-emerald-950/50"
                    : "bg-slate-800/80 border-slate-700 hover:border-slate-600 hover:bg-slate-800"
                }`}
              >
                {/* Goal Icon */}
                <div
                  className={`p-1.5 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105 ${
                    isGoalCompleted
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-amber-500/15 text-amber-400"
                  }`}
                >
                  {isGoalCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Target className="w-4 h-4 text-amber-400" />
                  )}
                </div>

                {/* Progress Bar & Details */}
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center justify-between w-full gap-3 text-[11px]">
                    <span className="font-bold text-slate-200 flex items-center gap-1">
                      <span>Daily Goal</span>
                      {isGoalCompleted && (
                        <span className="text-[9px] font-extrabold uppercase px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          Met!
                        </span>
                      )}
                    </span>
                    <span className="font-mono font-bold text-slate-300">
                      <span className={isGoalCompleted ? "text-emerald-400 font-extrabold" : "text-amber-300"}>
                        {todayMinutes}
                      </span>
                      <span className="text-slate-500">/</span>
                      <span>{dailyGoalMinutes}m</span>
                    </span>
                  </div>

                  {/* Visual Progress Track */}
                  <div className="w-28 lg:w-36 h-2 bg-slate-950/80 rounded-full border border-slate-700/60 overflow-hidden relative">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isGoalCompleted
                          ? "bg-gradient-to-r from-emerald-500 to-teal-400 shadow-sm shadow-emerald-500/50"
                          : "bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400"
                      }`}
                      style={{ width: `${Math.max(todayMinutes > 0 ? 8 : 0, goalProgressPercent)}%` }}
                    />
                  </div>
                </div>

                {/* Percent badge */}
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                    isGoalCompleted
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                      : "bg-slate-900 text-slate-400 border-slate-700"
                  }`}
                >
                  {goalProgressPercent}%
                </span>
              </button>

              {/* Goal Customizer Popover */}
              {goalPopoverOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setGoalPopoverOpen(false)}
                  />
                  <div
                    id="daily-goal-popover"
                    className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 w-72 bg-slate-900 border border-slate-700/90 rounded-2xl p-4 shadow-2xl space-y-3.5 animate-fadeIn"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div className="flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold text-white">Daily Practice Target</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-urdu">روزانہ کا ہدف</span>
                    </div>

                    {/* Status Summary */}
                    <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-2.5 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">Today's Progress</span>
                        <span className="font-bold text-white">
                          {todayMinutes} of {dailyGoalMinutes} min ({goalProgressPercent}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-850 rounded-full border border-slate-700/80 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isGoalCompleted
                              ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                              : "bg-gradient-to-r from-amber-500 to-emerald-400"
                          }`}
                          style={{ width: `${Math.max(todayMinutes > 0 ? 6 : 0, goalProgressPercent)}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {isGoalCompleted
                          ? "🎉 Excellent! Daily target achieved. (شاباش! ہدف مکمل)"
                          : `${dailyGoalMinutes - todayMinutes} minutes remaining to reach today's target.`}
                      </p>
                    </div>

                    {/* Set Daily Goal Preset */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Set Daily Goal Target:
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[10, 15, 20, 30, 45, 60].map((mins) => (
                          <button
                            key={mins}
                            id={`btn-set-goal-${mins}`}
                            onClick={() => onUpdateProfile({ dailyGoalMinutes: mins })}
                            className={`py-1 rounded-lg text-xs font-bold transition-all border ${
                              dailyGoalMinutes === mins
                                ? "bg-amber-500 text-slate-950 border-amber-400 shadow-sm"
                                : "bg-slate-800 hover:bg-slate-750 text-slate-300 border-slate-700"
                            }`}
                          >
                            {mins} min
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Practice Log / Add minutes */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <button
                        id="btn-add-practice-5m"
                        onClick={() =>
                          onUpdateProfile({
                            todayMinutes: todayMinutes + 5,
                            xp: userProfile.xp + 15,
                          })
                        }
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-amber-300 border border-slate-700 text-[11px] font-bold cursor-pointer transition-all"
                        title="Log 5 minutes of German listening/speaking practice"
                      >
                        <Plus className="w-3 h-3" />
                        <span>+5m Practice</span>
                      </button>

                      <button
                        id="btn-add-practice-15m"
                        onClick={() =>
                          onUpdateProfile({
                            todayMinutes: todayMinutes + 15,
                            xp: userProfile.xp + 40,
                          })
                        }
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold cursor-pointer transition-all"
                        title="Log 15 minutes of German session practice"
                      >
                        <Zap className="w-3 h-3" />
                        <span>+15m Practice</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Quick Controls: Mobile Goal Pill, Level, Slow Audio, Mode, Streak & XP */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Mobile Goal Mini Pill (Visible on small screens only) */}
              <button
                id="btn-mobile-daily-goal"
                onClick={() => setGoalPopoverOpen((prev) => !prev)}
                className={`md:hidden flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[11px] font-bold transition-all shrink-0 ${
                  isGoalCompleted
                    ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/40"
                    : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
                }`}
                title="Daily Practice Goal"
              >
                {isGoalCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Target className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                )}
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] font-mono">
                    {todayMinutes}/{dailyGoalMinutes}m
                  </span>
                  <div className="w-10 h-1 bg-slate-900 rounded-full overflow-hidden mt-0.5 border border-slate-700/50">
                    <div
                      className={`h-full rounded-full ${
                        isGoalCompleted ? "bg-emerald-400" : "bg-amber-400"
                      }`}
                      style={{ width: `${Math.max(todayMinutes > 0 ? 10 : 0, goalProgressPercent)}%` }}
                    />
                  </div>
                </div>
              </button>

              {/* Slow Audio Toggle */}
              <button
                id="btn-slow-audio"
                onClick={onToggleSlowAudio}
                title={slowAudio ? "Slow Speech Speed (0.75x) is ON" : "Normal Speech Speed (1.0x)"}
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all border shrink-0 ${
                  slowAudio
                    ? "bg-amber-500 text-slate-950 border-amber-400 shadow-sm"
                    : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">{slowAudio ? "Slow (0.75x)" : "Normal"}</span>
              </button>

              {/* Native Language Selector Dropdown */}
              <div className="relative">
                <button
                  id="btn-navbar-lang-selector"
                  onClick={() => setLangMenuOpen((prev) => !prev)}
                  title={`Native assistance language: ${activeLang.name}. Click to change.`}
                  className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer shrink-0"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="text-xs">{activeLang.flag}</span>
                  <span className="hidden xl:inline max-w-[80px] truncate">{activeLang.englishName}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
                </button>

                {langMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setLangMenuOpen(false)}
                    />
                    <div
                      id="navbar-lang-menu-dropdown"
                      className="absolute right-0 top-full mt-2 w-64 max-h-72 overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl p-2 shadow-2xl z-50 space-y-1 animate-fadeIn"
                    >
                      <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 mb-1 flex items-center justify-between">
                        <span>Native Language</span>
                        <span className="text-[9px] text-amber-400/80 font-normal">مادری زبان</span>
                      </div>
                      {SUPPORTED_NATIVE_LANGUAGES.map((lang) => {
                        const isCurrent =
                          lang.code.toLowerCase() ===
                          (userProfile.nativeLanguage || "Urdu").toLowerCase();
                        return (
                          <button
                            key={lang.code}
                            id={`navbar-select-lang-${lang.code.toLowerCase()}`}
                            onClick={() => handleSelectLanguage(lang.code)}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left cursor-pointer ${
                              isCurrent
                                ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30"
                                : "hover:bg-slate-800 text-slate-200"
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <span className="text-sm">{lang.flag}</span>
                              <span className="truncate">{lang.name}</span>
                            </div>
                            {isCurrent && (
                              <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {/* CEFR Level Selector */}
              <select
                id="select-cefr-level"
                value={userProfile.level}
                onChange={(e) => onUpdateProfile({ level: e.target.value as CEFRLevel })}
                className="bg-slate-800 text-amber-300 border border-slate-700 rounded-lg px-2 sm:px-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer shrink-0"
              >
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="C1">C1</option>
              </select>

              {/* Mode Switcher (Kids vs Adult) */}
              <button
                id="btn-toggle-mode"
                onClick={() =>
                  onUpdateProfile({
                    mode: userProfile.mode === "kids" ? "adult" : "kids",
                  })
                }
                className={`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors shrink-0 ${
                  userProfile.mode === "kids"
                    ? "bg-pink-500/20 text-pink-300 border-pink-500/40"
                    : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
                }`}
                title="Toggle Kids vs Adult Mode"
              >
                {userProfile.mode === "kids" ? (
                  <div className="flex items-center gap-1">
                    <Baby className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400" />
                    <span className="hidden xl:inline text-pink-300 font-bold">Kids</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                    <span className="hidden xl:inline font-bold">Adult</span>
                  </div>
                )}
              </button>

              {/* XP & Streak Badge */}
              <button
                id="btn-gamification-modal"
                onClick={onOpenGamification}
                className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold hover:border-amber-400 transition-all cursor-pointer shrink-0"
              >
                <div className="flex items-center gap-0.5 text-orange-400">
                  <Flame className="w-3.5 h-3.5 fill-orange-500" />
                  <span>{userProfile.streak}d</span>
                </div>
                <div className="h-3 w-px bg-slate-700 hidden sm:block" />
                <div className="flex items-center gap-1 text-amber-300">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>{userProfile.xp}</span>
                </div>
              </button>

              {/* Mobile All Modules Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 sm:hidden rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:text-white"
                title="All Learning Modules"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop & Mobile Scrollable Horizontal Sub-Tabs */}
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 border-t border-slate-800/80 relative">
          {/* Subtle scroll shadow hints */}
          <div className="overflow-x-auto scrollbar-none py-1.5 sm:py-2">
            <nav className="flex space-x-1 sm:space-x-2 min-w-max px-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isCurrent = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`nav-tab-${tab.id}`}
                    onClick={() => onSelectTab(tab.id)}
                    className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                      isCurrent
                        ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/70"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isCurrent ? "text-slate-950" : "text-amber-400"}`} />
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] hidden md:inline px-1 py-0.2 rounded ${
                        isCurrent ? "bg-amber-600/30 text-slate-950" : "text-slate-400 bg-slate-800"
                      }`}
                    >
                      {tab.labelUrdu}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Drawer / Full Screen Menu for All Modules */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 sm:hidden bg-slate-950/80 backdrop-blur-md flex flex-col justify-end animate-fadeIn">
          <div className="bg-slate-900 border-t border-slate-800 rounded-t-3xl p-5 shadow-2xl space-y-4 max-h-[85dvh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-white text-base">All Learning Modules</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Native Language Selector */}
            <div className="bg-slate-850 border border-slate-800 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Native Language</div>
                    <div className="text-[10px] text-slate-400 font-urdu">مادری زبان کی ترتیب</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-amber-300">
                  {activeLang.flag} {activeLang.englishName}
                </span>
              </div>
              <select
                id="mobile-select-native-lang"
                value={userProfile.nativeLanguage || "Urdu"}
                onChange={(e) => handleSelectLanguage(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 focus:ring-1 focus:ring-amber-500 focus:outline-none cursor-pointer"
              >
                {SUPPORTED_NATIVE_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Daily Goal Card inside Mobile Menu */}
            <div className="bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-slate-850 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Daily Practice Target</div>
                    <div className="text-[10px] text-slate-400 font-urdu">روزانہ کا ہدف</div>
                  </div>
                </div>
                <div className="text-right font-mono text-xs font-bold text-amber-300">
                  {todayMinutes} / {dailyGoalMinutes} min ({goalProgressPercent}%)
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-900 rounded-full border border-slate-700/80 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isGoalCompleted
                      ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                      : "bg-gradient-to-r from-amber-500 to-emerald-400"
                  }`}
                  style={{ width: `${Math.max(todayMinutes > 0 ? 6 : 0, goalProgressPercent)}%` }}
                />
              </div>

              {/* Target Quick Select & Add Practice */}
              <div className="flex items-center justify-between gap-1.5 pt-1">
                <div className="flex items-center gap-1">
                  {[10, 15, 20, 30].map((mins) => (
                    <button
                      key={mins}
                      onClick={() => onUpdateProfile({ dailyGoalMinutes: mins })}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        dailyGoalMinutes === mins
                          ? "bg-amber-500 text-slate-950 border-amber-400"
                          : "bg-slate-800 text-slate-400 border-slate-700"
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
                <button
                  onClick={() =>
                    onUpdateProfile({
                      todayMinutes: todayMinutes + 5,
                      xp: userProfile.xp + 15,
                    })
                  }
                  className="px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold"
                >
                  +5m Practice
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isCurrent = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      onSelectTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all text-left ${
                      isCurrent
                        ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md"
                        : "bg-slate-850 hover:bg-slate-800 border-slate-800 text-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-xl ${
                          isCurrent ? "bg-slate-950 text-amber-400" : "bg-slate-800 text-amber-400"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">{tab.label}</div>
                        <div
                          className={`text-xs font-sans ${
                            isCurrent ? "text-slate-900 font-semibold" : "text-slate-400"
                          }`}
                        >
                          {tab.labelUrdu}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isCurrent ? "text-slate-950" : "text-slate-500"}`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Thumb Bar */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 px-2 py-1.5 shadow-2xl flex items-center justify-around">
        {tabs.slice(0, 4).map((tab) => {
          const Icon = tab.icon;
          const isCurrent = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[56px] ${
                isCurrent
                  ? "text-amber-400 font-bold scale-105"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 font-medium truncate max-w-[64px]">
                {tab.shortLabel}
              </span>
            </button>
          );
        })}

        {/* More Tab */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[56px] ${
            !tabs.slice(0, 4).some((t) => t.id === currentTab)
              ? "text-amber-400 font-bold scale-105"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <MoreHorizontal className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium truncate">More</span>
        </button>
      </nav>
    </>
  );
};
