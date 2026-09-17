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

    this.recognition.lang = lang === 'hi' ? 'hi-IN' : lang === 'as' ? 'as-IN' : 'en-US';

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
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'as' ? 'as-IN' : 'en-US';
    utterance.rate = 0.9; // Slightly slower for elderly clarity
    utterance.pitch = 1.0;

    if (onComplete) {
      utterance.onend = onComplete;
      utterance.onerror = onComplete;
    }

    window.speechSynthesis.speak(utterance);
  }

  processCommand(rawText: string, lang: string = 'en'): VoiceCommandResult {
    const text = rawText.toLowerCase().trim();

    if (text.includes('memory') || text.includes('याद') || text.includes('match') || text.includes('স্মৃতি') || text.includes('মনত')) {
      const speech =
        lang === 'as'
          ? 'স্মৃতি মিলোৱা খেল আৰম্ভ কৰা হৈছে।'
          : lang === 'hi'
          ? 'स्मृति मिलान खेल शुरू किया जा रहा है।'
          : 'Starting the Memory Match activity now. Enjoy matching the cards!';
      return {
        action: 'navigate',
        target: '/patient/games?game=memory_match',
        responseSpeech: speech,
      };
    }

    if (text.includes('attention') || text.includes('find') || text.includes('ध्यान') || text.includes('মনোযোগ') || text.includes('বিচাৰ')) {
      const speech =
        lang === 'as'
          ? 'মনোযোগ খেল খোলা হৈছে। পৃথক বস্তুটো বিচাৰি উলিয়াওক।'
          : lang === 'hi'
          ? 'एकाग्रता गतिविधि खोली जा रही है। भिन्न वस्तु पहचानें।'
          : 'Opening the Attention activity. Look for the unique object.';
      return {
        action: 'navigate',
        target: '/patient/games?game=attention_game',
        responseSpeech: speech,
      };
    }

    if (text.includes('pattern') || text.includes('पैटर्न') || text.includes('क्रम') || text.includes('আৰ্হি') || text.includes('ছন্দ')) {
      const speech =
        lang === 'as'
          ? 'আৰ্হি চিনাক্তকৰণ খেল আৰম্ভ কৰা হৈছে।'
          : lang === 'hi'
          ? 'पैटर्न पहचान गतिविधि शुरू की जा रही है।'
          : 'Starting the Pattern Recognition activity.';
      return {
        action: 'navigate',
        target: '/patient/games?game=pattern_recognition',
        responseSpeech: speech,
      };
    }

    if (text.includes('routine') || text.includes('दिनचर्या') || text.includes('daily') || text.includes('কাৰ্য্যসূচী') || text.includes('দিনচৰ্যা')) {
      const speech =
        lang === 'as'
          ? 'দৈনন্দিন দিনচৰ্যা সোঁৱৰণ খেল খোলা হৈছে।'
          : lang === 'hi'
          ? 'दैनिक दिनचर्या स्मरण अभ्यास खोला जा रहा है।'
          : 'Opening your Daily Routine Recall exercise.';
      return {
        action: 'navigate',
        target: '/patient/games?game=routine_recall',
        responseSpeech: speech,
      };
    }

    if ((text.includes('read') || text.includes('কওক') || text.includes('কোৱা') || text.includes('बताओ')) && (text.includes('reminder') || text.includes('দवा') || text.includes('ঔষধ') || text.includes('সোঁৱৰণি'))) {
      const speech =
        lang === 'as'
          ? 'আজিৰ বাবে আপোনাৰ সোঁৱৰণিসমূহ ইয়াত দিয়া হ’ল।'
          : lang === 'hi'
          ? 'आज के लिए आपकी दवाइयां और रिमाइंडर यहाँ हैं।'
          : 'Here are your reminders for today.';
      return {
        action: 'read_reminders',
        responseSpeech: speech,
      };
    }

    if (text.includes('reminder') || text.includes('medicine') || text.includes('दवा') || text.includes('সোঁৱৰণি') || text.includes('ঔষধ') || text.includes('দৰব')) {
      const speech =
        lang === 'as'
          ? 'আপোনাৰ সোঁৱৰণি আৰু ঔষধৰ পৃষ্ঠালৈ লৈ যোৱা হৈছে।'
          : lang === 'hi'
          ? 'आपके रिमाइंडर व दवाई पृष्ठ पर ले जाया जा रहा है।'
          : 'Taking you to your reminders and medicines.';
      return {
        action: 'navigate',
        target: '/patient/reminders',
        responseSpeech: speech,
      };
    }

    if (text.includes('progress') || text.includes('score') || text.includes('प्रगति') || text.includes('অগ্ৰগতি') || text.includes('নম্বৰ')) {
      const speech =
        lang === 'as'
          ? 'আপোনাৰ বৌদ্ধিক সক্ৰিয়তা আৰু অগ্ৰগতিৰ খতিয়ান ইয়াত আছে।'
          : lang === 'hi'
          ? 'यहाँ आपकी संज्ञानात्मक गतिविधि व प्रगति का विवरण है।'
          : 'Here is your cognitive engagement and activity progress.';
      return {
        action: 'navigate',
        target: '/patient/progress',
        responseSpeech: speech,
      };
    }

    if (text.includes('start') || text.includes('today') || text.includes('activity') || text.includes('शुरू') || text.includes('খেল') || text.includes('আৰম্ভ')) {
      const speech =
        lang === 'as'
          ? 'আজিৰ বৌদ্ধিক খেলসমূহ আৰম্ভ কৰোঁ আহক!'
          : lang === 'hi'
          ? 'चलिए आज की संज्ञानात्मक गतिविधियाँ शुरू करते हैं!'
          : 'Let us start your cognitive activities for today!';
      return {
        action: 'navigate',
        target: '/patient/games',
        responseSpeech: speech,
      };
    }

    const fallbackSpeech =
      lang === 'as'
        ? "মই বুজি পালোঁ: " + rawText + "। আপুনি কব পাৰে 'স্মৃতি খেল আৰম্ভ কৰক', 'মোৰ সোঁৱৰণি দেখুওৱা', বা 'মোৰ অগ্ৰগতি দেখুওৱা'।"
        : lang === 'hi'
        ? "मैंने समझा: " + rawText + "। आप कह सकते हैं: 'स्मृति खेल शुरू करें', 'मेरी दवाइयां दिखाएं', या 'मेरी प्रगति दिखाएं'। "
        : "I understood: " + rawText + ". You can say 'Start memory game', 'Show my reminders', or 'Show my progress'.";

    return {
      action: 'unknown',
      responseSpeech: fallbackSpeech,
    };
  }
}

export const voiceService = new VoiceService();
