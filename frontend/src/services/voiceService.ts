// Voice assistant service supporting Web Speech API (STT & TTS) with text input fallback

export interface VoiceCommandResult {
  action: 'navigate' | 'read_reminders' | 'unknown';
  target?: string;
  responseSpeech: string;
}

class VoiceService {
  private recognition: any = null;
  private isSupported = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.isSupported = true;
      }
    }
  }

  hasSpeechRecognition(): boolean {
    return this.isSupported;
  }

  listen(
    onResult: (transcript: string) => void,
    onError: (error: string) => void,
    onEnd: () => void,
    lang: string = 'en-US'
  ) {
    if (!this.recognition) {
      onError('Speech recognition not supported in this browser.');
      return;
    }

    this.recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-US';

    this.recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    this.recognition.onerror = (event: any) => {
      onError(event.error || 'Could not understand audio');
    };

    this.recognition.onend = () => {
      onEnd();
    };

    try {
      this.recognition.start();
    } catch (e) {
      console.warn('Recognition already started', e);
    }
  }

  stopListening() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {}
    }
  }

  speak(text: string, lang: string = 'en', onComplete?: () => void) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onComplete) onComplete();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.9; // Slightly slower for elderly clarity
    utterance.pitch = 1.0;

    if (onComplete) {
      utterance.onend = onComplete;
      utterance.onerror = onComplete;
    }

    window.speechSynthesis.speak(utterance);
  }

  processCommand(rawText: string): VoiceCommandResult {
    const text = rawText.toLowerCase().trim();

    if (text.includes('memory') || text.includes('याद') || text.includes('match')) {
      return {
        action: 'navigate',
        target: '/patient/games?game=memory_match',
        responseSpeech: 'Starting the Memory Match activity now. Enjoy matching the cards!',
      };
    }

    if (text.includes('attention') || text.includes('find') || text.includes('ध्यान')) {
      return {
        action: 'navigate',
        target: '/patient/games?game=attention_game',
        responseSpeech: 'Opening the Attention activity. Look for the unique object.',
      };
    }

    if (text.includes('pattern') || text.includes('पैटर्न') || text.includes('क्रम')) {
      return {
        action: 'navigate',
        target: '/patient/games?game=pattern_recognition',
        responseSpeech: 'Starting the Pattern Recognition activity.',
      };
    }

    if (text.includes('routine') || text.includes('दिनचर्या') || text.includes('daily')) {
      return {
        action: 'navigate',
        target: '/patient/games?game=routine_recall',
        responseSpeech: 'Opening your Daily Routine Recall exercise.',
      };
    }

    if (text.includes('read') && (text.includes('reminder') || text.includes('दवा'))) {
      return {
        action: 'read_reminders',
        responseSpeech: 'Here are your reminders for today.',
      };
    }

    if (text.includes('reminder') || text.includes('medicine') || text.includes('दवा')) {
      return {
        action: 'navigate',
        target: '/patient/reminders',
        responseSpeech: 'Taking you to your reminders and medicines.',
      };
    }

    if (text.includes('progress') || text.includes('score') || text.includes('प्रगति')) {
      return {
        action: 'navigate',
        target: '/patient/progress',
        responseSpeech: 'Here is your cognitive engagement and activity progress.',
      };
    }

    if (text.includes('start') || text.includes('today') || text.includes('activity') || text.includes('शुरू')) {
      return {
        action: 'navigate',
        target: '/patient/games',
        responseSpeech: 'Let us start your cognitive activities for today!',
      };
    }

    return {
      action: 'unknown',
      responseSpeech: "I understood: " + rawText + ". You can say 'Start memory game', 'Show my reminders', or 'Show my progress'.",
    };
  }
}

export const voiceService = new VoiceService();
