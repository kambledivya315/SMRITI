import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { AppLayout } from './layouts/AppLayout';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

// Patient Views
import { PatientDashboard } from './pages/patient/PatientDashboard';
import { PatientGames } from './pages/patient/PatientGames';
import { PatientReminders } from './pages/patient/PatientReminders';
import { PatientProgress } from './pages/patient/PatientProgress';
import { PatientProfile } from './pages/patient/PatientProfile';

// Caregiver Views
import { CaregiverDashboard } from './pages/caregiver/CaregiverDashboard';
import { PatientDetailView } from './pages/caregiver/PatientDetailView';
import { CaregiverAlerts } from './pages/caregiver/CaregiverAlerts';
import { CaregiverReports } from './pages/caregiver/CaregiverReports';

// Healthcare & Admin Views
import { HealthcareDashboard } from './pages/healthcare/HealthcareDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <AccessibilityProvider>
            <Routes>
              <Route path="/" element={<AppLayout />}>
                {/* Public Routes */}
                <Route index element={<LandingPage onOpenVoice={() => {}} />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="privacy" element={<PrivacyPolicy />} />

                {/* Patient Routes */}
                <Route path="patient/dashboard" element={<PatientDashboard onOpenVoice={() => {}} />} />
                <Route path="patient/games" element={<PatientGames />} />
                <Route path="patient/reminders" element={<PatientReminders />} />
                <Route path="patient/progress" element={<PatientProgress />} />
                <Route path="patient/profile" element={<PatientProfile />} />

                {/* Caregiver Routes */}
                <Route path="caregiver/dashboard" element={<CaregiverDashboard />} />
                <Route path="caregiver/patients" element={<CaregiverDashboard />} />
                <Route path="caregiver/patient/:id" element={<PatientDetailView />} />
                <Route path="caregiver/alerts" element={<CaregiverAlerts />} />
                <Route path="caregiver/progress" element={<CaregiverDashboard />} />
                <Route path="caregiver/reports" element={<CaregiverReports />} />

                {/* Healthcare Worker Routes */}
                <Route path="healthcare/dashboard" element={<HealthcareDashboard />} />
                <Route path="healthcare/assigned" element={<HealthcareDashboard />} />
                <Route path="healthcare/analytics" element={<HealthcareDashboard />} />
                <Route path="healthcare/reports" element={<CaregiverReports />} />

                {/* Admin Routes */}
                <Route path="admin/dashboard" element={<AdminDashboard />} />
                <Route path="admin/users" element={<AdminDashboard />} />
                <Route path="admin/games" element={<AdminDashboard />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </AccessibilityProvider>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
