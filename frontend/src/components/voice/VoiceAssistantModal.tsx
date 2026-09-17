import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Volume2, Send, Sparkles } from 'lucide-react';
import { Modal } from '../common/Modal';
import { voiceService } from '../../services/voiceService';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose }) => {
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [manualInput, setManualInput] = useState('');
  const [assistantReply, setAssistantReply] = useState(
    'Hello! How may I assist you today? You can say "Start memory game", "Read my reminders", or "Show my progress".'
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setAssistantReply(
        language === 'as'
          ? 'নমস্কাৰ! মই আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ? আপুনি কব পাৰে: "স্মৃতি খেল আৰম্ভ কৰক", "মোৰ সোঁৱৰণি কোৱা", বা "মোৰ অগ্ৰগতি দেখুওৱা"।'
          : language === 'hi'
          ? 'नमस्ते! मैं आपकी क्या सहायता कर सकता हूँ? आप कह सकते हैं: "स्मृति खेल शुरू करें", "मेरी दवाइयां बताएं", या "मेरी प्रगति दिखाएं"।'
          : 'Hello! How may I assist you today? You can say "Start memory game", "Read my reminders", or "Show my progress".'
      );
      setSpokenText('');
      setManualInput('');
    }
  }, [isOpen, language]);

  const handleStartListening = () => {
    setIsListening(true);
    setSpokenText(
      language === 'as'
        ? 'শুনি আছোঁ... (Listening...)'
        : language === 'hi'
        ? 'सुन रहे हैं... (Listening...)'
        : 'Listening... (Speak naturally)'
    );

    voiceService.listen(
      (transcript) => {
        setIsListening(false);
        setSpokenText(transcript);
        handleExecuteCommand(transcript);
      },
      (error) => {
        setIsListening(false);
        setSpokenText('');
        setAssistantReply(
          language === 'as'
            ? 'স্পষ্টকৈ শুনি পোৱা নগ’ল। অনুগ্ৰহ কৰি পুনৰ চেষ্টা কৰক বা তলত লিখক।'
            : language === 'hi'
            ? 'स्पष्ट सुनाई नहीं दिया। कृपया पुनः प्रयास करें या नीचे टाइप करें।'
            : 'Could not hear clearly. Please try again or type below.'
        );
      },
      () => {
        setIsListening(false);
      },
      language
    );
  };

  const handleStopListening = () => {
    voiceService.stopListening();
    setIsListening(false);
  };

  const handleExecuteCommand = async (command: string) => {
    const result = voiceService.processCommand(command, language);
    setAssistantReply(result.responseSpeech);

    setIsSpeaking(true);
    voiceService.speak(result.responseSpeech, language, () => {
      setIsSpeaking(false);
    });

    if (result.action === 'read_reminders') {
      const reminders = await api.getReminders('patient-anita-101');
      const pendingList = reminders.filter(r => r.status === 'pending');
      let text = '';
      if (pendingList.length > 0) {
        if (language === 'as') {
          text = `আপোনাৰ ${pendingList.length} টা সোঁৱৰণি বাকী আছে: ` + pendingList.map(r => `${r.title} ${r.time} বজাত`).join(', ');
        } else if (language === 'hi') {
          text = `आपके ${pendingList.length} रिमाइंडर शेष हैं: ` + pendingList.map(r => `${r.title} ${r.time} बजे`).join(', ');
        } else {
          text = `You have ${pendingList.length} reminders pending: ` + pendingList.map(r => `${r.title} at ${r.time}`).join(', ');
        }
      } else {
        if (language === 'as') {
          text = 'আজিৰ সকলো সোঁৱৰণি সম্পন্ন হ’ল। অতি উত্তম!';
        } else if (language === 'hi') {
          text = 'आज के आपके सभी रिमाइंडर पूरे हो गए हैं। बहुत बढ़िया!';
        } else {
          text = 'All your reminders for today are completed. Well done!';
        }
      }
      setAssistantReply(text);
      setIsSpeaking(true);
      voiceService.speak(text, language, () => setIsSpeaking(false));
    } else if (result.action === 'navigate' && result.target) {
      setTimeout(() => {
        onClose();
        navigate(result.target!);
      }, 1200);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    const cmd = manualInput.trim();
    setSpokenText(cmd);
    setManualInput('');
    handleExecuteCommand(cmd);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="SMRITI Voice Companion (आवाज सहायक)" maxWidth="md">
      <div className="flex flex-col items-center text-center space-y-6">
        {/* Animated Listening Avatar */}
        <div className="relative">
          <div
            className={`w-28 h-28 rounded-full flex items-center justify-center transition-all ${
              isListening
                ? 'bg-teal-600 text-white ring-8 ring-teal-200 animate-pulse scale-105'
                : isSpeaking
                ? 'bg-sky-600 text-white ring-8 ring-sky-200'
                : 'bg-sky-100 text-sky-700'
            }`}
          >
            {isListening ? (
              <Mic className="w-12 h-12 animate-bounce" />
            ) : isSpeaking ? (
              <Volume2 className="w-12 h-12 animate-pulse" />
            ) : (
              <Mic className="w-12 h-12" />
            )}
          </div>
          <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-md">
            <Sparkles className="w-5 h-5 text-amber-500" />
          </div>
        </div>

        {/* Status Text */}
        <div className="min-h-[48px] flex items-center justify-center">
          {spokenText ? (
            <p className="text-xl font-bold text-slate-800 italic">“{spokenText}”</p>
          ) : (
            <p className="text-lg font-medium text-slate-500">
              {isListening ? 'Listening... Speak naturally.' : 'Tap microphone to speak'}
            </p>
          )}
        </div>

        {/* Assistant Response bubble */}
        <div className="w-full p-4 bg-sky-50 rounded-2xl border border-sky-200 text-sky-900 text-base md:text-lg leading-relaxed text-left flex items-start space-x-3">
          <Volume2 className="w-6 h-6 text-sky-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-xs uppercase tracking-wider text-sky-600 mb-1">Companion Response</p>
            <p>{assistantReply}</p>
          </div>
        </div>

        {/* Big Mic Button */}
        <div className="flex items-center space-x-4">
          <button
            onClick={isListening ? handleStopListening : handleStartListening}
            className={`px-8 py-4 rounded-2xl text-xl font-bold flex items-center space-x-3 shadow-lg transition-transform active:scale-95 ${
              isListening
                ? 'bg-rose-600 hover:bg-rose-700 text-white ring-4 ring-rose-200'
                : 'bg-teal-700 hover:bg-teal-800 text-white ring-4 ring-teal-200'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-7 h-7" />
                <span>
                  {language === 'as' ? 'বন্ধ কৰক' : language === 'hi' ? 'रोकें' : 'Stop Listening'}
                </span>
              </>
            ) : (
              <>
                <Mic className="w-7 h-7" />
                <span>
                  {language === 'as' ? 'মাত দিয়ক' : language === 'hi' ? 'बोलना शुरू करें' : 'Start Speaking'}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="w-full">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            {language === 'as'
              ? 'দ্ৰুত নিৰ্দেশনা (Suggested Commands)'
              : language === 'hi'
              ? 'त्वरित आदेश (Suggested Commands)'
              : 'Suggested Quick Commands'}
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {(language === 'as'
              ? [
                  'স্মৃতি খেল আৰম্ভ কৰক',
                  'মোৰ সোঁৱৰণি কোৱা',
                  'মোৰ অগ্ৰগতি দেখুওৱা',
                  'মনোযোগ খেল',
                ]
              : language === 'hi'
              ? [
                  'स्मृति खेल शुरू करें',
                  'मेरी दवाइयां बताओ',
                  'मेरी प्रगति दिखाएं',
                  'एकाग्रता खेल',
                ]
              : [
                  'Start memory game',
                  'Read my reminders',
                  'Show my progress',
                  'Start attention game',
                ]
            ).map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  setSpokenText(cmd);
                  handleExecuteCommand(cmd);
                }}
                className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-sky-100 hover:text-sky-800 rounded-xl text-slate-700 font-medium transition-colors border border-slate-200"
              >
                “{cmd}”
              </button>
            ))}
          </div>
        </div>

        {/* Graceful Keyboard / Text Input Fallback */}
        <form onSubmit={handleManualSubmit} className="w-full flex items-center space-x-2 pt-2 border-t border-slate-100">
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder={
              language === 'as'
                ? 'অথবা ইয়াত টাইপ কৰক...'
                : language === 'hi'
                ? 'या यहाँ टाइप करें...'
                : 'Or type your command here...'
            }
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-slate-800 text-base"
          />
          <button
            type="submit"
            className="p-3 bg-sky-700 hover:bg-sky-800 text-white rounded-xl shadow-xs"
            aria-label="Send text command"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </Modal>
  );
};
