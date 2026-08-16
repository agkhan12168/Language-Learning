import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Bot,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Play,
  RotateCcw,
  VolumeX,
} from "lucide-react";
import { ChatMessage, TutorPersona, UserProfile } from "../types";
import { requestTutorChat, requestTtsAudio } from "../services/api";
import { speechService, SpeechRecognitionHelper } from "../services/speech";
import { AudioWaveform } from "./AudioWaveform";
import confetti from "canvas-confetti";

interface AITutorChatProps {
  userProfile: UserProfile;
  slowAudio: boolean;
  onAddXp: (amount: number) => void;
}

const PERSONA_CONFIGS: Record<
  TutorPersona,
  { name: string; title: string; avatar: string; greeting: string; greetingUrdu: string; color: string }
> = {
  friendly: {
    name: "Herr Müller",
    title: "Warm & Friendly Teacher",
    avatar: "👨‍🏫",
    greeting: "Hallo! Ich bin Herr Müller. Wie kann ich dir heute beim Deutschlernen helfen?",
    greetingUrdu: "سلام! میں ہر مولر ہوں۔ آج میں جرمن سیکھنے میں آپ کی کیا مدد کر سکتا ہوں؟",
    color: "from-amber-500 to-emerald-600",
  },
  strict: {
    name: "Frau Schmidt",
    title: "Grammar Master (Strict)",
    avatar: "👩‍🏫",
    greeting: "Guten Tag. Ich bin Frau Schmidt. Achten Sie genau auf Artikel und Fälle!",
    greetingUrdu: "دن بخیر۔ میں فراؤ شمٹ ہوں۔ آرٹیکلز اور کیسز پر خاص توجہ دیں!",
    color: "from-blue-600 to-indigo-700",
  },
  friend: {
    name: "Lukas (Berliner)",
    title: "Casual German Friend",
    avatar: "🧑",
    greeting: "Hey! Was geht ab? Lass uns ganz entspannt auf Deutsch quatschen!",
    greetingUrdu: "ارے! کیا چل رہا ہے؟ آؤ آرام سے جرمن میں گپ شپ کرتے ہیں!",
    color: "from-purple-600 to-pink-600",
  },
  interview: {
    name: "Dr. Becker (HR & Visa)",
    title: "Job & Visa Interviewer",
    avatar: "👔",
    greeting: "Guten Tag. Stellen Sie sich bitte auf Deutsch vor und nennen Sie Ihre Qualifikationen.",
    greetingUrdu: "دن بخیر۔ براہ کرم جرمن میں اپنا تعارف کروائیں اور اپنی تعلیمی قابلیت بتائیں۔",
    color: "from-slate-700 to-slate-900",
  },
  goethe_examiner: {
    name: "Frau Weber",
    title: "Goethe & TELC Senior Examiner",
    avatar: "📋",
    greeting: "Guten Tag zur mündlichen Prüfung. Bitte beginnen Sie mit Teil 1: Sich vorstellen.",
    greetingUrdu: "زبانی امتحان میں خوش آمدید۔ براہ کرم حصہ 1 (اپنا تعارف) سے آغاز کریں۔",
    color: "from-rose-600 to-red-800",
  },
  kids: {
    name: "Deutschie the Robot",
    title: "Playful Mascot for Kids",
    avatar: "🤖",
    greeting: "Hallo kleiner Freund! Lass uns zusammen spielend Deutsch lernen! 🎉",
    greetingUrdu: "ہیلو ننھے دوست! آؤ مل کر کھیل کھیل میں جرمن سیکھیں! 🎈",
    color: "from-pink-500 to-amber-400",
  },
};

export const AITutorChat: React.FC<AITutorChatProps> = ({
  userProfile,
  slowAudio,
  onAddXp,
}) => {
  const [selectedPersona, setSelectedPersona] = useState<TutorPersona>(
    userProfile.mode === "kids" ? "kids" : "friendly"
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [autoSpeakReplies, setAutoSpeakReplies] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const speechRecRef = useRef<SpeechRecognitionHelper | null>(null);

  // Initialize speech recognition and first greeting
  useEffect(() => {
    speechRecRef.current = new SpeechRecognitionHelper("de-DE");

    const persona = PERSONA_CONFIGS[selectedPersona];
    const initialGreeting: ChatMessage = {
      id: "initial",
      sender: "bot",
      text: persona.greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      urduTranslation: persona.greetingUrdu,
      englishTranslation: "Hello! How can I help you learn German today?",
      suggestedReplies: [
        {
          german: "Hallo! Ich möchte mein Deutsch verbessern.",
          urdu: "سلام! میں اپنی جرمن بہتر بنانا چاہتا ہوں۔",
          english: "Hello! I want to improve my German.",
        },
        {
          german: "Wie sagt man 'Thank you' auf Deutsch?",
          urdu: "جرمن میں 'شکریہ' کیسے کہتے ہیں؟",
          english: "How do you say 'Thank you' in German?",
        },
        {
          german: "Können wir eine Alltagssituation üben?",
          urdu: "کیا ہم روزمرہ کی صورتحال کی پریکٹس کر سکتے ہیں؟",
          english: "Can we practice an everyday situation?",
        },
      ],
    };

    setMessages([initialGreeting]);
  }, [selectedPersona]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Handle Speech Playback
  const handlePlayVoice = async (msg: ChatMessage) => {
    setIsPlayingAudio(true);
    const speechRate = slowAudio ? 0.75 : 1.0;

    // Check if we can play Gemini TTS or native fallback
    speechService.speakGerman(msg.text, {
      rate: speechRate,
      onEnd: () => setIsPlayingAudio(false),
    });
  };

  // Toggle Voice Input / Speech Recognition
  const toggleVoiceInput = () => {
    if (!speechRecRef.current?.isSupported()) {
      alert("Speech recognition is not supported in this browser. Please type your message.");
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
          console.warn("Speech recognition error:", err);
          setIsRecording(false);
        },
        onEnd: () => {
          setIsRecording(false);
        },
      });
    }
  };

  // Send Message
  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || inputText).trim();
    if (!messageContent || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await requestTutorChat(
        newHistory,
        selectedPersona,
        userProfile.level,
        userProfile.nativeLanguage
      );

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: response.germanReply || "Das habe ich verstanden! Lass uns weitermachen.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        urduTranslation: response.urduTranslation,
        englishTranslation: response.englishTranslation,
        urduPronunciation: response.urduPronunciation,
        englishPhonetics: response.englishPhonetics,
        correction: response.correction,
        suggestedReplies: response.suggestedReplies,
        vocabularyHighlighted: response.vocabularyHighlighted,
      };

      setMessages((prev) => [...prev, botMessage]);
      onAddXp(15);

      if (response.correction?.hasError === false) {
        confetti({ particleCount: 25, spread: 40, origin: { y: 0.8 } });
      }

      if (autoSpeakReplies) {
        handlePlayVoice(botMessage);
      }
    } catch (err: any) {
      console.error("Chat tutor error:", err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: "Sehr gut! Machen wir weiter. Wie kann ich dir noch helfen?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        urduTranslation: "بہت اچھّا! آئیے جاری رکھیں۔ میں آپ کی اور کیا مدد کر سکتا ہوں؟",
        englishTranslation: "Very good! Let's continue. How else can I help you?",
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const currentPersona = PERSONA_CONFIGS[selectedPersona];

  return (
    <div className="flex flex-col h-[calc(100dvh-13.5rem)] sm:h-[calc(100vh-8.5rem)] max-w-5xl mx-auto p-2 sm:p-4 gap-2.5 sm:gap-3">
      {/* Persona Selection Bar */}
      <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 rounded-2xl p-2 sm:p-3 shadow-md gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-base sm:text-xl shadow-sm shrink-0">
            {currentPersona.avatar}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-bold text-white text-xs sm:text-base truncate">{currentPersona.name}</h2>
              <span className="text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-amber-400 border border-slate-700 truncate hidden xs:inline">
                {currentPersona.title}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate">
              Native German AI Tutor • Level: {userProfile.level}
            </p>
          </div>
        </div>

        {/* Persona Switcher Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <select
            id="select-tutor-persona"
            value={selectedPersona}
            onChange={(e) => setSelectedPersona(e.target.value as TutorPersona)}
            className="bg-slate-800 text-slate-200 text-[11px] sm:text-xs font-semibold rounded-lg px-2 sm:px-2.5 py-1.5 border border-slate-700 focus:ring-1 focus:ring-amber-500 focus:outline-none max-w-[140px] sm:max-w-none truncate"
          >
            <option value="friendly">👨‍🏫 Herr Müller</option>
            <option value="strict">👩‍🏫 Frau Schmidt</option>
            <option value="friend">🧑 Lukas</option>
            <option value="interview">👔 Dr. Becker</option>
            <option value="goethe_examiner">📋 Frau Weber</option>
            <option value="kids">🤖 Deutschie</option>
          </select>

          {/* Auto-Speech Toggle */}
          <button
            id="btn-toggle-autospeak"
            onClick={() => setAutoSpeakReplies(!autoSpeakReplies)}
            title={autoSpeakReplies ? "Auto Audio is ON" : "Auto Audio is OFF"}
            className={`p-1.5 sm:p-2 rounded-lg border text-xs transition-colors ${
              autoSpeakReplies
                ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            {autoSpeakReplies ? <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-3 sm:p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 shadow-inner">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-3.5 sm:p-4 shadow-md transition-all ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-medium rounded-tr-none"
                  : "bg-slate-800/95 border border-slate-700/80 text-white rounded-tl-none"
              }`}
            >
              {/* Bot Header & Voice Button */}
              {msg.sender === "bot" && (
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-700/60">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold">
                    <span>{currentPersona.avatar}</span>
                    <span>{currentPersona.name}</span>
                  </div>
                  <button
                    onClick={() => handlePlayVoice(msg)}
                    className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-650 text-amber-300 transition-colors cursor-pointer"
                    title="Listen in German"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{slowAudio ? "0.75x" : "Play"}</span>
                  </button>
                </div>
              )}

              {/* Main German Speech */}
              <p className="text-sm sm:text-base font-semibold leading-relaxed tracking-wide">
                {msg.text}
              </p>

              {/* Phonetic Pronunciation Guide in Urdu Script */}
              {msg.urduPronunciation && (
                <div className="mt-2 text-xs bg-slate-900/60 border border-slate-700/50 rounded-lg p-2 text-amber-300">
                  <span className="font-bold text-[10px] text-slate-400 uppercase tracking-wider block">
                    تلفظ (Urdu Pronunciation):
                  </span>
                  <span className="text-sm font-medium">{msg.urduPronunciation}</span>
                </div>
              )}

              {/* Urdu Translation */}
              {msg.urduTranslation && (
                <div className="mt-2 text-xs sm:text-sm text-slate-300 bg-slate-900/40 rounded-lg p-2 border-l-2 border-amber-500">
                  <span className="font-bold text-[10px] text-amber-400 block mb-0.5">اردو ترجمہ:</span>
                  <p className="leading-relaxed font-sans">{msg.urduTranslation}</p>
                </div>
              )}

              {/* English Translation */}
              {msg.englishTranslation && (
                <p className="mt-1 text-xs text-slate-400 italic">
                  EN: {msg.englishTranslation}
                </p>
              )}

              {/* Live Grammar & Syntax Correction */}
              {msg.correction && msg.correction.hasError && (
                <div className="mt-3 p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs">
                  <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Grammar Correction (اصلاح):</span>
                  </div>
                  <p className="text-slate-300 line-through text-[11px] mb-0.5">
                    ❌ {msg.correction.originalMistake}
                  </p>
                  <p className="text-emerald-400 font-bold text-xs">
                    ✅ {msg.correction.correctedSentence}
                  </p>
                  {msg.correction.explanationUrdu && (
                    <p className="text-slate-300 mt-1 text-[11px]">
                      💡 {msg.correction.explanationUrdu}
                    </p>
                  )}
                </div>
              )}

              {/* Highlighted Vocabulary Chips */}
              {msg.vocabularyHighlighted && msg.vocabularyHighlighted.length > 0 && (
                <div className="mt-2.5 pt-2 border-t border-slate-700/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    New Words (نئے الفاظ):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.vocabularyHighlighted.map((v, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-xs rounded bg-slate-900/80 text-amber-300 border border-slate-700"
                      >
                        <strong>{v.article ? `${v.article} ` : ""}{v.word}</strong> = {v.meaningUrdu}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <span className="text-[9px] text-slate-500 mt-1.5 block text-right">
                {msg.timestamp}
              </span>
            </div>

            {/* Quick Suggested Replies for this message */}
            {msg.suggestedReplies && msg.suggestedReplies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2 max-w-[85%]">
                {msg.suggestedReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(reply.german)}
                    className="text-left text-xs bg-slate-800/90 hover:bg-slate-750 text-slate-300 border border-slate-700 hover:border-amber-500/50 rounded-xl p-2 transition-all cursor-pointer shadow-sm"
                  >
                    <div className="font-semibold text-amber-300">💬 {reply.german}</div>
                    <div className="text-[11px] text-slate-400 font-sans">{reply.urdu}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-slate-400 max-w-xs">
            <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
            <span className="text-xs">{currentPersona.name} schreibt eine Antwort...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Controls Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-2 sm:p-3 shadow-lg">
        {/* Active Audio Waveform when recording */}
        {isRecording && (
          <div className="mb-2 p-2 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <AudioWaveform isActive={true} color="bg-amber-400" label="Listening to your German speech..." />
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* Microphone Button */}
          <button
            id="btn-voice-chat"
            onClick={toggleVoiceInput}
            className={`p-3 rounded-xl transition-all ${
              isRecording
                ? "bg-rose-600 text-white animate-pulse shadow-lg shadow-rose-600/30"
                : "bg-slate-800 hover:bg-slate-750 text-amber-400 border border-slate-700"
            }`}
            title={isRecording ? "Stop Recording" : "Speak to AI Tutor (Urdu, English, German)"}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Text Input */}
          <input
            id="input-tutor-message"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder={
              userProfile.mode === "kids"
                ? "کچھ بھی بولیں یا لکھیں (مثلاً: مجھے جرمن میں رنگ سکھاؤ)..."
                : "اردو، پنجابی یا انگریزی میں پوچھیں (e.g. How to say 'I need water' in German?)..."
            }
            className="flex-1 bg-slate-800/90 text-white placeholder:text-slate-500 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
          />

          {/* Send Button */}
          <button
            id="btn-send-tutor"
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="p-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:hover:bg-amber-500 text-slate-950 font-bold transition-all shadow-md cursor-pointer"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
