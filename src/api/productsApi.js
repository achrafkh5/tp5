/**
 * @file src/api/productsApi.js
 * @description Products API calls for LOADOUT.
 * Fetches catalog items from GET /products.
 */

import { apiClient } from './client';

export async function fetchProductsRequest() {
  const response = await apiClient.get('/products');
  const data = response.data;
  // Support both direct array responses and { products: [...] } envelopes
  if (Array.isArray(data)) {
    return data;
  }
  if (Array.isArray(data?.products)) {
    return data.products;
  }
  return [];
}
