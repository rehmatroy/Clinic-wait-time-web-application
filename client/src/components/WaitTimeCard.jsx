import React from 'react';

/**
 * Renders the clinic's status and wait time.
 *
 * Display rules (in priority order):
 *   1. clinicStatus === "closed"   -> "Clinic Closed"
 *   2. clinicStatus === "no-data"  -> "Wait time currently unavailable"
 *   3. waitMinutes === 0           -> "0 minutes"   (checked explicitly,
 *                                      NOT via a falsy check, so 0 isn't
 *                                      mistaken for "no data")
 *   4. otherwise                   -> "{waitMinutes} minutes"
 */
function WaitTimeCard({ clinicName, clinicStatus, waitMinutes }) {
  const renderContent = () => {
    if (clinicStatus === 'closed') {
      return (
        <>
          <p className="status-label">Status</p>
          <p className="wait-value wait-value--closed">Clinic Closed</p>
        </>
      );
    }

    if (clinicStatus === 'no-data' || waitMinutes === null || waitMinutes === undefined) {
      return (
        <>
          <p className="status-label">Estimated Wait</p>
          <p className="wait-value wait-value--unavailable">
            Wait time currently unavailable
          </p>
        </>
      );
    }

    // waitMinutes is a valid number here, including 0.
    return (
      <>
        <p className="status-label">Estimated Wait</p>
        <p className="wait-value wait-value--open">{waitMinutes} minutes</p>
      </>
    );
  };

  return (
    <div className="status-card" role="status" aria-live="polite">
      {clinicName && <p className="clinic-name">{clinicName}</p>}
      {renderContent()}
    </div>
  );
}

export default WaitTimeCard;
