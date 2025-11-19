import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Analyzer functions
  analyzeText: (text: string) => ipcRenderer.invoke('analyze-text', text),
  analyzeBatch: (texts: string[]) => ipcRenderer.invoke('analyze-batch', texts),

  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  setSettings: (settings: any) => ipcRenderer.invoke('set-settings', settings),

  // Notifications
  showNotification: (title: string, body: string) =>
    ipcRenderer.invoke('show-notification', title, body),

  // App info
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),

  // External links
  openExternal: (url: string) => ipcRenderer.invoke('open-external', url),

  // Update listeners
  onUpdateStatus: (callback: (status: string) => void) => {
    ipcRenderer.on('update-status', (_event, status) => callback(status));
  },
  onUpdateProgress: (callback: (progress: number) => void) => {
    ipcRenderer.on('update-progress', (_event, progress) => callback(progress));
  },

  // Remove listeners
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  },
});

// Type definitions for TypeScript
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

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
