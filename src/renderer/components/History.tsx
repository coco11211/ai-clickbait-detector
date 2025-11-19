import React from 'react';
import '../styles/History.css';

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

interface HistoryProps {
  history: AnalysisResult[];
  onClear: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onClear }) => {
  const formatTimestamp = (timestamp?: number) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getScoreColor = (score: number): string => {
    if (score > 0.7) return '#e74c3c';
    if (score > 0.5) return '#f39c12';
    if (score > 0.3) return '#f1c40f';
    return '#27ae60';
  };

  const exportHistory = () => {
    const data = JSON.stringify(history, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clickbait-history-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="history">
      <div className="history-header">
        <h2>Analysis History</h2>
        <div className="history-actions">
          {history.length > 0 && (
            <>
              <button className="btn-secondary" onClick={exportHistory}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export
              </button>
              <button className="btn-danger" onClick={onClear}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear All
              </button>
            </>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="history-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3>No Analysis History</h3>
          <p>Start analyzing text to see your history here</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item, index) => (
            <div key={index} className="history-item">
              <div className="history-item-header">
                <div className="history-item-score" style={{ backgroundColor: getScoreColor(item.score) }}>
                  {Math.round(item.score * 100)}
                </div>
                <div className="history-item-meta">
                  <span className="history-item-status">
                    {item.isClickbait ? '⚠️ Clickbait' : '✓ Not Clickbait'}
                  </span>
                  <span className="history-item-time">{formatTimestamp(item.timestamp)}</span>
                </div>
              </div>
              <div className="history-item-text">{item.text}</div>
              <div className="history-item-confidence">
                Confidence: {Math.round(item.confidence * 100)}%
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
