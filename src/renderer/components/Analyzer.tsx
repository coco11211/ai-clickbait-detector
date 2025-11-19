import React, { useState, useEffect, useRef } from 'react';
import '../styles/Analyzer.css';

interface AnalysisResult {
  text: string;
  isClickbait: boolean;
  confidence: number;
  score: number;
  features: any;
  explanation: string;
  suggestions: string[];
}

interface AnalyzerProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
  settings: {
    theme: 'light' | 'dark';
    autoAnalyze: boolean;
    sensitivity: number;
  };
}

const Analyzer: React.FC<AnalyzerProps> = ({ onAnalysisComplete, settings }) => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (settings.autoAnalyze && text.length > 3) {
      // Debounce auto-analysis
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        analyzeText();
      }, 500);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, settings.autoAnalyze]);

  const analyzeText = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const analysisResult = await window.electronAPI.analyzeText(text);
      setResult(analysisResult);
      onAnalysisComplete(analysisResult);

      // Show notification for high clickbait scores
      if (analysisResult.isClickbait && analysisResult.confidence > 0.8) {
        await window.electronAPI.showNotification(
          'High Clickbait Detected!',
          `This text has a ${Math.round(analysisResult.confidence * 100)}% clickbait probability.`
        );
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError('Failed to analyze text. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    setError(null);
  };

  const getScoreColor = (score: number): string => {
    if (score > 0.7) return '#e74c3c';
    if (score > 0.5) return '#f39c12';
    if (score > 0.3) return '#f1c40f';
    return '#27ae60';
  };

  const getScoreLabel = (score: number): string => {
    if (score > 0.8) return 'Extreme Clickbait';
    if (score > 0.6) return 'High Clickbait';
    if (score > 0.4) return 'Moderate Clickbait';
    if (score > 0.2) return 'Low Clickbait';
    return 'Not Clickbait';
  };

  return (
    <div className="analyzer">
      <div className="analyzer-input-section">
        <div className="input-header">
          <h2>Enter Text to Analyze</h2>
          <div className="input-actions">
            <button
              className="btn-secondary"
              onClick={handleClear}
              disabled={!text}
            >
              Clear
            </button>
            <button
              className="btn-primary"
              onClick={analyzeText}
              disabled={isAnalyzing || !text.trim()}
            >
              {isAnalyzing ? (
                <>
                  <span className="spinner"></span>
                  Analyzing...
                </>
              ) : (
                'Analyze'
              )}
            </button>
          </div>
        </div>

        <textarea
          className="text-input"
          placeholder="Paste a headline, title, or text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
        />

        {error && (
          <div className="error-message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        <div className="quick-examples">
          <h3>Quick Examples:</h3>
          <div className="example-buttons">
            <button
              className="example-btn"
              onClick={() => setText("You won't believe what happened next!")}
            >
              Clickbait Example
            </button>
            <button
              className="example-btn"
              onClick={() => setText("New study reveals insights on climate change")}
            >
              Normal Example
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className="analyzer-results">
          <div className="result-header">
            <h2>Analysis Results</h2>
            <div
              className="result-badge"
              style={{ backgroundColor: getScoreColor(result.score) }}
            >
              {getScoreLabel(result.score)}
            </div>
          </div>

          <div className="result-score-section">
            <div className="score-circle" style={{ '--score': result.score } as React.CSSProperties}>
              <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="90" className="score-bg" />
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  className="score-fill"
                  style={{
                    stroke: getScoreColor(result.score),
                    strokeDasharray: `${result.score * 565.48} 565.48`
                  }}
                />
              </svg>
              <div className="score-value">
                <span className="score-number">{Math.round(result.score * 100)}</span>
                <span className="score-label">Score</span>
              </div>
            </div>

            <div className="score-details">
              <div className="detail-item">
                <span className="detail-label">Clickbait:</span>
                <span className="detail-value">{result.isClickbait ? 'Yes' : 'No'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Confidence:</span>
                <span className="detail-value">{Math.round(result.confidence * 100)}%</span>
              </div>
            </div>
          </div>

          <div className="result-explanation">
            <h3>Explanation</h3>
            <p>{result.explanation}</p>
          </div>

          {result.suggestions.length > 0 && (
            <div className="result-suggestions">
              <h3>Suggestions</h3>
              <ul>
                {result.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="result-features">
            <h3>Detected Features</h3>
            <div className="features-grid">
              {Object.entries(result.features).map(([key, value]) => {
                if (typeof value === 'boolean') {
                  return (
                    <div key={key} className={`feature-item ${value ? 'active' : ''}`}>
                      <span className="feature-icon">{value ? '✓' : '○'}</span>
                      <span className="feature-name">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </span>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
