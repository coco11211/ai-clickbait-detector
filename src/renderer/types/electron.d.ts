export interface AnalysisResult {
  text: string;
  isClickbait: boolean;
  confidence: number;
  score: number;
  features: ClickbaitFeatures;
  explanation: string;
  suggestions: string[];
}

export interface ClickbaitFeatures {
  hasExcessivePunctuation: boolean;
  hasAllCaps: boolean;
  hasNumbers: boolean;
  hasEmotionalWords: boolean;
  hasQuestions: boolean;
  hasSuspense: boolean;
  hasSuperlatives: boolean;
  sentimentScore: number;
  wordCount: number;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  autoAnalyze: boolean;
  sensitivity: number;
}

export interface ElectronAPI {
  analyzeText: (text: string) => Promise<AnalysisResult>;
  analyzeBatch: (texts: string[]) => Promise<AnalysisResult[]>;
  getSettings: () => Promise<AppSettings>;
  setSettings: (settings: Partial<AppSettings>) => Promise<boolean>;
  showNotification: (title: string, body: string) => Promise<void>;
  getAppVersion: () => Promise<string>;
  checkForUpdates: () => Promise<void>;
  openExternal: (url: string) => Promise<void>;
  onUpdateStatus: (callback: (status: string) => void) => void;
  onUpdateProgress: (callback: (progress: number) => void) => void;
  removeAllListeners: (channel: string) => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
