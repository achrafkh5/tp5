/**
 * @file src/api/ordersApi.js
 * @description Protected Order API calls for LOADOUT (POST /orders & GET /orders/mine).
 */

import { apiClient } from './client';

export async function createOrderRequest({ items }) {
  const response = await apiClient.post('/orders', { items });
  return response.data;
}

export async function fetchMyOrdersRequest() {
  const response = await apiClient.get('/orders/mine');
  return Array.isArray(response.data) ? response.data : [];
}
