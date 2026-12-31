/**
 * @file src/context/AuthContext.js
 * @description Manages optional authentication state for LOADOUT.
 * Guests can browse, search, filter, and manage their cart without logging in.
 * A 401 clears any stale JWT and sets a "Login required" prompt without
 * kicking a guest out of the app.
 */

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { loginRequest, registerRequest } from '../api/authApi';
import {
  setUnauthorizedHandler,
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
} from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [authError, setAuthError] = useState(null);
  const [loginPrompt, setLoginPrompt] = useState(null);

  const clearSession = useCallback(async () => {
    setToken(null);
    setUser(null);
    try {
      await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
      await SecureStore.deleteItemAsync(USER_STORAGE_KEY);
    } catch {
      // Best-effort cleanup
    }
  }, []);

  useEffect(() => {
    setUnauthorizedHandler((msg) => {
      setToken(null);
      setUser(null);
      setLoginPrompt(msg || 'Login required to complete this action.');
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    let mounted = true;
    async function restoreSession() {
      const start = Date.now();
      try {
        const [storedToken, storedUser] = await Promise.all([
          SecureStore.getItemAsync(TOKEN_STORAGE_KEY),
          SecureStore.getItemAsync(USER_STORAGE_KEY),
        ]);
        if (mounted && storedToken) {
          setToken(storedToken);
          if (storedUser) {
            try {
              setUser(JSON.parse(storedUser));
            } catch {
              setUser(null);
            }
          }
        }
      } catch {
        // Ignore SecureStore failure and start in guest mode
      } finally {
        const elapsed = Date.now() - start;
        const remaining = Math.max(0, 750 - elapsed);
        setTimeout(() => {
          if (mounted) setIsRestoring(false);
        }, remaining);
      }
    }
    restoreSession();
    return () => {
      mounted = false;
    };
  }, []);

  const persistSession = useCallback(async (newToken, newUser) => {
    await SecureStore.setItemAsync(TOKEN_STORAGE_KEY, newToken);
    if (newUser) {
      await SecureStore.setItemAsync(USER_STORAGE_KEY, JSON.stringify(newUser));
    }
    setToken(newToken);
    setUser(newUser || null);
    setLoginPrompt(null);
  }, []);

  const login = useCallback(
    async ({ email, password, onBeforeCommit }) => {
      setAuthError(null);
      const data = await loginRequest({ email, password });
      if (!data?.token) {
        throw { type: 'CLIENT', message: 'Invalid server response: missing token.' };
      }
      if (typeof onBeforeCommit === 'function') {
        await onBeforeCommit();
      }
      await persistSession(data.token, data.user);
      return data;
    },
    [persistSession]
  );

  const register = useCallback(
    async ({ name, email, password, onBeforeCommit }) => {
      setAuthError(null);
      const data = await registerRequest({ name, email, password });
      if (data?.token) {
        if (typeof onBeforeCommit === 'function') {
          await onBeforeCommit();
        }
        await persistSession(data.token, data.user);
        return { autoLoggedIn: true, data };
      }
      const loginData = await loginRequest({ email, password });
      if (loginData?.token) {
        if (typeof onBeforeCommit === 'function') {
          await onBeforeCommit();
        }
        await persistSession(loginData.token, loginData.user);
        return { autoLoggedIn: true, data: loginData };
      }
      return { autoLoggedIn: false, data };
    },
    [persistSession]
  );

  const logout = useCallback(async () => {
    setAuthError(null);
    setLoginPrompt(null);
    await clearSession();
  }, [clearSession]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        isRestoring,
        authError,
        setAuthError,
        loginPrompt,
        setLoginPrompt,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
