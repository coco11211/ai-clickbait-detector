import React from 'react';
import '../styles/Settings.css';

interface AppSettings {
  theme: 'light' | 'dark';
  autoAnalyze: boolean;
  sensitivity: number;
}

interface SettingsProps {
  settings: AppSettings;
  onSettingsChange: (settings: Partial<AppSettings>) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onSettingsChange }) => {
  const handleCheckForUpdates = async () => {
    try {
      await window.electronAPI.checkForUpdates();
    } catch (error) {
      console.error('Error checking for updates:', error);
    }
  };

  const handleOpenGitHub = () => {
    window.electronAPI.openExternal('https://github.com/coco11211/ai-clickbait-detector');
  };

  return (
    <div className="settings">
      <div className="settings-section">
        <h2>Appearance</h2>
        <div className="setting-item">
          <div className="setting-info">
            <label>Theme</label>
            <p>Choose your preferred color theme</p>
          </div>
          <div className="theme-selector">
            <button
              className={`theme-option ${settings.theme === 'light' ? 'active' : ''}`}
              onClick={() => onSettingsChange({ theme: 'light' })}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Light
            </button>
            <button
              className={`theme-option ${settings.theme === 'dark' ? 'active' : ''}`}
              onClick={() => onSettingsChange({ theme: 'dark' })}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              Dark
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h2>Analysis</h2>
        <div className="setting-item">
          <div className="setting-info">
            <label>Auto-Analyze</label>
            <p>Automatically analyze text as you type</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.autoAnalyze}
              onChange={(e) => onSettingsChange({ autoAnalyze: e.target.checked })}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <label>Detection Sensitivity</label>
            <p>Adjust how sensitive the clickbait detection is</p>
          </div>
          <div className="sensitivity-control">
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.sensitivity}
              onChange={(e) => onSettingsChange({ sensitivity: parseFloat(e.target.value) })}
              className="sensitivity-slider"
            />
            <span className="sensitivity-value">
              {Math.round(settings.sensitivity * 100)}%
            </span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h2>Updates</h2>
        <div className="setting-item">
          <div className="setting-info">
            <label>Application Updates</label>
            <p>Check for the latest version of the app</p>
          </div>
          <button className="btn-primary" onClick={handleCheckForUpdates}>
            Check for Updates
          </button>
        </div>
      </div>

      <div className="settings-section">
        <h2>About</h2>
        <div className="about-info">
          <p>
            AI Clickbait Detector uses advanced machine learning algorithms to analyze
            text and determine if it exhibits clickbait characteristics.
          </p>
          <div className="about-links">
            <button className="link-button" onClick={handleOpenGitHub}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View on GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
