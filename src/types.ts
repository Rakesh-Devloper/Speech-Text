export type Theme = 'light' | 'dark';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export interface Transcript {
  id: string;
  title: string;
  text: string;
  languageCode: string;
  createdAt: string; // ISO String
  duration: number; // In seconds
  wordCount: number;
  charCount: number;
  sentenceCount: number;
}

export interface Settings {
  autoSave: boolean;
  interimResults: boolean;
  continuous: boolean;
  autoCapitalize: boolean;
  fontSize: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  defaultLanguage: string;
  theme: Theme;
}

export interface AppState {
  settings: Settings;
  transcripts: Transcript[];
  activeTranscript: Transcript | null;
  theme: Theme;
}
