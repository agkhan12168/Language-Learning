/**
 * Speech Service: High-quality German TTS, Web Speech recognition,
 * and AudioContext PCM player for Gemini TTS responses.
 */

// Playback via Gemini TTS PCM or Web SpeechSynthesis
class SpeechService {
  private audioCtx: AudioContext | null = null;
  private isSpeaking: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  // Initialize Web Audio Context lazily on user gesture
  private getAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.audioCtx = new AudioContextClass({ sampleRate: 24000 });
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  // Play base64 PCM 24kHz audio from Gemini TTS
  public async playPcmBase64(base64Data: string): Promise<void> {
    try {
      this.stop();
      const ctx = this.getAudioContext();
      const binaryString = atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Convert 16-bit PCM little-endian to Float32Array
      const int16Array = new Int16Array(bytes.buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }

      const audioBuffer = ctx.createBuffer(1, float32Array.length, 24000);
      audioBuffer.getChannelData(0).set(float32Array);

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      this.isSpeaking = true;

      return new Promise((resolve) => {
        source.onended = () => {
          this.isSpeaking = false;
          resolve();
        };
        source.start();
      });
    } catch (err) {
      console.warn("PCM audio playback failed, falling back to synthesis", err);
    }
  }

  // Native Browser Speech Synthesis with high-quality German voice detection
  public speakGerman(
    text: string,
    options: {
      rate?: number; // 0.7 for slow mode, 1.0 for normal
      pitch?: number;
      onEnd?: () => void;
      onStart?: () => void;
    } = {}
  ): void {
    if (!("speechSynthesis" in window)) {
      console.warn("SpeechSynthesis not supported in this browser.");
      options.onEnd?.();
      return;
    }

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = options.rate || 0.95;
    utterance.pitch = options.pitch || 1.0;

    // Pick best German voice
    const voices = window.speechSynthesis.getVoices();
    const deVoice =
      voices.find((v) => v.lang.startsWith("de") && (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Premium"))) ||
      voices.find((v) => v.lang.startsWith("de")) ||
      null;

    if (deVoice) {
      utterance.voice = deVoice;
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
      options.onStart?.();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.currentUtterance = null;
      options.onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn("SpeechSynthesis error:", e);
      this.isSpeaking = false;
      this.currentUtterance = null;
      options.onEnd?.();
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  // Speak in other languages (Urdu, Punjabi, English, etc.)
  public speakInLang(
    text: string,
    langCode: string = "ur-PK",
    options: { rate?: number; onEnd?: () => void } = {}
  ): void {
    if (!("speechSynthesis" in window)) return;
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    utterance.rate = options.rate || 0.95;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(langCode.toLowerCase().slice(0, 2)));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      this.isSpeaking = false;
      options.onEnd?.();
    };

    this.isSpeaking = true;
    window.speechSynthesis.speak(utterance);
  }

  public stop(): void {
    if ("speechSynthesis" in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.currentUtterance = null;
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking || ("speechSynthesis" in window && window.speechSynthesis.speaking);
  }
}

export const speechService = new SpeechService();

// Speech Recognition Wrapper (Web Speech API)
export class SpeechRecognitionHelper {
  private recognition: any = null;
  private isListening: boolean = false;

  constructor(private lang: string = "de-DE") {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRec) {
      this.recognition = new SpeechRec();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = lang;
    }
  }

  public isSupported(): boolean {
    return !!this.recognition;
  }

  public setLanguage(lang: string): void {
    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }

  public startListening(callbacks: {
    onResult: (transcript: string, isFinal: boolean) => void;
    onError: (err: any) => void;
    onEnd: () => void;
  }): void {
    if (!this.recognition) {
      callbacks.onError(new Error("Speech recognition is not supported in this browser"));
      return;
    }

    if (this.isListening) {
      this.stopListening();
    }

    this.recognition.onresult = (event: any) => {
      let finalTranscript = "";
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      const text = finalTranscript || interimTranscript;
      callbacks.onResult(text, !!finalTranscript);
    };

    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      callbacks.onError(event);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      callbacks.onEnd();
    };

    try {
      this.recognition.start();
      this.isListening = true;
    } catch (e) {
      console.warn("Recognition start error:", e);
      this.isListening = false;
      callbacks.onError(e);
    }
  }

  public stopListening(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
      this.isListening = false;
    }
  }
}
