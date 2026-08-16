import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  Mic,
  MicOff,
  Volume2,
  Send,
  Plane,
  Building2,
  Hotel,
  Utensils,
  Briefcase,
  HeartPulse,
  Sparkles,
  RefreshCw,
  Award,
  CheckCircle,
  HelpCircle,
} from "lucide-react";
import { Scenario, ScenarioRoleplayMessage, UserProfile } from "../types";
import { REAL_LIFE_SCENARIOS } from "../data/scenariosData";
import { requestScenarioStep } from "../services/api";
import { speechService, SpeechRecognitionHelper } from "../services/speech";
import { AudioWaveform } from "./AudioWaveform";
import confetti from "canvas-confetti";

interface SpeakingArenaProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

const SCENARIO_ICONS: Record<string, any> = {
  Plane,
  Building2,
  Hotel,
  Utensils,
  Briefcase,
  HeartPulse,
};

export const SpeakingArena: React.FC<SpeakingArenaProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(REAL_LIFE_SCENARIOS[0]);
  const [dialogueHistory, setDialogueHistory] = useState<ScenarioRoleplayMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionScore, setSessionScore] = useState<number | null>(null);

  const speechRecRef = useRef<SpeechRecognitionHelper | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Initialize scenario
  useEffect(() => {
    speechRecRef.current = new SpeechRecognitionHelper("de-DE");
    resetScenario(selectedScenario);
  }, [selectedScenario]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [dialogueHistory, isLoading]);

  const resetScenario = (sc: Scenario) => {
    const initial: ScenarioRoleplayMessage = {
      id: "sc_init",
      speaker: "partner",
      textGerman: sc.initialMessage.german,
      textUrdu: sc.initialMessage.urdu,
      textEnglish: sc.initialMessage.english,
      urduPronunciation: sc.initialMessage.urduPronunciation,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setDialogueHistory([initial]);
    setSessionScore(null);
  };

  const handlePlayVoice = (text: string) => {
    speechService.speakGerman(text, {
      rate: slowAudio ? 0.75 : 1.0,
    });
  };

  const toggleRecording = () => {
    if (!speechRecRef.current?.isSupported()) {
      alert("Microphone recognition is not supported in your browser. Please type your message.");
      return;
    }

    if (isRecording) {
      speechRecRef.current.stopListening();
      setIsRecording(false);
    } else {
      setIsRecording(true);
      speechRecRef.current.startListening({
        onResult: (transcript, isFinal) => {
          setInputText(transcript);
          if (isFinal) {
            setIsRecording(false);
          }
        },
        onError: (err) => {
          console.warn("Speech error:", err);
          setIsRecording(false);
        },
        onEnd: () => {
          setIsRecording(false);
        },
      });
    }
  };

  const handleSendResponse = async (textToSend?: string) => {
    const userInput = (textToSend || inputText).trim();
    if (!userInput || isLoading) return;

    const userMsg: ScenarioRoleplayMessage = {
      id: Date.now().toString(),
      speaker: "user",
      textGerman: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newHistory = [...dialogueHistory, userMsg];
    setDialogueHistory(newHistory);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await requestScenarioStep(
        selectedScenario.id,
        newHistory,
        selectedScenario.partnerRole,
        selectedScenario.userRole,
        userProfile.level
      );

      const partnerMsg: ScenarioRoleplayMessage = {
        id: (Date.now() + 1).toString(),
        speaker: "partner",
        textGerman: response.partnerGermanReply,
        textUrdu: response.urduTranslation,
        textEnglish: response.englishTranslation,
        urduPronunciation: response.urduPronunciation,
        feedback: response.feedbackOnUser,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setDialogueHistory((prev) => [...prev, partnerMsg]);
      onAddXp(20);

      if (response.feedbackOnUser && response.feedbackOnUser.score >= 80) {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
      }

      handlePlayVoice(response.partnerGermanReply);
    } catch (e: any) {
      console.error("Scenario error:", e);
      const fallbackMsg: ScenarioRoleplayMessage = {
        id: (Date.now() + 1).toString(),
        speaker: "partner",
        textGerman: "Alles klar, vielen Dank für die Auskunft. Gibt es noch etwas?",
        textUrdu: "سب ٹھیک ہے، معلومات دینے کا شکریہ۔ کیا کوئی اور بات ہے؟",
        textEnglish: "All right, thank you for the information. Is there anything else?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setDialogueHistory((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const IconComp = SCENARIO_ICONS[selectedScenario.icon] || MessageSquare;

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              🎭 Interactive Speaking Arena
            </span>
            <span className="text-xs text-slate-400">حقیقی زندگی کے جرمن مکالمے</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            Real-Life German Roleplay & Simulation Arena
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
            ایئرپورٹ، ویزا انٹرویو، جاب انٹرویو، ہوٹل اور ڈاکٹر کے ساتھ حقیقی مکالمے کی پریکٹس کریں۔
          </p>
        </div>

        <button
          onClick={() => resetScenario(selectedScenario)}
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Restart Simulation</span>
        </button>
      </div>

      {/* Scenarios Carousel Bar */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
        {REAL_LIFE_SCENARIOS.map((sc) => {
          const ScIcon = SCENARIO_ICONS[sc.icon] || MessageSquare;
          const isSelected = selectedScenario.id === sc.id;
          return (
            <button
              key={sc.id}
              onClick={() => setSelectedScenario(sc)}
              className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all whitespace-nowrap cursor-pointer ${
                isSelected
                  ? "bg-gradient-to-r from-amber-500/20 to-purple-500/20 border-amber-500 text-white shadow-md ring-1 ring-amber-500"
                  : "bg-slate-900/80 hover:bg-slate-800 border-slate-800 text-slate-300"
              }`}
            >
              <div className="p-2 rounded-xl bg-slate-800 text-amber-400">
                <ScIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold">{sc.title}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-amber-400 border border-slate-700">
                    {sc.level}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-sans">{sc.titleUrdu}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Left Col: Context & Instructions */}
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <div className="p-2 sm:p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm sm:text-base">
                  {selectedScenario.title}
                </h3>
                <span className="text-xs text-slate-400 font-sans">
                  {selectedScenario.titleUrdu}
                </span>
              </div>
            </div>

            {/* Mission & Roles */}
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-xs">
              <div>
                <span className="text-slate-400 block font-bold uppercase text-[10px]">
                  Your Partner:
                </span>
                <span className="text-amber-300 font-semibold truncate block">
                  {selectedScenario.partnerRole}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-bold uppercase text-[10px]">
                  Your Role:
                </span>
                <span className="text-slate-200 font-semibold truncate block">
                  {selectedScenario.userRole}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-slate-400 block font-bold uppercase text-[10px]">
                  Location:
                </span>
                <span className="text-slate-300">{selectedScenario.location}</span>
              </div>
            </div>

            {/* Description in Urdu */}
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3 space-y-1">
              <span className="text-[10px] font-bold text-amber-400 uppercase block">
                مشن کا مقصد (Goal):
              </span>
              <p className="text-xs text-slate-200 font-sans leading-relaxed">
                {selectedScenario.descriptionUrdu}
              </p>
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Interactive Dialogue Transcript & Controls */}
        <div className="lg:col-span-2 flex flex-col h-[500px] sm:h-[560px] bg-slate-900/90 border border-slate-800 rounded-3xl p-3 sm:p-4 shadow-xl justify-between space-y-3">
          {/* Transcript Scroll Area */}
          <div className="flex-1 overflow-y-auto space-y-3 p-2 rounded-2xl bg-slate-950/60 border border-slate-850 shadow-inner">
            {dialogueHistory.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.speaker === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3.5 shadow-md ${
                    msg.speaker === "user"
                      ? "bg-amber-500 text-slate-950 font-medium rounded-tr-none"
                      : "bg-slate-800/95 border border-slate-700/80 text-white rounded-tl-none"
                  }`}
                >
                  {/* Header */}
                  {msg.speaker === "partner" && (
                    <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-700/60">
                      <span className="text-[11px] font-bold text-amber-400">
                        {selectedScenario.partnerRole}
                      </span>
                      <button
                        onClick={() => handlePlayVoice(msg.textGerman)}
                        className="text-[11px] px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-650 text-amber-300 cursor-pointer flex items-center gap-1"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Play</span>
                      </button>
                    </div>
                  )}

                  {/* German text */}
                  <p className="text-sm sm:text-base font-bold leading-relaxed">
                    {msg.textGerman}
                  </p>

                  {/* Urdu Phonetics */}
                  {msg.urduPronunciation && (
                    <div className="mt-1.5 text-xs text-amber-300 font-sans bg-slate-900/60 p-1.5 rounded-lg border border-slate-700/40">
                      تلفظ: {msg.urduPronunciation}
                    </div>
                  )}

                  {/* Urdu Translation */}
                  {msg.textUrdu && (
                    <p className="mt-1 text-xs text-slate-300 font-sans border-l-2 border-amber-500 pl-2">
                      {msg.textUrdu}
                    </p>
                  )}

                  {/* AI Feedback on User's response */}
                  {msg.feedback && (
                    <div className="mt-2 p-2 rounded-xl bg-slate-900/80 border border-amber-500/30 text-xs">
                      <div className="flex items-center justify-between text-amber-400 font-bold mb-0.5">
                        <span>Linguistic Score: {msg.feedback.score}/100</span>
                      </div>
                      <p className="text-slate-300 text-[11px] font-sans">
                        {msg.feedback.critiqueUrdu}
                      </p>
                      {msg.feedback.betterWayToSay && (
                        <p className="text-emerald-400 font-semibold text-[11px] mt-0.5">
                          💡 Better: "{msg.feedback.betterWayToSay}"
                        </p>
                      )}
                    </div>
                  )}

                  <span className="text-[9px] text-slate-500 mt-1 block text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 p-3 text-xs text-slate-400">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                <span>{selectedScenario.partnerRole} antwortet...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input Controls */}
          <div className="space-y-2">
            {isRecording && (
              <AudioWaveform isActive={true} color="bg-purple-500" label="Listening to your response..." />
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={toggleRecording}
                className={`p-3 rounded-2xl transition-all cursor-pointer ${
                  isRecording
                    ? "bg-rose-600 text-white animate-pulse"
                    : "bg-slate-800 hover:bg-slate-750 text-amber-400 border border-slate-700"
                }`}
                title="Speak in German"
              >
                {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendResponse()}
                placeholder="جواب جرمن میں بولیں یا لکھیں (e.g. Ich bin hier für Tourismus)..."
                className="flex-1 bg-slate-800 text-white placeholder:text-slate-500 border border-slate-700 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />

              <button
                onClick={() => handleSendResponse()}
                disabled={!inputText.trim() || isLoading}
                className="p-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold transition-all cursor-pointer shadow-md"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
