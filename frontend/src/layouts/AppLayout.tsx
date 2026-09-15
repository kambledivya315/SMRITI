import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { Footer } from '../components/layout/Footer';
import { OfflineBanner } from '../components/common/OfflineBanner';
import { VoiceAssistantModal } from '../components/voice/VoiceAssistantModal';

export const AppLayout: React.FC = () => {
  const [voiceOpen, setVoiceOpen] = useState(false);
  const location = useLocation();

  const isLandingPage = location.pathname === '/';
  const isLoginPage = location.pathname === '/login';
  const isPrivacyPage = location.pathname === '/privacy';

  const showSidebar = !isLandingPage && !isLoginPage && !isPrivacyPage;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Real-time PWA offline status & auto-sync banner */}
      <OfflineBanner />

      {/* Global Navigation */}
      <Navbar onOpenVoice={() => setVoiceOpen(true)} />

      {/* Body with optional Sidebar */}
      <div className="flex-1 flex flex-col md:flex-row">
        {showSidebar && <Sidebar onOpenVoice={() => setVoiceOpen(true)} />}
        <main className="flex-1 pb-16 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Global Footer */}
      <Footer />

      {/* Voice Assistant Modal */}
      <VoiceAssistantModal isOpen={voiceOpen} onClose={() => setVoiceOpen(false)} />
    </div>
  );
};
