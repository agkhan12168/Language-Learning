import React, { useState } from "react";
import {
  Youtube,
  FileText,
  Sparkles,
  Play,
  Volume2,
  BookOpen,
  Brain,
  CheckCircle2,
  Mic,
  ArrowRight,
  ExternalLink,
  Search,
  Upload,
  Layers,
  HelpCircle,
} from "lucide-react";
import { UserProfile, YouTubeLessonData, DocumentAnalysisResult } from "../types";
import { requestYoutubeAnalysis, requestDocumentAnalysis } from "../services/api";
import { speechService } from "../services/speech";

interface MediaLearnHubProps {
  userProfile: UserProfile;
  onAddXp: (amount: number) => void;
  slowAudio: boolean;
}

const CURATED_VIDEOS = [
  {
    title: "Ordering Food & Drinks in a German Restaurant (Easy German)",
    url: "https://www.youtube.com/watch?v=Fq00PCPGqw0",
    channel: "Easy German",
    level: "A1",
    thumbnail: "🍽️",
    topic: "Restaurant & Ordering",
  },
  {
    title: "A Day in Berlin - Asking for Directions (DW Deutsch Lernen)",
    url: "https://www.youtube.com/watch?v=b4N8wOQ8qgY",
    channel: "DW Deutsch",
    level: "A2",
    thumbnail: "🚆",
    topic: "Directions & Transit",
  },
  {
    title: "German Job Interview: Essential Formal Phrases & Etiquette",
    url: "https://www.youtube.com/watch?v=Xk29P8wQ0gM",
    channel: "Deutsch Eins",
    level: "B1",
    thumbnail: "💼",
    topic: "Professional German",
  },
];

const SAMPLE_ARTICLES = [
  {
    title: "Berlin BVG Subway Announcement",
    type: "Public Transit Notice",
    level: "A2",
    text: `Achtung an alle Fahrgäste: Wegen Bauarbeiten an den Gleisen ist die Linie U2 zwischen Alexanderplatz und Potsdamer Platz am Wochenende unterbrochen. Bitte nutzen Sie die Busse des Ersatzverkehrs oder weichen Sie auf die S-Bahn-Linien aus. Wir bitten um Ihr Verständnis für diese notwendigen Modernisierungsarbeiten.`,
  },
  {
    title: "German Rental Apartment Inquiry Email",
    type: "Formal Email",
    level: "B1",
    text: `Sehr geehrte Damen und Herren, mit großem Interesse habe ich Ihre Wohnungsanzeige für die 2-Zimmer-Wohnung in Berlin-Mitte gelesen. Da ich ab nächstem Monat eine feste Anstellung als Softwareentwickler antrete, suche ich ein langfristiges Zuhause. Eine Schufa-Auskunft und Einkommensnachweise liegen vollständig vor. Ich würde mich über eine Einladung zur Wohnungsbesichtigung sehr freuen. Mit freundlichen Grüßen, Ali Khan.`,
  },
];

export const MediaLearnHub: React.FC<MediaLearnHubProps> = ({
  userProfile,
  onAddXp,
  slowAudio,
}) => {
  const [activeMediaMode, setActiveMediaMode] = useState<"youtube" | "document">("youtube");

  // YouTube State
  const [youtubeUrl, setYoutubeUrl] = useState<string>("https://www.youtube.com/watch?v=Fq00PCPGqw0");
  const [isAnalyzingYoutube, setIsAnalyzingYoutube] = useState<boolean>(false);
  const [youtubeData, setYoutubeData] = useState<YouTubeLessonData | null>(null);
  const [activeYoutubeTab, setActiveYoutubeTab] = useState<"pre" | "transcript" | "quiz" | "speaking">("pre");

  // Document State
  const [docText, setDocText] = useState<string>(SAMPLE_ARTICLES[0].text);
  const [docType, setDocType] = useState<string>("Public Transit Notice");
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState<boolean>(false);
  const [docData, setDocData] = useState<DocumentAnalysisResult | null>(null);

  // Quiz interactive state
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const handlePlayAudio = (text: string) => {
    speechService.speakGerman(text, { rate: slowAudio ? 0.75 : 1.0 });
  };

  const handleAnalyzeYoutube = async (urlToAnalyze?: string) => {
    const url = urlToAnalyze || youtubeUrl;
    if (!url.trim() || isAnalyzingYoutube) return;
    setIsAnalyzingYoutube(true);
    setQuizSubmitted(false);
    setSelectedQuizAnswers({});

    try {
      const res = await requestYoutubeAnalysis(url, userProfile.level);
      setYoutubeData(res);
      setActiveYoutubeTab("pre");
      onAddXp(20);
    } catch (e) {
      console.error("YouTube analysis error:", e);
    } finally {
      setIsAnalyzingYoutube(false);
    }
  };

  const handleAnalyzeDocument = async (textToAnalyze?: string, type?: string) => {
    const text = textToAnalyze || docText;
    if (!text.trim() || isAnalyzingDoc) return;
    setIsAnalyzingDoc(true);

    try {
      const res = await requestDocumentAnalysis(text, type || docType, userProfile.level);
      setDocData(res);
      onAddXp(25);
    } catch (e) {
      console.error("Doc analysis error:", e);
    } finally {
      setIsAnalyzingDoc(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-cyan-950/30 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Multi-Modal AI Study Engine</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Learn From YouTube & Real-World Documents 🎬📄
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl font-urdu leading-relaxed">
            کسی بھی جرمن یوٹیوب ویڈیو کا لنک یا اخباری مضمون چسپاں کریں۔ اے آئی خودکار طور پر اس سے الفاظ، تلفظ، گرائمر نوٹس اور انٹرایکٹو کوئز تیار کرے گا۔
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2 bg-slate-850 p-1.5 rounded-2xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveMediaMode("youtube")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeMediaMode === "youtube"
                ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Youtube className="w-4 h-4" />
            <span>YouTube AI</span>
          </button>

          <button
            onClick={() => setActiveMediaMode("document")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeMediaMode === "document"
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Documents & Articles</span>
          </button>
        </div>
      </div>

      {/* ================= YOUTUBE MODE ================= */}
      {activeMediaMode === "youtube" && (
        <div className="space-y-6">
          {/* Input and Curated Strip */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Paste German YouTube URL or Topic
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Youtube className="w-4 h-4 text-red-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                  />
                </div>
                <button
                  id="btn-analyze-youtube"
                  disabled={isAnalyzingYoutube}
                  onClick={() => handleAnalyzeYoutube()}
                  className="px-6 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 disabled:opacity-40 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isAnalyzingYoutube ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>Analyzing Video...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Study Module</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Pick Curated Videos */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Or Pick Recommended German Lessons:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CURATED_VIDEOS.map((v) => (
                  <button
                    key={v.url}
                    onClick={() => {
                      setYoutubeUrl(v.url);
                      handleAnalyzeYoutube(v.url);
                    }}
                    className="p-3 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-750 hover:border-red-500/40 text-left transition-all cursor-pointer space-y-1.5 group"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-lg">{v.thumbnail}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-amber-300 border border-slate-700">
                        {v.level}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white group-hover:text-red-300 line-clamp-1">
                      {v.title}
                    </div>
                    <div className="text-[10px] text-slate-400">{v.channel}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated YouTube Study Plan */}
          {youtubeData && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 animate-fadeIn">
              {/* Top Lesson Overview */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-500/20 text-red-300 border border-red-500/30">
                      {youtubeData.channelName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      CEFR {youtubeData.level}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {youtubeData.title}
                  </h2>
                  <p className="text-xs text-slate-300 font-urdu">{youtubeData.summaryUrdu}</p>
                </div>

                <a
                  href={youtubeData.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-bold text-slate-200 border border-slate-700 shrink-0"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Subtabs for YouTube stages */}
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                {[
                  { id: "pre", label: "1. 🎯 Pre-Watch Vocab" },
                  { id: "transcript", label: "2. 📺 Interactive Subtitles" },
                  { id: "quiz", label: "3. 📝 Video Quiz" },
                  { id: "speaking", label: "4. 🗣️ Speaking Challenge" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveYoutubeTab(t.id as any)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeYoutubeTab === t.id
                        ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                        : "bg-slate-850 text-slate-400 hover:text-white"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* STAGE 1: PRE-WATCH VOCABULARY */}
              {activeYoutubeTab === "pre" && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Key Vocabulary to Know Before Watching:
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {youtubeData.preWatchVocabulary.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-2 flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {item.article && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-500/20 text-blue-300">
                                {item.article}
                              </span>
                            )}
                            <span className="text-base font-bold text-white">{item.word}</span>
                          </div>
                          <button
                            onClick={() => handlePlayAudio(item.word)}
                            className="p-1.5 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-xs font-semibold text-emerald-400 font-urdu">
                          {item.meaningUrdu}
                        </div>
                        <div className="text-xs text-slate-300">{item.meaningEnglish}</div>
                        <div className="text-[11px] text-slate-400 italic">
                          Context: "{item.contextInVideo}"
                        </div>
                      </div>
                    ))}
                  </div>

                  {youtubeData.culturalNotes && youtubeData.culturalNotes.length > 0 && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1 text-xs">
                      <div className="font-bold text-amber-300 flex items-center gap-1.5">
                        <Brain className="w-4 h-4" />
                        <span>Cultural & Grammar Insight</span>
                      </div>
                      {youtubeData.culturalNotes.map((note, i) => (
                        <p key={i} className="text-slate-300 leading-relaxed">• {note}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* STAGE 2: TRANSCRIPT SEGMENTS */}
              {activeYoutubeTab === "transcript" && (
                <div className="space-y-3 animate-fadeIn">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Interactive Transcript & Subtitle Breakdown:
                  </div>

                  {youtubeData.transcriptSegments.map((seg, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-800 transition-colors space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                          {seg.timestamp}
                        </span>
                        <button
                          onClick={() => handlePlayAudio(seg.german)}
                          className="p-1.5 rounded-lg text-amber-300 hover:bg-amber-500/20"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-sm font-bold text-white">{seg.german}</div>
                      <div className="text-xs text-emerald-400 font-urdu">{seg.urdu}</div>
                      <div className="text-xs text-slate-300">{seg.english}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* STAGE 3: AFTER WATCH QUIZ */}
              {activeYoutubeTab === "quiz" && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Test Your Video Comprehension:
                  </div>

                  {youtubeData.afterWatchQuiz.map((q, qIdx) => (
                    <div key={qIdx} className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-3">
                      <div className="text-sm font-bold text-white">{q.question}</div>
                      <div className="text-xs text-slate-300 font-urdu">{q.questionUrdu}</div>

                      <div className="space-y-1.5">
                        {q.options.map((opt, oIdx) => {
                          const isSelected = selectedQuizAnswers[qIdx] === oIdx;
                          const isCorrect = oIdx === q.correctIndex;

                          let style = "bg-slate-900 border-slate-750 text-slate-300";
                          if (quizSubmitted) {
                            if (isCorrect) style = "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-bold";
                            else if (isSelected && !isCorrect) style = "bg-rose-500/20 border-rose-500/60 text-rose-300";
                          } else if (isSelected) {
                            style = "bg-red-500/20 border-red-500/60 text-red-300 font-bold";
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
                    {!quizSubmitted ? (
                      <button
                        onClick={() => {
                          setQuizSubmitted(true);
                          onAddXp(30);
                        }}
                        className="px-6 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold text-xs"
                      >
                        Submit Video Quiz
                      </button>
                    ) : (
                      <div className="text-xs font-bold text-emerald-400">
                        Quiz complete! +30 XP Awarded 🎉
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STAGE 4: SPEAKING CHALLENGE */}
              {activeYoutubeTab === "speaking" && youtubeData.speakingChallenge && (
                <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <Mic className="w-5 h-5 text-amber-400" />
                    <h3 className="text-base font-bold text-white">Post-Video Speaking Challenge</h3>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-bold text-amber-300">
                      {youtubeData.speakingChallenge.promptGerman}
                    </div>
                    <div className="text-xs text-slate-300 font-urdu">
                      {youtubeData.speakingChallenge.promptUrdu}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-1 text-xs">
                    <div className="font-bold text-emerald-400">Sample Model Answer:</div>
                    <div className="text-slate-200">{youtubeData.speakingChallenge.sampleAnswer}</div>
                  </div>

                  <button
                    onClick={() => handlePlayAudio(youtubeData.speakingChallenge.sampleAnswer)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Listen to Model Pronunciation</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================= DOCUMENT & ARTICLE MODE ================= */}
      {activeMediaMode === "document" && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Paste German Article, Letter, or Book Page
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400">Quick Samples:</span>
                {SAMPLE_ARTICLES.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDocText(s.text);
                      setDocType(s.type);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800 hover:bg-slate-750 text-cyan-300 border border-slate-700"
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={5}
              value={docText}
              onChange={(e) => setDocText(e.target.value)}
              placeholder="Paste German text here..."
              className="w-full p-4 rounded-2xl bg-slate-800 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            />

            <div className="flex justify-end">
              <button
                disabled={isAnalyzingDoc || !docText.trim()}
                onClick={() => handleAnalyzeDocument()}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all cursor-pointer"
              >
                {isAnalyzingDoc ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Extracting Language & Rules...</span>
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    <span>Analyze Text & Generate Lesson</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Document Analysis Output */}
          {docData && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 animate-fadeIn">
              <div className="space-y-1 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    Detected CEFR: {docData.detectedCEFR}
                  </span>
                  <span className="text-xs text-slate-400">{docData.documentTitle}</span>
                </div>
                <h3 className="text-base font-bold text-white">{docData.summary}</h3>
                <p className="text-xs text-slate-300 font-urdu">{docData.summaryUrdu}</p>
              </div>

              {/* Extracted Vocabulary */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  Extracted Vocabulary ({docData.vocabulary.length} Words):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {docData.vocabulary.map((w, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-850 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-bold text-white">
                          {w.article ? `${w.article} ` : ""}{w.word}
                        </div>
                        <button
                          onClick={() => handlePlayAudio(w.word)}
                          className="p-1 rounded text-amber-300 hover:bg-amber-500/20"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs text-emerald-400 font-urdu">{w.meaningUrdu}</div>
                      <div className="text-xs text-slate-300">{w.meaningEnglish}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extracted Grammar Points */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  Grammar Patterns in Text:
                </h4>
                <div className="space-y-2">
                  {docData.grammarPoints.map((gp, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 space-y-1.5">
                      <div className="text-xs font-bold text-indigo-300">{gp.ruleTitle}</div>
                      <p className="text-xs text-slate-300 font-urdu">{gp.explanationUrdu}</p>
                      <p className="text-xs text-slate-400">{gp.explanationEnglish}</p>
                      <div className="text-[11px] text-slate-300 italic pt-1">
                        From Text: "{gp.exampleFromText}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
