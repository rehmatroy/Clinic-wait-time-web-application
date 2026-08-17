import React from 'react';

/**
 * Shown when the wait-time request fails. Provides a clear message
 * (never a blank screen) and a retry action.
 */
function ErrorState({ onRetry }) {
  return (
    <div className="status-card status-card--error" role="alert">
      <p className="status-message">
        Unable to load wait time right now. Please check your connection and try again.
      </p>
      <button type="button" className="retry-button" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}

export default ErrorState;
