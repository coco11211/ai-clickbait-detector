import React, { useState, useEffect } from 'react';
import '../styles/UpdateNotification.css';

const UpdateNotification: React.FC = () => {
  const [updateStatus, setUpdateStatus] = useState<string>('');
  const [updateProgress, setUpdateProgress] = useState<number>(0);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    window.electronAPI.onUpdateStatus((status: string) => {
      setUpdateStatus(status);
      if (status === 'available' || status === 'downloaded') {
        setShowNotification(true);
      }
    });

    window.electronAPI.onUpdateProgress((progress: number) => {
      setUpdateProgress(progress);
    });

    return () => {
      window.electronAPI.removeAllListeners('update-status');
      window.electronAPI.removeAllListeners('update-progress');
    };
  }, []);

  const handleClose = () => {
    setShowNotification(false);
  };

  if (!showNotification) return null;

  return (
    <div className="update-notification">
      {updateStatus === 'available' && (
        <div className="update-card">
          <div className="update-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <div className="update-content">
            <h3>Update Available</h3>
            <p>A new version is being downloaded in the background...</p>
            {updateProgress > 0 && (
              <div className="update-progress">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${updateProgress}%` }}
                  />
                </div>
                <span className="progress-text">{Math.round(updateProgress)}%</span>
              </div>
            )}
          </div>
          <button className="update-close" onClick={handleClose}>
            ×
          </button>
        </div>
      )}

      {updateStatus === 'downloaded' && (
        <div className="update-card update-ready">
          <div className="update-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="update-content">
            <h3>Update Ready</h3>
            <p>Restart the application to install the update</p>
          </div>
          <button className="update-close" onClick={handleClose}>
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default UpdateNotification;
