import { API_BASE_URL, CLINIC_ID, REQUEST_TIMEOUT_MS } from '../config';

/**
 * Fetches the current wait-time status for the configured clinic.
 * Throws on any failure (network error, timeout, non-2xx response)
 * so the caller can uniformly handle all failure modes as the "error" state.
 */
export async function fetchWaitTime() {
  if (!CLINIC_ID) {
    throw new Error('Clinic is not configured.');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}/wait-time/${CLINIC_ID}`, {
      method: 'GET',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timed out.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
