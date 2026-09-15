import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { DEMO_USERS } from '../data/seedDemoData';

interface AuthContextType {
  currentUser: UserProfile | null;
  currentRole: UserRole;
  isDemoMode: boolean;
  loginAsDemo: (role: UserRole) => void;
  logout: () => void;
  updateUserLanguage: (lang: 'en' | 'hi') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('smriti_auth_user');
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEMO_USERS.patient; // Default to Anita Devi for immediate judge testing
  });

  const [isDemoMode] = useState<boolean>(true);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('smriti_auth_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('smriti_auth_user');
    }
  }, [currentUser]);

  const loginAsDemo = (role: UserRole) => {
    const user = DEMO_USERS[role] || DEMO_USERS.patient;
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUserLanguage = (lang: 'en' | 'hi') => {
    if (currentUser) {
      const updated = { ...currentUser, language: lang };
      setCurrentUser(updated);
    }
  };

  const currentRole: UserRole = currentUser?.role || 'patient';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        currentRole,
        isDemoMode,
        loginAsDemo,
        logout,
        updateUserLanguage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
