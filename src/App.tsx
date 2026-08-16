/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Navbar, NavTab } from "./components/Navbar";
import { LanguageSuggestionBanner } from "./components/LanguageSuggestionBanner";
import { HomeDashboard } from "./components/HomeDashboard";
import { CurriculumLearnView } from "./components/CurriculumLearnView";
import { AITutorChat } from "./components/AITutorChat";
import { SpacedRepetitionTrainer } from "./components/SpacedRepetitionTrainer";
import { ErrorNotebook } from "./components/ErrorNotebook";
import { MediaLearnHub } from "./components/MediaLearnHub";
import { PronunciationTrainer } from "./components/PronunciationTrainer";
import { TranslatorEngine } from "./components/TranslatorEngine";
import { AlphabetTrainer } from "./components/AlphabetTrainer";
import { VocabularyTrainer } from "./components/VocabularyTrainer";
import { GrammarMastery } from "./components/GrammarMastery";
import { SpeakingArena } from "./components/SpeakingArena";
import { ExamPrepHub } from "./components/ExamPrepHub";
import { GamificationModal } from "./components/GamificationModal";
import { PlacementTestModal } from "./components/PlacementTestModal";
import { UserProfile, CEFRLevel, AppMode } from "./types";
import {
  detectBrowserNativeLanguage,
  SupportedNativeLanguage,
  STORAGE_KEY_LANGUAGE_SET,
  STORAGE_KEY_PROMPT_DISMISSED,
} from "./utils/localeDetection";

const INITIAL_PROFILE: UserProfile = {
  name: "German Learner",
  nativeLanguage: "Urdu",
  isNativeLanguageSet: false,
  level: "A1",
  xp: 120,
  streak: 3,
  mode: "adult",
  badges: [],
  dailyGoalMinutes: 15,
  todayMinutes: 8,
  lastActiveDate: new Date().toISOString().split("T")[0],
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>("home");
  const [slowAudio, setSlowAudio] = useState<boolean>(false);
  const [isGamificationOpen, setIsGamificationOpen] = useState<boolean>(false);
  const [isPlacementTestOpen, setIsPlacementTestOpen] = useState<boolean>(false);
  const [suggestedLanguage, setSuggestedLanguage] = useState<SupportedNativeLanguage | null>(null);
  const [detectedLocale, setDetectedLocale] = useState<string>("");
  const [showLanguageSuggestion, setShowLanguageSuggestion] = useState<boolean>(false);

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem("linguadeutsch_user_profile");
      if (saved) {
        const parsed = JSON.parse(saved);
        const todayStr = new Date().toISOString().split("T")[0];
        // If it's a new day, reset todayMinutes while preserving streak
        if (parsed.lastActiveDate && parsed.lastActiveDate !== todayStr) {
          parsed.todayMinutes = 0;
          parsed.lastActiveDate = todayStr;
        }
        return {
          ...INITIAL_PROFILE,
          ...parsed,
          dailyGoalMinutes: parsed.dailyGoalMinutes || 15,
          todayMinutes: parsed.todayMinutes ?? 8,
        };
      }
    } catch (e) {
      console.warn("Could not load stored profile:", e);
    }
    return INITIAL_PROFILE;
  });

  // Detect browser locale and suggest native language if not yet explicitly set
  useEffect(() => {
    try {
      const isLangSet =
        localStorage.getItem(STORAGE_KEY_LANGUAGE_SET) === "true" ||
        userProfile.isNativeLanguageSet === true;
      const isPromptDismissed =
        localStorage.getItem(STORAGE_KEY_PROMPT_DISMISSED) === "true";

      if (!isLangSet && !isPromptDismissed) {
        const detection = detectBrowserNativeLanguage();
        setSuggestedLanguage(detection.matchedLanguage);
        setDetectedLocale(detection.detectedLocale);
        setShowLanguageSuggestion(true);
      }
    } catch (e) {
      console.warn("Locale detection error:", e);
    }
  }, [userProfile.isNativeLanguageSet]);

  // Save profile updates to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("linguadeutsch_user_profile", JSON.stringify(userProfile));
    } catch (e) {
      console.warn("Could not persist profile:", e);
    }
  }, [userProfile]);

  // Active practice time counter: tracks real time spent learning
  useEffect(() => {
    const timer = setInterval(() => {
      // Only count if window is focused
      if (document.visibilityState === "visible") {
        setUserProfile((prev) => {
          const currentMins = prev.todayMinutes ?? 0;
          return {
            ...prev,
            todayMinutes: currentMins + 1,
            lastActiveDate: new Date().toISOString().split("T")[0],
          };
        });
      }
    }, 60000); // 1 minute interval

    return () => clearInterval(timer);
  }, []);

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
  };

  const handleAddXp = (amount: number) => {
    setUserProfile((prev) => ({
      ...prev,
      xp: prev.xp + amount,
    }));
  };

  const handleAcceptSuggestedLanguage = (langCode: string) => {
    handleUpdateProfile({
      nativeLanguage: langCode,
      isNativeLanguageSet: true,
      detectedLocale,
    });
    try {
      localStorage.setItem(STORAGE_KEY_LANGUAGE_SET, "true");
    } catch (e) {
      console.warn("Could not save language preference:", e);
    }
    setShowLanguageSuggestion(false);
  };

  const handleDismissLanguageSuggestion = () => {
    try {
      localStorage.setItem(STORAGE_KEY_PROMPT_DISMISSED, "true");
    } catch (e) {
      console.warn("Could not save dismissal:", e);
    }
    setShowLanguageSuggestion(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Main Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userProfile={userProfile}
        onUpdateProfile={handleUpdateProfile}
        slowAudio={slowAudio}
        onToggleSlowAudio={() => setSlowAudio((prev) => !prev)}
        onOpenGamification={() => setIsGamificationOpen(true)}
      />

      {/* Browser Locale Native Language Suggestion Banner */}
      {showLanguageSuggestion && suggestedLanguage && (
        <LanguageSuggestionBanner
          suggestedLanguage={suggestedLanguage}
          detectedLocale={detectedLocale}
          currentLanguage={userProfile.nativeLanguage || "Urdu"}
          onAcceptLanguage={handleAcceptSuggestedLanguage}
          onDismiss={handleDismissLanguageSuggestion}
        />
      )}

      {/* Main View Module Container */}
      <main className="flex-1 w-full pb-20 sm:pb-8">
        {currentTab === "home" && (
          <HomeDashboard
            userProfile={userProfile}
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenPlacementTest={() => setIsPlacementTestOpen(true)}
            onOpenGamification={() => setIsGamificationOpen(true)}
          />
        )}

        {currentTab === "learn" && (
          <CurriculumLearnView
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "tutor" && (
          <AITutorChat
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "spaced" && (
          <SpacedRepetitionTrainer
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "errors" && (
          <ErrorNotebook
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "media" && (
          <MediaLearnHub
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "pronunciation" && (
          <PronunciationTrainer
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "translator" && (
          <TranslatorEngine
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "alphabet" && (
          <AlphabetTrainer
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "vocabulary" && (
          <VocabularyTrainer
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "grammar" && (
          <GrammarMastery
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "scenarios" && (
          <SpeakingArena
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}

        {currentTab === "exams" && (
          <ExamPrepHub
            userProfile={userProfile}
            slowAudio={slowAudio}
            onAddXp={handleAddXp}
          />
        )}
      </main>

      {/* Gamification, Stats & Badges Modal */}
      <GamificationModal
        isOpen={isGamificationOpen}
        onClose={() => setIsGamificationOpen(false)}
        userProfile={userProfile}
      />

      {/* CEFR Placement Assessment Modal */}
      <PlacementTestModal
        isOpen={isPlacementTestOpen}
        onClose={() => setIsPlacementTestOpen(false)}
        userProfile={userProfile}
        onUpdateLevel={(newLevel) => handleUpdateProfile({ level: newLevel })}
        onAddXp={handleAddXp}
      />
    </div>
  );
}
