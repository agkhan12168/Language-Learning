import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy Google GenAI client initialization
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set in environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key-for-init",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// 1. Multi-Language Translation & Deep Linguistic Breakdown
app.post("/api/gemini/translate", async (req, res) => {
  try {
    const { text, sourceLang = "auto", targetLang = "German", context = "general" } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const ai = getAIClient();
    const prompt = `You are an elite German Language Professor and Multi-lingual Linguistic Expert specializing in German language education for speakers of Urdu, Punjabi, English, Hindi, Arabic, and other languages.

Translate and analyze this text:
Source text: "${text}"
Source Language: ${sourceLang}
Target Language: German
Context: ${context}

Return a valid JSON object strictly matching this schema:
{
  "originalText": string,
  "detectedSourceLang": string,
  "germanTranslation": string,
  "germanFormal": string,
  "germanInformal": string,
  "urduPronunciation": string (German pronunciation written in Urdu script, e.g. "واس ماخسٹ دو" for "Was machst du?"),
  "punjabiPronunciation": string (German pronunciation in Gurmukhi/Shahmukhi or romanized Punjabi),
  "englishPhonetics": string (e.g. "Vahs mahkst doo"),
  "ipa": string (e.g. "/vas maxt duː/"),
  "syllables": string[] (e.g. ["Was", "machst", "du"]),
  "literalWordByWord": [
    {
      "germanWord": string,
      "meaningEnglish": string,
      "meaningUrdu": string,
      "partOfSpeech": string,
      "genderOrCase": string
    }
  ],
  "grammarExplanation": {
    "summary": string,
    "urduExplanation": string,
    "englishExplanation": string,
    "caseUsed": string,
    "verbConjugation": string
  },
  "alternativePhrases": [
    {
      "german": string,
      "english": string,
      "urdu": string,
      "situation": string
    }
  ],
  "speakingTip": string
}
Only output the JSON. Do not include markdown backticks around the json if possible, or clean it.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Translation error:", error);
    res.status(500).json({
      error: "Translation failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 2. AI German Tutor Robot Conversation
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const {
      messages,
      tutorMode = "friendly", // friendly, strict, friend, interview, goethe_examiner, kids
      userLanguage = "urdu_english",
      userLevel = "A1",
    } = req.body;

    const ai = getAIClient();

    const tutorPersonas: Record<string, string> = {
      friendly:
        "You are Herr Müller, an exceptionally warm, encouraging, and friendly native German teacher. You teach German to beginners and intermediate students. You provide gentle corrections, praise efforts, and provide helpful Urdu and English explanations alongside clear, authentic German sentences.",
      strict:
        "You are Frau Schmidt, a thorough and meticulous German grammar master. You focus on precise grammar, article accuracy (der/die/das), case declensions, and correct syntax. You give constructive, rigorous feedback and exercises.",
      friend:
        "You are Lukas, a 24-year-old friendly Berliner who speaks natural conversational German, modern everyday slang, and youth idioms. You chat casually, help with real-life spoken German, and make learning fun.",
      interview:
        "You are Dr. Becker, a senior HR recruiter and Visa officer in Munich. You conduct professional German job interviews, visa interviews, and university admission conversations in formal German (Sie). You evaluate answers on clarity, professional vocabulary, and German etiquette.",
      goethe_examiner:
        "You are Frau Weber, an accredited Goethe-Institut and TELC Senior Examiner for A1-C1 exams. You test speaking modules, ask standard exam questions, evaluate CEFR levels, and provide official scoring feedback.",
      kids:
        "You are Deutschie the Robot, a playful, cheerful, animated German mascot. You use simple German words, emojis, games, and fun rhymes suitable for children and young learners.",
    };

    const personaPrompt = tutorPersonas[tutorMode] || tutorPersonas.friendly;

    const systemInstruction = `${personaPrompt}
Target student level: ${userLevel}.
Preferred auxiliary languages: Urdu and English for explanations.

For every response, return a strictly valid JSON object with the following fields:
{
  "germanReply": string (Your reply in natural German appropriate for ${userLevel}),
  "urduTranslation": string (Accurate translation of your reply in Urdu),
  "englishTranslation": string (Translation of your reply in English),
  "urduPronunciation": string (Phonetic guide in Urdu script for the German reply),
  "englishPhonetics": string (Phonetic guide in English alphabet for the German reply),
  "correction": {
    "hasError": boolean,
    "originalMistake": string,
    "correctedSentence": string,
    "explanationUrdu": string,
    "explanationEnglish": string
  },
  "suggestedReplies": [
    {
      "german": string,
      "urdu": string,
      "english": string
    }
  ],
  "vocabularyHighlighted": [
    {
      "word": string,
      "article": string,
      "meaningUrdu": string,
      "meaningEnglish": string
    }
  ],
  "praiseOrEncouragement": string
}
`;

    const chatHistory = (messages || []).map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text || "" }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: chatHistory,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: "Tutor response failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 3. Pronunciation & Accent Evaluation Coach
app.post("/api/gemini/pronunciation-feedback", async (req, res) => {
  try {
    const { targetText, spokenText, userAudioNote } = req.body;
    if (!targetText) {
      return res.status(400).json({ error: "targetText is required" });
    }

    const ai = getAIClient();
    const prompt = `You are a world-class German Phonetics Specialist and Accent Coach.
Compare the user's spoken transcription with the target German sentence/word:

Target German: "${targetText}"
Spoken by user (Speech-to-Text Transcription): "${spokenText || ""}"
${userAudioNote ? `Audio note: ${userAudioNote}` : ""}

Evaluate accuracy, phonetics, accent pitfalls (especially common mistakes for Urdu, Hindi, Punjabi, and English native speakers, such as the German 'ch' sound [ç vs x], 'r' uvular trill [ʁ], umlauts 'ä, ö, ü', 'w' [v], 'v' [f], 'z' [ts], and 'st/sp' [ʃt/ʃp]).

Return a valid JSON object:
{
  "accuracyScore": number (0 to 100),
  "grade": "Excellent" | "Good" | "Needs Practice" | "Try Again",
  "phoneticFeedbackUrdu": string (Detailed feedback in Urdu explaining how to position tongue, lips, and throat),
  "phoneticFeedbackEnglish": string (Detailed feedback in English),
  "syllablesBreakdown": [
    {
      "syllable": string,
      "status": "correct" | "minor_flaw" | "incorrect",
      "ipa": string,
      "urduPhonetic": string,
      "howToPronounce": string
    }
  ],
  "mouthPositionGuide": {
    "lips": string (e.g. "Round your lips firmly as if blowing a candle"),
    "tongue": string (e.g. "Keep tongue tip pressed gently against bottom front teeth"),
    "airflow": string (e.g. "Vocal cords vibrate smoothly")
  },
  "commonMistakesToAvoid": [string],
  "nativeTip": string
}
Only output the JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Pronunciation error:", error);
    res.status(500).json({
      error: "Pronunciation analysis failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 4. Grammar Master Explainer & Exercise Generator
app.post("/api/gemini/grammar-explain", async (req, res) => {
  try {
    const { topic, level = "A1", customQuery } = req.body;
    const ai = getAIClient();

    const prompt = `You are the master German Grammar Professor.
Topic: "${topic}"
Level: ${level}
${customQuery ? `User Question: "${customQuery}"` : ""}

Generate a comprehensive, crystal-clear German grammar guide with multi-language comparisons (German, Urdu, Punjabi, English):

Return a valid JSON object strictly matching this schema:
{
  "topicName": string,
  "level": string,
  "summary": string,
  "explanationInUrdu": string (Comprehensive Urdu explanation with Arabic/Urdu script),
  "explanationInEnglish": string,
  "goldenRules": [string],
  "tableData": {
    "title": string,
    "headers": [string],
    "rows": [
      [string]
    ]
  },
  "examples": [
    {
      "german": string,
      "urdu": string,
      "english": string,
      "grammarHighlight": string,
      "breakdown": string
    }
  ],
  "commonMistakes": [
    {
      "wrong": string,
      "correct": string,
      "reasonUrdu": string,
      "reasonEnglish": string
    }
  ],
  "practiceQuiz": [
    {
      "question": string,
      "questionUrdu": string,
      "options": [string],
      "correctAnswerIndex": number,
      "explanation": string
    }
  ]
}
Only output the JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Grammar explain error:", error);
    res.status(500).json({
      error: "Grammar explanation failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 5. AI Exam Preparation (Goethe/TestDaF/TELC) Evaluator & Simulator
app.post("/api/gemini/exam-evaluate", async (req, res) => {
  try {
    const { examType = "Goethe", examLevel = "A1", section = "Schreiben", promptQuestion, userSubmission } = req.body;
    const ai = getAIClient();

    const prompt = `You are a certified ${examType} and TELC Official Examiner for Level ${examLevel}.
Section: ${section}
Task / Question: "${promptQuestion}"
Candidate Submission: "${userSubmission}"

Grade the candidate strictly according to the CEFR standards (Grammar, Vocabulary, Task Fulfillment, Coherence, Register/Formality):

Return a valid JSON object:
{
  "examType": "${examType}",
  "level": "${examLevel}",
  "section": "${section}",
  "totalScore": number (0 to 100),
  "cefrEstimatedLevel": string (e.g. "A1.2", "A2.1", "B1.1"),
  "passed": boolean,
  "rubricBreakdown": {
    "taskFulfillment": { "score": number, "max": 25, "comment": string },
    "grammarAccuracy": { "score": number, "max": 25, "comment": string },
    "vocabularyRange": { "score": number, "max": 25, "comment": string },
    "coherenceAndStructure": { "score": number, "max": 25, "comment": string }
  },
  "correctedText": string,
  "errorsList": [
    {
      "original": string,
      "corrected": string,
      "errorType": string,
      "explanationUrdu": string,
      "explanationEnglish": string
    }
  ],
  "examinerFeedbackUrdu": string,
  "examinerFeedbackEnglish": string,
  "nextStepsRecommendation": string
}
Only output the JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Exam evaluation error:", error);
    res.status(500).json({
      error: "Exam evaluation failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 6. German Text-To-Speech (TTS) using Gemini TTS model
app.post("/api/gemini/tts", async (req, res) => {
  try {
    const { text, voice = "Kore", speed = "normal" } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const ai = getAIClient();
    const speedInstruction = speed === "slow" ? "Speak clearly, slowly, and precisely in authentic German: " : "Speak naturally and authentically in German: ";

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: `${speedInstruction}${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice as any || "Kore" },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({
        audioBase64: base64Audio,
        mimeType: "audio/pcm;rate=24000",
      });
    } else {
      res.status(200).json({ audioBase64: null, note: "Fallback to Web Speech" });
    }
  } catch (error: any) {
    // Note: If TTS model is unavailable or rate limited, return fallback note gracefully
    console.warn("TTS API notice (falling back to client synthesis):", error?.message);
    res.json({ audioBase64: null, fallback: true, message: error?.message });
  }
});

// 7. Dynamic Scenario Roleplay Step
app.post("/api/gemini/scenario-step", async (req, res) => {
  try {
    const {
      scenarioId,
      scenarioTitle,
      roleDescription,
      conversationHistory,
      userMessage,
      userLevel = "A1",
    } = req.body;

    const ai = getAIClient();
    const prompt = `You are a native German speaker in an interactive German speaking simulation.
Scenario: "${scenarioTitle}" (${scenarioId})
Your Role: ${roleDescription}
Student Level: ${userLevel}

Conversation History so far:
${JSON.stringify(conversationHistory || [])}

Student's latest response: "${userMessage}"

Respond naturally in German as your character, staying true to the scenario.
Keep the dialogue engaging, ask relevant follow-up questions, and evaluate how well the user handled this step.

Return a valid JSON object:
{
  "partnerName": string,
  "germanSpeech": string,
  "urduTranslation": string,
  "englishTranslation": string,
  "urduPronunciation": string,
  "userPerformanceFeedback": {
    "score": number (0 to 100),
    "grammarCheck": string,
    "culturalPolitenessTip": string,
    "improvedWayToSay": string
  },
  "isScenarioComplete": boolean,
  "nextGoalForUser": string,
  "suggestedOptions": [
    {
      "german": string,
      "urdu": string,
      "english": string
    }
  ]
}
Only output the JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.5,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Scenario error:", error);
    res.status(500).json({
      error: "Scenario simulation failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 8. YouTube Video Learning Analyzer
app.post("/api/gemini/youtube-analyze", async (req, res) => {
  try {
    const { videoUrl, videoTitle, topic, userLevel = "A1" } = req.body;
    const ai = getAIClient();

    const prompt = `You are a German Language Video Curriculum Designer.
The user wants to learn German from this YouTube video:
URL / Title / Topic: "${videoUrl || videoTitle || topic}"
Student CEFR Level: ${userLevel}

Create a complete interactive study module for this video content.
Return a valid JSON object strictly matching this schema:
{
  "videoId": string (extract 11-char ID if valid url, otherwise use default),
  "videoUrl": "${videoUrl || "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}",
  "title": string (engaging German video lesson title),
  "channelName": string (e.g. "Easy German", "Deutsch Eins", "Learn German with Anja"),
  "level": "${userLevel}",
  "topic": string,
  "summary": string (German + English summary of the lesson),
  "summaryUrdu": string (Urdu summary of the lesson),
  "preWatchVocabulary": [
    {
      "word": string,
      "article": string (der/die/das or ""),
      "meaningUrdu": string,
      "meaningEnglish": string,
      "phonetics": string (e.g. "Ikh GAY-uh"),
      "contextInVideo": string
    }
  ],
  "culturalNotes": [string],
  "transcriptSegments": [
    {
      "timestamp": string (e.g. "0:15"),
      "seconds": number (e.g. 15),
      "german": string,
      "urdu": string,
      "english": string,
      "keyWord": string
    }
  ],
  "afterWatchQuiz": [
    {
      "question": string,
      "questionUrdu": string,
      "options": [string],
      "correctIndex": number,
      "explanation": string
    }
  ],
  "speakingChallenge": {
    "promptGerman": string,
    "promptUrdu": string,
    "expectedVocabulary": [string],
    "sampleAnswer": string
  }
}
Only output the JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("YouTube analyze error:", error);
    res.status(500).json({
      error: "YouTube analysis failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 9. Document / OCR / Article Learning Extractor
app.post("/api/gemini/document-analyze", async (req, res) => {
  try {
    const { textContent, documentType = "Article", userLevel = "A1" } = req.body;
    if (!textContent) {
      return res.status(400).json({ error: "textContent is required" });
    }

    const ai = getAIClient();
    const prompt = `You are an elite German Language Professor.
Analyze this German text excerpt from a ${documentType}:
"""
${textContent.slice(0, 4000)}
"""
Student Level: ${userLevel}

Extract vocabulary, explain grammar patterns in Urdu and English, create comprehension questions, and a speaking exercise.
Return a valid JSON object matching this schema:
{
  "documentTitle": string,
  "detectedCEFR": "${userLevel}",
  "summary": string,
  "summaryUrdu": string,
  "vocabulary": [
    {
      "word": string,
      "article": string,
      "meaningEnglish": string,
      "meaningUrdu": string,
      "phonetics": string,
      "exampleSentence": string
    }
  ],
  "grammarPoints": [
    {
      "ruleTitle": string,
      "explanationUrdu": string,
      "explanationEnglish": string,
      "exampleFromText": string
    }
  ],
  "readingQuestions": [
    {
      "question": string,
      "options": [string],
      "correctAnswerIndex": number,
      "explanation": string
    }
  ],
  "speakingChallenge": {
    "promptGerman": string,
    "promptUrdu": string,
    "hint": string
  }
}
Only output JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Document analyze error:", error);
    res.status(500).json({
      error: "Document analysis failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 10. AI Error Notebook Practice Quiz Generator
app.post("/api/gemini/practice-mistakes", async (req, res) => {
  try {
    const { mistakesList, userLevel = "A1" } = req.body;
    const ai = getAIClient();

    const prompt = `You are a German Language Adaptive Coach.
The user has logged these personal German mistakes into their Error Notebook:
${JSON.stringify(mistakesList || [])}

Generate 5 high-yield practice quiz questions designed specifically to test and reinforce the corrected concepts of these mistakes.
Include explanations in Urdu and English.

Return a valid JSON object:
{
  "quizTitle": "Personalized Error Mastery Quiz",
  "questions": [
    {
      "id": number,
      "mistakeTargeted": string,
      "questionGerman": string (e.g. fill in the blank with '___' or choose correct sentence),
      "questionUrdu": string,
      "options": [string],
      "correctIndex": number,
      "explanationUrdu": string,
      "explanationEnglish": string,
      "ruleReminder": string
    }
  ]
}
Only output JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Practice mistakes error:", error);
    res.status(500).json({
      error: "Failed to generate mistake practice quiz",
      message: error?.message || "Unknown error",
    });
  }
});

// 11. AI Voice 4-Dimensional Analysis Engine
app.post("/api/gemini/voice-conversation-analyze", async (req, res) => {
  try {
    const { spokenText, contextTopic, userLevel = "A1" } = req.body;
    const ai = getAIClient();

    const prompt = `You are a German Conversational Master and Phonetics Coach.
The user spoke this German sentence during live conversation:
User Spoke: "${spokenText}"
Context / Topic: "${contextTopic || "Daily life conversation"}"
Student Level: ${userLevel}

Provide an authentic German conversational response, along with a deep 4-dimensional score:
1. Pronunciation & Phonetics (0-100)
2. Grammar Accuracy (0-100)
3. Vocabulary Richness (0-100)
4. Conversational Fluency & Naturalness (0-100)

Return a valid JSON object:
{
  "overallScore": number,
  "pronunciationScore": number,
  "grammarScore": number,
  "vocabularyScore": number,
  "fluencyScore": number,
  "transcript": "${spokenText}",
  "aiResponseGerman": string (natural response in authentic German),
  "aiResponseUrdu": string,
  "aiResponseEnglish": string,
  "mistakesList": [
    {
      "original": string,
      "corrected": string,
      "explanationUrdu": string,
      "explanationEnglish": string
    }
  ],
  "acousticTip": string (Mouth/tongue positioning or phonetic tip in English and Urdu),
  "speakingPraise": string
}
Only output JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Voice conversation analyze error:", error);
    res.status(500).json({
      error: "Voice conversation analysis failed",
      message: error?.message || "Unknown error",
    });
  }
});

// 12. Placement Test Evaluation
app.post("/api/gemini/placement-test-evaluate", async (req, res) => {
  try {
    const { userAnswers, totalQuestions } = req.body;
    const ai = getAIClient();

    const prompt = `You are a CEFR Placement Test Specialist for German (A1, A2, B1, B2, C1).
The student completed an assessment with the following answers:
${JSON.stringify(userAnswers || [])}

Calculate their score out of ${totalQuestions || 10}, assign the exact CEFR level (A1, A2, B1, B2), identify their top strengths and weak areas, and generate a customized study plan summary.

Return a valid JSON object:
{
  "score": number,
  "totalQuestions": number,
  "assignedLevel": "A1" | "A2" | "B1" | "B2",
  "levelTitle": string (e.g. "Elementary German (A1)"),
  "strengths": [string],
  "weaknesses": [string],
  "recommendedStartUnit": string,
  "detailedAnalysis": string,
  "detailedAnalysisUrdu": string
}
Only output JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Placement test evaluation error:", error);
    res.status(500).json({
      error: "Placement evaluation failed",
      message: error?.message || "Unknown error",
    });
  }
});

// Vite middleware & Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LinguaDeutsch AI Server running on port ${PORT}`);
  });
}

startServer();
