/**
 * @file src/api/client.js
 * @description Central Axios instance for LOADOUT.
 * - Request interceptor attaches Authorization: Bearer <token> ONLY if a token exists
 *   (allowing guest browsing of public endpoints like GET /products).
 * - Response interceptor clears any stale token on 401 and notifies AuthContext
 *   with a "Login required" prompt without kicking guests out of the catalog.
 */

import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL, API_TIMEOUT_MS } from '../config/api';
import { normalizeApiError } from '../utils/errorNormalizer';

export const TOKEN_STORAGE_KEY = 'loadout_jwt_token';
export const USER_STORAGE_KEY = 'loadout_user_json';

let onUnauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  onUnauthorizedHandler = handler;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync(TOKEN_STORAGE_KEY);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // Proceed without token if SecureStore is unavailable
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const normalized = normalizeApiError(error);

    if (normalized.type === 'UNAUTHORIZED') {
      try {
        await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
        await SecureStore.deleteItemAsync(USER_STORAGE_KEY);
      } catch {
        // Ignore storage cleanup error
      }
      if (typeof onUnauthorizedHandler === 'function') {
        onUnauthorizedHandler(normalized.message);
      }
    }

    return Promise.reject(normalized);
  }
);
