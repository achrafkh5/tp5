/**
 * @file src/utils/errorNormalizer.js
 * @description Normalizes Axios errors into structured, user-friendly objects.
 * Distinguishes: no network, timeout, 401 unauthorized, 4xx client errors
 * (preserving backend message), and 5xx server errors.
 */

export function normalizeApiError(error) {
  // Timeout triggered by Axios
  if (error?.code === 'ECONNABORTED' || error?.message?.toLowerCase().includes('timeout')) {
    return {
      type: 'TIMEOUT',
      status: null,
      message: 'Request timed out. Check that the backend server is awake and reachable.',
    };
  }

  // No HTTP response received at all (offline, wrong IP, server not listening on 0.0.0.0)
  if (!error?.response) {
    return {
      type: 'NETWORK',
      status: null,
      message: 'No network connection to server. Verify Wi-Fi and API_BASE_URL.',
    };
  }

  const { status, data } = error.response;
  const backendMessage =
    data?.message || data?.error || (typeof data === 'string' ? data : null);

  if (status === 401) {
    return {
      type: 'UNAUTHORIZED',
      status: 401,
      message: backendMessage || 'Session expired. Please sign in again.',
    };
  }

  if (status >= 400 && status < 500) {
    return {
      type: 'CLIENT',
      status,
      message: backendMessage || `Request rejected (${status}).`,
    };
  }

  return {
    type: 'SERVER',
    status,
    message: 'Server error. Please try again in a moment.',
  };
}
