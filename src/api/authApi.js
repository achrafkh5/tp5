/**
 * @file src/api/authApi.js
 * @description Authentication API calls for LOADOUT.
 * Connects to existing Node/Express endpoints: POST /auth/login & POST /auth/register.
 */

import { apiClient } from './client';

export async function loginRequest({ email, password }) {
  const response = await apiClient.post('/auth/login', {
    email: email.trim().toLowerCase(),
    password,
  });
  return response.data;
}

export async function registerRequest({ name, email, password }) {
  const response = await apiClient.post('/auth/register', {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  });
  return response.data;
}
