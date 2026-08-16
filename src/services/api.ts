import {
  ChatMessage,
  PronunciationResult,
  TranslationResult,
  TutorPersona,
  CEFRLevel,
} from "../types";

export async function requestTranslation(
  text: string,
  sourceLang: string = "auto",
  context: string = "general"
): Promise<TranslationResult> {
  const response = await fetch("/api/gemini/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, sourceLang, context }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Translation failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestTutorChat(
  messages: ChatMessage[],
  tutorMode: TutorPersona,
  userLevel: CEFRLevel,
  userLanguage: string = "urdu_english"
): Promise<any> {
  const response = await fetch("/api/gemini/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: messages.map((m) => ({
        sender: m.sender,
        text: m.text,
      })),
      tutorMode,
      userLevel,
      userLanguage,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Tutor chat failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestPronunciationFeedback(
  targetText: string,
  spokenText: string,
  userAudioNote?: string
): Promise<PronunciationResult> {
  const response = await fetch("/api/gemini/pronunciation-feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ targetText, spokenText, userAudioNote }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Pronunciation analysis failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestGrammarExplanation(
  topic: string,
  level: CEFRLevel = "A1",
  customQuery?: string
): Promise<any> {
  const response = await fetch("/api/gemini/grammar-explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, level, customQuery }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Grammar request failed with status ${response.status}`);
  }

  return response.json();
}

export const requestGrammarExplain = requestGrammarExplanation;

export async function requestExamEvaluation(
  examType: string,
  examLevel: CEFRLevel,
  section: string,
  promptQuestion: string,
  userSubmission: string
): Promise<any> {
  const response = await fetch("/api/gemini/exam-evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      examType,
      examLevel,
      section,
      promptQuestion,
      userSubmission,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Exam evaluation failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestScenarioStep(
  scenarioId: string,
  conversationHistory: any[],
  partnerRole: string,
  userRole: string,
  userLevel: CEFRLevel = "A1"
): Promise<any> {
  const lastUserMsg = conversationHistory[conversationHistory.length - 1]?.textGerman || "";
  const response = await fetch("/api/gemini/scenario-step", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      scenarioId,
      scenarioTitle: partnerRole,
      roleDescription: `Partner: ${partnerRole}, User: ${userRole}`,
      conversationHistory: conversationHistory.slice(0, -1),
      userMessage: lastUserMsg,
      userLevel,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Scenario step failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestTtsAudio(
  text: string,
  voice: string = "Kore",
  speed: "normal" | "slow" = "normal"
): Promise<{ audioBase64: string | null; fallback?: boolean }> {
  try {
    const response = await fetch("/api/gemini/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice, speed }),
    });
    if (!response.ok) return { audioBase64: null, fallback: true };
    return await response.json();
  } catch (e) {
    return { audioBase64: null, fallback: true };
  }
}

export async function requestYoutubeAnalysis(
  videoUrl: string,
  userLevel: CEFRLevel = "A1"
): Promise<any> {
  const response = await fetch("/api/gemini/youtube-analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoUrl, userLevel }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `YouTube analysis failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestDocumentAnalysis(
  textContent: string,
  documentType: string = "Article",
  userLevel: CEFRLevel = "A1"
): Promise<any> {
  const response = await fetch("/api/gemini/document-analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ textContent, documentType, userLevel }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Document analysis failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestPracticeMistakesQuiz(
  mistakesList: any[],
  userLevel: CEFRLevel = "A1"
): Promise<any> {
  const response = await fetch("/api/gemini/practice-mistakes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mistakesList, userLevel }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Practice mistakes quiz generation failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestVoice4DAnalysis(
  spokenText: string,
  contextTopic: string = "General Conversation",
  userLevel: CEFRLevel = "A1"
): Promise<any> {
  const response = await fetch("/api/gemini/voice-conversation-analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ spokenText, contextTopic, userLevel }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Voice 4D analysis failed with status ${response.status}`);
  }

  return response.json();
}

export async function requestPlacementTestEvaluation(
  userAnswers: any[],
  totalQuestions: number = 10
): Promise<any> {
  const response = await fetch("/api/gemini/placement-test-evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userAnswers, totalQuestions }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || `Placement test evaluation failed with status ${response.status}`);
  }

  return response.json();
}
