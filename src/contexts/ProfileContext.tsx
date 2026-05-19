import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type { UserProfile, TestAttempt, ResumableTest } from '../types';
import type { QuestionResult } from '../components/TestFlow';

export interface JourneyProgress {
  journeyId: string;
  completedSteps: string[];
  incorrectWords: Record<string, string[]>;
  reviewQueue: string[];
  questionResults?: Record<string, QuestionResult[]>;
}

interface ProfileContextType {
  profile: UserProfile | null;
  username: string | null;
  isAdmin: boolean;
  password: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  addVocabulary: (word: string, translation: string) => void;
  recordTestAttempt: (attempt: TestAttempt) => void;
  recordWordResult: (word: string, isCorrect: boolean) => void;
  incrementCorrectSentences: (count: number) => void;
  saveResumableTest: (data: ResumableTest) => void;
  clearResumableTest: (testId: string) => void;
  updateJourneyProgress: (journeyId: string, progress: JourneyProgress) => void;
  syncNow: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType>({} as ProfileContextType);

// ✅ Environment variable with fallback for local development
export const PROFILE_SERVER_BASE =
  import.meta.env.VITE_PROFILE_SERVER_BASE || 'https://192.168.68.123:5000';

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [username, setUsername] = useState<string | null>(
    () => localStorage.getItem('currentUsername')
  );
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState<string | null>(
    () => localStorage.getItem('currentPassword')
  );

  const serverSyncTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const syncProfile = useCallback(async (newProfile: UserProfile) => {
    if (!username || !password) return;
    localStorage.setItem(`userProfile_${username}`, JSON.stringify(newProfile));
    if (serverSyncTimer.current) clearTimeout(serverSyncTimer.current);
    serverSyncTimer.current = setTimeout(async () => {
      try {
        await fetch(`${PROFILE_SERVER_BASE}/profile?user=${encodeURIComponent(username)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Profile-Password': password,
          },
          body: JSON.stringify(newProfile),
        });
      } catch { /* ignore */ }
    }, 500);
  }, [username, password]);

  useEffect(() => {
    return () => {
      if (serverSyncTimer.current) clearTimeout(serverSyncTimer.current);
    };
  }, []);

  useEffect(() => {
    if (username && password) {
      login(username, password).catch(() => {
        setUsername(null);
        setPassword(null);
        localStorage.removeItem('currentUsername');
        localStorage.removeItem('currentPassword');
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const login = useCallback(async (user: string, pass: string) => {
    const resp = await fetch(`${PROFILE_SERVER_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user, password: pass }),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: 'Login failed' }));
      throw new Error(err.error || 'Login failed');
    }
    const newProfile: UserProfile = await resp.json();
    if (!newProfile.journeyProgress || typeof newProfile.journeyProgress !== 'object') {
      newProfile.journeyProgress = {};
    }
    setProfile(newProfile);
    setUsername(user);
    setPassword(pass);
    setIsAdmin(newProfile.isAdmin ?? false);
    localStorage.setItem('currentUsername', user);
    localStorage.setItem('currentPassword', pass);
    localStorage.setItem(`userProfile_${user}`, JSON.stringify(newProfile));
  }, []);

  const logout = useCallback(() => {
    setProfile(null);
    setUsername(null);
    setPassword(null);
    setIsAdmin(false);
    localStorage.removeItem('currentUsername');
    localStorage.removeItem('currentPassword');
  }, []);

  const updateProfile = useCallback((updater: (prev: UserProfile) => UserProfile) => {
    setProfile(prev => {
      if (!prev) return prev;
      const next = updater(prev);
      next.lastActive = new Date().toISOString();
      syncProfile(next);
      return next;
    });
  }, [syncProfile]);

  const addVocabulary = useCallback((word: string, translation: string) => {
    updateProfile(prev => {
      const exists = prev.vocabulary.some(v => v.word === word);
      if (exists) return prev;
      return { ...prev, vocabulary: [...prev.vocabulary, { word, translation }] };
    });
  }, [updateProfile]);

  const recordTestAttempt = useCallback((attempt: TestAttempt) => {
    updateProfile(prev => {
      const history = { ...prev.testHistory };
      if (!history[attempt.testId]) history[attempt.testId] = [];
      history[attempt.testId] = [...history[attempt.testId], attempt];
      return { ...prev, testHistory: history };
    });
  }, [updateProfile]);

  const recordWordResult = useCallback((word: string, isCorrect: boolean) => {
    updateProfile(prev => ({
      ...prev,
      wordStatus: {
        ...prev.wordStatus,
        [word]: isCorrect ? 'correct' : 'incorrect',
      },
    }));
  }, [updateProfile]);

  const incrementCorrectSentences = useCallback((count: number) => {
    updateProfile(prev => ({
      ...prev,
      correctSentences: prev.correctSentences + count,
    }));
  }, [updateProfile]);

  const saveResumableTest = useCallback((data: ResumableTest) => {
    updateProfile(prev => ({
      ...prev,
      resumableTests: {
        ...prev.resumableTests,
        [data.testId]: data,
      },
    }));
  }, [updateProfile]);

  const clearResumableTest = useCallback((testId: string) => {
    updateProfile(prev => {
      const updated = { ...prev.resumableTests };
      delete updated[testId];
      return { ...prev, resumableTests: updated };
    });
  }, [updateProfile]);

  const updateJourneyProgress = useCallback((journeyId: string, progress: JourneyProgress) => {
    updateProfile(prev => ({
      ...prev,
      journeyProgress: {
        ...(prev.journeyProgress || {}),
        [journeyId]: progress,
      },
    }));
  }, [updateProfile]);

  const syncNow = useCallback(async () => {
    if (!username || !password || !profile) return;
    if (serverSyncTimer.current) {
      clearTimeout(serverSyncTimer.current);
      serverSyncTimer.current = null;
    }
    try {
      await fetch(`${PROFILE_SERVER_BASE}/profile?user=${encodeURIComponent(username)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Profile-Password': password,
        },
        body: JSON.stringify(profile),
      });
    } catch { /* ignore */ }
  }, [profile, username, password]);

  return (
    <ProfileContext.Provider value={{
      profile,
      username,
      isAdmin,
      password,
      login,
      logout,
      addVocabulary,
      recordTestAttempt,
      recordWordResult,
      incrementCorrectSentences,
      saveResumableTest,
      clearResumableTest,
      updateJourneyProgress,
      syncNow,
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);