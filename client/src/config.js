// Centralized configuration, sourced from environment variables so
// no code changes are needed between environments (dev/staging/prod).

export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// Single-clinic app: the clinic is fixed via environment configuration
// rather than a selection UI, per the "no unnecessary features" constraint.
export const CLINIC_ID = process.env.REACT_APP_CLINIC_ID || '';

// Abort the wait-time request if it takes longer than this, so the app
// can fall back to an error state well within the 5-second display budget.
export const REQUEST_TIMEOUT_MS = 4000;
