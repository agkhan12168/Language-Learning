export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type TutorPersona =
  | "friendly"
  | "strict"
  | "friend"
  | "interview"
  | "goethe_examiner"
  | "kids";

export type AppMode = "adult" | "kids";

export interface GamificationBadge {
  id: string;
  name: string;
  nameUrdu: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export type Badge = GamificationBadge;

export interface UserProfile {
  name: string;
  nativeLanguage: string;
  isNativeLanguageSet?: boolean;
  detectedLocale?: string;
  level: CEFRLevel;
  mode: AppMode;
  xp: number;
  streak: number;
  lastActiveDate?: string;
  completedLessons?: string[];
  masteredWords?: string[];
  badges?: GamificationBadge[];
  dailyGoalMinutes?: number;
  todayMinutes?: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  urduTranslation?: string;
  englishTranslation?: string;
  urduPronunciation?: string;
  englishPhonetics?: string;
  correction?: {
    hasError: boolean;
    originalMistake: string;
    correctedSentence: string;
    explanationUrdu: string;
    explanationEnglish: string;
  };
  suggestedReplies?: Array<{
    german: string;
    urdu: string;
    english: string;
  }>;
  vocabularyHighlighted?: Array<{
    word: string;
    article: string;
    meaningUrdu: string;
    meaningEnglish: string;
  }>;
  audioBase64?: string;
}

export interface PronunciationResult {
  accuracyScore: number;
  grade: "Excellent" | "Good" | "Needs Practice" | "Try Again" | string;
  phoneticFeedbackUrdu: string;
  phoneticFeedbackEnglish: string;
  syllablesBreakdown: Array<{
    syllable: string;
    status: "correct" | "minor_flaw" | "incorrect" | string;
    ipa: string;
    urduPhonetic: string;
    howToPronounce: string;
  }>;
  mouthPositionGuide?: {
    lips: string;
    tongue: string;
    airflow: string;
  };
  commonMistakesToAvoid: string[];
  nativeTip: string;
}

export interface TranslationResult {
  originalText: string;
  detectedSourceLang: string;
  germanTranslation: string;
  germanFormal?: string;
  germanInformal?: string;
  urduPronunciation: string;
  punjabiPronunciation?: string;
  englishPhonetics: string;
  ipa: string;
  syllables: string[];
  literalWordByWord: Array<{
    germanWord: string;
    meaningEnglish: string;
    meaningUrdu: string;
    partOfSpeech: string;
    genderOrCase: string;
  }>;
  grammarExplanation: {
    summary: string;
    urduExplanation: string;
    englishExplanation: string;
    caseUsed: string;
    verbConjugation: string;
  };
  alternativePhrases: Array<{
    german: string;
    english: string;
    urdu: string;
    situation: string;
  }>;
  speakingTip: string;
}

export interface VocabWord {
  id: string;
  german: string;
  article?: "der" | "die" | "das";
  plural?: string;
  english: string;
  urdu: string;
  punjabi?: string;
  urduPhonetic: string;
  englishPhonetics: string;
  ipa: string;
  category: string;
  level: CEFRLevel;
  exampleGerman: string;
  exampleEnglish: string;
  exampleUrdu: string;
  exampleAudio?: string;
  isFavorite?: boolean;
  masteryScore?: number;
}

export interface AlphabetItem {
  letter: string;
  name: string;
  ipa: string;
  urduPhonetic: string;
  englishPhonetics: string;
  mouthGuide: {
    shape: "open" | "round" | "smile" | "pucker" | "teeth";
    descriptionUrdu: string;
    descriptionEnglish: string;
  };
  exampleWord: string;
  exampleMeaningUrdu: string;
  exampleMeaningEnglish: string;
  type: "vowel" | "consonant" | "umlaut" | "special" | "dipthong" | "combination";
}

export interface GrammarTopic {
  id: string;
  title: string;
  titleUrdu?: string;
  level: CEFRLevel;
  category?: string;
  summary?: string;
  urduSummary?: string;
  explanationUrdu: string;
  explanationEnglish: string;
  goldenRules?: string[];
  tableData?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  examples: Array<{
    german: string;
    urdu: string;
    english: string;
    breakdown?: string;
    highlight?: string;
  }>;
  quiz?: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }>;
  practiceQuiz?: Array<{
    question: string;
    questionUrdu?: string;
    options: string[];
    correctAnswerIndex?: number;
    correctAnswer?: number;
    explanation: string;
  }>;
}

export interface Scenario {
  id: string;
  title: string;
  titleUrdu: string;
  icon: string;
  category: string;
  level: CEFRLevel;
  description: string;
  descriptionUrdu: string;
  partnerRole: string;
  userRole: string;
  location: string;
  initialMessage: {
    german: string;
    urdu: string;
    english: string;
    urduPronunciation: string;
  };
}

export interface ScenarioRoleplayMessage {
  id: string;
  speaker: "user" | "partner";
  textGerman: string;
  textUrdu?: string;
  textEnglish?: string;
  urduPronunciation?: string;
  feedback?: {
    critiqueUrdu: string;
    critiqueEnglish: string;
    betterWayToSay: string;
    score: number;
  };
  timestamp: string;
}

export interface ExamMock {
  id: string;
  examType: "Goethe" | "TestDaF" | "TELC";
  level: CEFRLevel;
  title: string;
  durationMinutes: number;
  sections: {
    reading: {
      text: string;
      questions: Array<{
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;
    };
    listening: {
      audioScript: string;
      prompt: string;
      questions: Array<{
        question: string;
        options: string[];
        correctIndex: number;
      }>;
    };
    writing: {
      prompt: string;
      promptUrdu: string;
      minWords: number;
      samplePoints: string[];
    };
    speaking: {
      prompt: string;
      promptUrdu: string;
      talkingPoints: string[];
    };
  };
}

export interface ExamEvaluationResult {
  scorePercent: number;
  grade: string;
  cefrLevelAchieved: CEFRLevel;
  examinerFeedbackUrdu: string;
  examinerFeedbackEnglish: string;
  strengths: string[];
  improvements: string[];
  sampleModelAnswer: string;
}

export interface ErrorNotebookItem {
  id: string;
  wrongGerman: string;
  correctGerman: string;
  category: "Grammar" | "Vocabulary" | "Pronunciation" | "Article/Gender" | "Word Order" | "Spelling";
  level: CEFRLevel;
  explanationUrdu: string;
  explanationEnglish: string;
  sourceContext?: string; // "AI Tutor", "Roleplay", "Pronunciation", "Custom"
  dateAdded: string;
  reviewCount: number;
  mastered: boolean;
  nextReviewDate?: string;
}

export interface SpacedRepetitionCard {
  wordId: string;
  german: string;
  article?: "der" | "die" | "das";
  english: string;
  urdu: string;
  urduPhonetic?: string;
  memoryStrength: number; // 0 to 100%
  intervalDays: number;
  easeFactor: number;
  repetitionCount: number;
  lastReviewedDate?: string;
  nextDueDate: string;
  exampleGerman?: string;
  exampleEnglish?: string;
  exampleUrdu?: string;
}

export interface CurriculumStep {
  type: "vocabulary" | "pronunciation" | "listening" | "grammar" | "speaking" | "conversation" | "quiz";
  title: string;
  titleUrdu?: string;
  description: string;
  content: any;
}

export interface CurriculumLesson {
  id: string;
  unitNumber: number;
  title: string;
  titleUrdu: string;
  level: CEFRLevel;
  durationMinutes: number;
  xpReward: number;
  category: string;
  summary: string;
  summaryUrdu: string;
  steps: CurriculumStep[];
}

export interface YouTubeLessonData {
  videoId: string;
  videoUrl: string;
  title: string;
  channelName: string;
  thumbnailUrl?: string;
  level: CEFRLevel;
  topic: string;
  summary: string;
  summaryUrdu: string;
  preWatchVocabulary: Array<{
    word: string;
    article?: string;
    meaningUrdu: string;
    meaningEnglish: string;
    phonetics: string;
    contextInVideo: string;
  }>;
  culturalNotes: string[];
  transcriptSegments: Array<{
    timestamp: string;
    seconds: number;
    german: string;
    urdu: string;
    english: string;
    keyWord?: string;
  }>;
  afterWatchQuiz: Array<{
    question: string;
    questionUrdu: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
  speakingChallenge: {
    promptGerman: string;
    promptUrdu: string;
    expectedVocabulary: string[];
    sampleAnswer: string;
  };
}

export interface DocumentAnalysisResult {
  documentTitle: string;
  detectedCEFR: CEFRLevel;
  summary: string;
  summaryUrdu: string;
  vocabulary: Array<{
    word: string;
    article?: string;
    meaningEnglish: string;
    meaningUrdu: string;
    phonetics: string;
    exampleSentence: string;
  }>;
  grammarPoints: Array<{
    ruleTitle: string;
    explanationUrdu: string;
    explanationEnglish: string;
    exampleFromText: string;
  }>;
  readingQuestions: Array<{
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  }>;
  speakingChallenge: {
    promptGerman: string;
    promptUrdu: string;
    hint: string;
  };
}

export interface PlacementTestQuestion {
  id: number;
  level: CEFRLevel;
  type: "multiple_choice" | "fill_blank" | "listening_comp" | "speaking_prompt";
  questionGerman: string;
  questionUrdu: string;
  questionEnglish: string;
  options?: string[];
  correctIndex?: number;
  audioPromptText?: string;
  explanation: string;
}

export interface PlacementTestResult {
  score: number;
  totalQuestions: number;
  assignedLevel: CEFRLevel;
  levelTitle: string;
  strengths: string[];
  weaknesses: string[];
  recommendedStartUnit: string;
  detailedAnalysis: string;
  detailedAnalysisUrdu: string;
}

export interface Voice4DAnalysis {
  overallScore: number;
  pronunciationScore: number;
  grammarScore: number;
  vocabularyScore: number;
  fluencyScore: number;
  transcript: string;
  aiResponseGerman: string;
  aiResponseUrdu: string;
  aiResponseEnglish: string;
  mistakesList: Array<{
    original: string;
    corrected: string;
    explanationUrdu: string;
    explanationEnglish: string;
  }>;
  acousticTip: string;
  speakingPraise: string;
}
