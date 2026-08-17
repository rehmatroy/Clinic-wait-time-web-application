import React from 'react';

/**
 * Shown while the initial wait-time request is in flight.
 */
function LoadingState() {
  return (
    <div className="status-card" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="status-message">Checking current wait time…</p>
    </div>
  );
}

export default LoadingState;
