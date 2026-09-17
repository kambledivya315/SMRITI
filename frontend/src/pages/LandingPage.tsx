import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Brain,
  Mic,
  WifiOff,
  HeartHandshake,
  Pill,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Activity,
  MapPin,
  CheckCircle,
  PlayCircle,
  Users,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/common/Button';

export const LandingPage: React.FC<{ onOpenVoice: () => void }> = ({ onOpenVoice }) => {
  const { loginAsDemo } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLaunchDemo = (role: 'patient' | 'caregiver' = 'patient') => {
    loginAsDemo(role);
    if (role === 'patient') navigate('/patient/dashboard');
    else navigate('/caregiver/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-sky-50/80 via-white to-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-sky-100/90 text-sky-800 rounded-full text-sm font-extrabold shadow-xs tracking-wide">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>{t('sih_badge', 'SIH 2024 • Problem Statement 26003 (MDoNER)')}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 max-w-5xl mx-auto leading-tight">
            {t('hero_title_1', 'An Intelligent Companion for')}{' '}
            <span className="bg-gradient-to-r from-sky-700 via-teal-600 to-sky-800 bg-clip-text text-transparent">
              {t('hero_title_highlight', 'Cognitive Well-Being')}
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            {t(
              'hero_description',
              'SMRITI (স্মৃতি) combines personalized cognitive games, daily memory assistance, voice interaction, and caregiver monitoring to support elderly users—even in remote, low-connectivity environments of the North Eastern Region.'
            )}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              size="elderly"
              variant="primary"
              onClick={() => handleLaunchDemo('patient')}
              icon={<PlayCircle className="w-6 h-6" />}
              className="text-xl shadow-lg hover:shadow-xl"
            >
              {t('hero_demo_patient', 'Try Live Demo (Anita Devi, 68)')}
            </Button>
            <Button
              size="elderly"
              variant="secondary"
              onClick={() => handleLaunchDemo('caregiver')}
              icon={<Users className="w-6 h-6" />}
              className="text-xl"
            >
              {t('hero_caregiver_portal', 'Caregiver Portal')}
            </Button>
            <Button
              size="elderly"
              variant="outline"
              onClick={onOpenVoice}
              icon={<Mic className="w-6 h-6 text-teal-700" />}
            >
              {t('hero_voice_btn', 'Voice Assistant')}
            </Button>
          </div>

          {/* Quick Stat Pill */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{t('stat_offline_pwa', 'Offline-First PWA Sync')}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{t('stat_scikit_ai', 'Scikit-learn Adaptive AI')}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{t('stat_cultural_content', 'North Eastern Cultural Content')}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{t('stat_non_diagnostic', 'Non-Diagnostic Supportive Care')}</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-rose-600 font-bold text-sm tracking-wider uppercase">
                <span>{t('problem_badge', 'The Challenge in North East India')}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-snug">
                {t('problem_title', 'Geographic Isolation & Limited Early Cognitive Monitoring')}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t(
                  'problem_desc',
                  'Elderly populations in remote hilly terrains across Assam, Meghalaya, Nagaland, and neighbouring states frequently experience age-related cognitive decline with delayed intervention. Sporadic internet connectivity, language barriers, and lack of specialized geriatric counselors exacerbate isolation.'
                )}
              </p>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
                  <span className="text-2xl">⛰️</span>
                  <div>
                    <h4 className="font-bold text-slate-900">
                      {t('problem_himalayan_title', 'Intermittent Himalayan Connectivity')}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {t('problem_himalayan_desc', 'Cloud-dependent systems fail when rural networks go offline.')}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
                  <span className="text-2xl">🗣️</span>
                  <div>
                    <h4 className="font-bold text-slate-900">
                      {t('problem_fatigue_title', 'Cognitive Fatigue & Alien UI')}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {t('problem_fatigue_desc', 'Elderly dementia patients get frustrated by complex smartphone apps.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Problem Card */}
            <div className="bg-gradient-to-tr from-sky-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl space-y-6">
              <span className="text-xs uppercase font-bold tracking-widest text-teal-300">
                {t('mdoner_focus', 'MDoNER Priority Focus')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                {t('mdoner_title', 'Accessible, Culturally Rooted, and Non-Intimidating Support')}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {t(
                  'mdoner_desc',
                  'SIH Problem Statement 26003 calls for a compassionate platform that feels like an everyday family companion rather than a clinical medical scanner.'
                )}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <div className="text-3xl font-black text-teal-400">100%</div>
                  <div className="text-xs text-slate-300 font-medium mt-1">
                    {t('stat_offline_playable', 'Playable Offline')}
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-black text-sky-400">{t('stat_8_states', '8 States')}</div>
                  <div className="text-xs text-slate-300 font-medium mt-1">
                    {t('stat_ner_states', 'NER Cultural Adaptation')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. 6 CORE USPs */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Six Pillars of SMRITI Care
            </h2>
            <p className="text-lg text-slate-600">
              Purpose-built specifically for elderly accessibility, clinical gentleness, and regional resilience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* USP 1 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-14 h-14 bg-sky-100 text-sky-700 rounded-2xl flex items-center justify-center text-3xl">
                🧠
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Adaptive AI Cognitive Games</h3>
              <p className="text-slate-600 leading-relaxed">
                Python FastAPI & Scikit-learn microservice dynamically calibrates game difficulty based on
                real-time response speed, attempts, and historical cadence.
              </p>
            </div>

            {/* USP 2 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center text-3xl">
                🗣️
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Voice-Enabled Interaction</h3>
              <p className="text-slate-600 leading-relaxed">
                Hands-free speech recognition (STT) and voice replies (TTS) in English & Hindi with seamless
                fallback for low-literacy elderly participants.
              </p>
            </div>

            {/* USP 3 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center text-3xl">
                🌄
              </div>
              <h3 className="text-2xl font-bold text-slate-900">NER Cultural Content</h3>
              <p className="text-slate-600 leading-relaxed">
                Engages memories using familiar motifs: Assam tea leaves, Hornbill, Bihu Dhol, Living Root Bridges,
                and Muga silk weavers across all 8 North Eastern states.
              </p>
            </div>

            {/* USP 4 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center text-3xl">
                📶
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Offline-First PWA Sync</h3>
              <p className="text-slate-600 leading-relaxed">
                Service Worker + IndexedDB queue ensures games and reminders never interrupt when internet drops.
                Results automatically sync upon reconnection.
              </p>
            </div>

            {/* USP 5 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center text-3xl">
                👨‍👩‍👧
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Caregiver Monitoring</h3>
              <p className="text-slate-600 leading-relaxed">
                Family members receive supportive alerts when activity patterns change or medicine reminders are
                overdue, without triggering medical panic.
              </p>
            </div>

            {/* USP 6 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="w-14 h-14 bg-rose-100 text-rose-700 rounded-2xl flex items-center justify-center text-3xl">
                💊
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Memory & Daily Assistance</h3>
              <p className="text-slate-600 leading-relaxed">
                One-tap tracking for medications, hydration, physician reviews, and daily routines with spoken
                audio readouts and large button acknowledgments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5 PLAYABLE GAMES SHOWCASE */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Five Playable Cognitive Games
            </h2>
            <p className="text-lg text-slate-600">
              Targeting distinct cognitive domains: visual memory, pattern synthesis, attention, and chronological recall.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-4xl">🎴</div>
              <h4 className="text-xl font-bold text-slate-900">1. Memory Match</h4>
              <p className="text-sm text-slate-600">
                Card-flip pair discovery with 6, 12, or 18 cards showcasing North Eastern cultural motifs.
              </p>
              <button
                onClick={() => handleLaunchDemo('patient')}
                className="text-sm font-bold text-sky-700 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-4xl">🏺</div>
              <h4 className="text-xl font-bold text-slate-900">2. Object Memory</h4>
              <p className="text-sm text-slate-600">
                Timed visual memorization followed by delayed recognition among distractors.
              </p>
              <button
                onClick={() => handleLaunchDemo('patient')}
                className="text-sm font-bold text-sky-700 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-4xl">🧩</div>
              <h4 className="text-xl font-bold text-slate-900">3. Pattern Recognition</h4>
              <p className="text-sm text-slate-600">
                Sequence completion (shapes, colors, rhythm motifs) with dynamic difficulty scaling.
              </p>
              <button
                onClick={() => handleLaunchDemo('patient')}
                className="text-sm font-bold text-sky-700 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-4xl">🔍</div>
              <h4 className="text-xl font-bold text-slate-900">4. Attention Game</h4>
              <p className="text-sm text-slate-600">
                Odd-one-out visual search matrix evaluating target discrimination speed and accuracy.
              </p>
              <button
                onClick={() => handleLaunchDemo('patient')}
                className="text-sm font-bold text-sky-700 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-4xl">📅</div>
              <h4 className="text-xl font-bold text-slate-900">5. Daily Routine Recall</h4>
              <p className="text-sm text-slate-600">
                Memorize and reconstruct daily chronological routines (morning tea, medicine, walking).
              </p>
              <button
                onClick={() => handleLaunchDemo('patient')}
                className="text-sm font-bold text-sky-700 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Demo Launch Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-tr from-sky-700 to-teal-700 text-white flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-teal-200">Instant Access</span>
                <h4 className="text-2xl font-black mt-1">Ready to Explore?</h4>
                <p className="text-sm text-sky-100 mt-2">
                  Launch the patient dashboard pre-configured with Anita Devi's 14-day history.
                </p>
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleLaunchDemo('patient')}
                className="bg-white text-sky-900 hover:bg-sky-50 border-none"
              >
                Open Demo Patient
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="py-16 bg-gradient-to-r from-sky-800 via-teal-800 to-sky-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
            Experience SMRITI in Action
          </h2>
          <p className="text-lg md:text-xl text-sky-100 max-w-2xl mx-auto">
            Experience our role-based portals, voice assistant, offline gameplay, and caregiver dashboards.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button
              size="elderly"
              variant="primary"
              onClick={() => handleLaunchDemo('patient')}
              className="bg-white text-sky-900 hover:bg-sky-100"
            >
              Launch Patient Demo
            </Button>
            <Button
              size="elderly"
              variant="secondary"
              onClick={() => handleLaunchDemo('caregiver')}
            >
              Launch Caregiver Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
