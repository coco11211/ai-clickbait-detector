import React, { useState, useEffect } from 'react';
import Analyzer from './components/Analyzer';
import Header from './components/Header';
import Settings from './components/Settings';
import History from './components/History';
import UpdateNotification from './components/UpdateNotification';
import './styles/App.css';

interface AnalysisResult {
  text: string;
  isClickbait: boolean;
  confidence: number;
  score: number;
  features: any;
  explanation: string;
  suggestions: string[];
  timestamp?: number;
}

interface AppSettings {
  theme: 'light' | 'dark';
  autoAnalyze: boolean;
  sensitivity: number;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analyzer' | 'history' | 'settings'>('analyzer');
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'light',
    autoAnalyze: true,
    sensitivity: 0.7,
  });
  const [appVersion, setAppVersion] = useState<string>('1.0.0');

  useEffect(() => {
    loadSettings();
    loadVersion();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  const loadSettings = async () => {
    try {
      const loadedSettings = await window.electronAPI.getSettings();
      setSettings(loadedSettings);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const loadVersion = async () => {
    try {
      const version = await window.electronAPI.getAppVersion();
      setAppVersion(version);
    } catch (error) {
      console.error('Error loading version:', error);
    }
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    const resultWithTimestamp = {
      ...result,
      timestamp: Date.now(),
    };
    setHistory(prev => [resultWithTimestamp, ...prev].slice(0, 100)); // Keep last 100
  };

  const handleSettingsChange = async (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    try {
      await window.electronAPI.setSettings(updated);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        appVersion={appVersion}
      />

      <main className="app-main">
        {activeTab === 'analyzer' && (
          <Analyzer
            onAnalysisComplete={handleAnalysisComplete}
            settings={settings}
          />
        )}

        {activeTab === 'history' && (
          <History
            history={history}
            onClear={handleClearHistory}
          />
        )}

        {activeTab === 'settings' && (
          <Settings
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        )}
      </main>

      <UpdateNotification />
    </div>
  );
};

export default App;
