import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Settings, Transcript, Theme } from '../types';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
  transcripts: Transcript[];
  addTranscript: (text: string, title: string, languageCode: string, duration: number) => Transcript;
  updateTranscript: (id: string, updates: Partial<Transcript>) => void;
  deleteTranscript: (id: string) => void;
  deleteAllTranscripts: () => void;
  duplicateTranscript: (id: string) => void;
  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  activeTranscript: Transcript | null;
  setActiveTranscript: (transcript: Transcript | null) => void;
}

const DEFAULT_SETTINGS: Settings = {
  autoSave: true,
  interimResults: true,
  continuous: true,
  autoCapitalize: true,
  fontSize: 'base',
  defaultLanguage: 'en-US',
  theme: 'light',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load settings from localStorage or fallback
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem('s2t_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Load transcripts from localStorage
  const [transcripts, setTranscripts] = useState<Transcript[]>(() => {
    try {
      const saved = localStorage.getItem('s2t_transcripts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeTranscript, setActiveTranscript] = useState<Transcript | null>(null);
  const [theme, setThemeState] = useState<Theme>(settings.theme);

  // Sync settings to localStorage
  useEffect(() => {
    localStorage.setItem('s2t_settings', JSON.stringify(settings));
  }, [settings]);

  // Sync transcripts to localStorage
  useEffect(() => {
    localStorage.setItem('s2t_transcripts', JSON.stringify(transcripts));
  }, [transcripts]);

  // Sync theme to DOM element and state
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    // Sync to settings
    if (settings.theme !== theme) {
      setSettings(prev => ({ ...prev, theme }));
    }
  }, [theme]);

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...updates };
      if (updates.theme) {
        setThemeState(updates.theme);
      }
      return updated;
    });
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  // Toast functions
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 5);
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Word count and analytics helper
  const computeAnalytics = (text: string) => {
    const cleanText = text.trim();
    const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
    const charCount = text.length;
    const sentenceCount = cleanText ? cleanText.split(/[.!?]+/).filter(Boolean).length : 0;
    return { wordCount, charCount, sentenceCount };
  };

  // Transcripts actions
  const addTranscript = (
    text: string,
    title: string,
    languageCode: string,
    duration: number
  ) => {
    const analytics = computeAnalytics(text);
    const newTranscript: Transcript = {
      id: 'tx_' + Date.now().toString() + Math.random().toString(36).substr(2, 5),
      title: title || `Transcript - ${new Date().toLocaleDateString()}`,
      text,
      languageCode,
      createdAt: new Date().toISOString(),
      duration,
      ...analytics,
    };

    setTranscripts(prev => [newTranscript, ...prev]);
    addToast('Transcript saved successfully!', 'success');
    return newTranscript;
  };

  const updateTranscript = (id: string, updates: Partial<Transcript>) => {
    setTranscripts(prev =>
      prev.map(tx => {
        if (tx.id === id) {
          const merged = { ...tx, ...updates };
          // If text is updated, recalculate word counts
          if (updates.text !== undefined) {
            const analytics = computeAnalytics(updates.text);
            Object.assign(merged, analytics);
          }
          return merged;
        }
        return tx;
      })
    );
  };

  const deleteTranscript = (id: string) => {
    setTranscripts(prev => prev.filter(tx => tx.id !== id));
    addToast('Transcript deleted.', 'info');
  };

  const deleteAllTranscripts = () => {
    setTranscripts([]);
    addToast('All transcripts deleted.', 'info');
  };

  const duplicateTranscript = (id: string) => {
    const original = transcripts.find(tx => tx.id === id);
    if (!original) return;

    const copy: Transcript = {
      ...original,
      id: 'tx_' + Date.now().toString() + Math.random().toString(36).substr(2, 5),
      title: `${original.title} (Copy)`,
      createdAt: new Date().toISOString(),
    };

    setTranscripts(prev => [copy, ...prev]);
    addToast('Transcript duplicated!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        settings,
        updateSettings,
        transcripts,
        addTranscript,
        updateTranscript,
        deleteTranscript,
        deleteAllTranscripts,
        duplicateTranscript,
        toasts,
        addToast,
        removeToast,
        theme,
        setTheme,
        activeTranscript,
        setActiveTranscript,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};


export default AppContext;