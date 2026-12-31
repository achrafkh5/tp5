/**
 * @file src/hooks/useProducts.js
 * @description Custom hook managing gear catalog fetching, pull-to-refresh, search,
 * ecosystem/category filtering, and curated armory rails (Featured, New Drops,
 * Top Loadouts, Under 5 000 DZD).
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchProductsRequest } from '../api/productsApi';
import { deriveProductMeta } from '../utils/productMeta';

export const PLATFORM_FILTERS = ['ALL', 'PS5', 'XBOX', 'SWITCH', 'PC', 'UNIVERSAL'];
export const CATEGORY_FILTERS = ['CONTROLLERS', 'AUDIO', 'KEYBOARDS', 'MICE', 'DISPLAYS', 'CHAIRS', 'ACCESSORIES'];

export function useProducts() {
  const [rawProducts, setRawProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const loadProducts = useCallback(async ({ isRefresh = false } = {}) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const items = await fetchProductsRequest();
      setRawProducts(items);
    } catch (err) {
      setError(err?.message ? err : { type: 'NETWORK', message: 'Failed to load catalog.' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const enrichedProducts = useMemo(
    () =>
      rawProducts.map((product, index) => ({
        ...product,
        _meta: deriveProductMeta(product, index),
      })),
    [rawProducts]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedProducts.filter((item) => {
      if (selectedPlatform !== 'ALL' && item._meta.platform !== selectedPlatform) {
        return false;
      }
      if (selectedCategory && item._meta.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const haystack = `${item.name || ''} ${item.category || ''} ${item._meta.platform} ${item._meta.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [enrichedProducts, searchQuery, selectedPlatform, selectedCategory]);

  const rails = useMemo(() => {
    const featured =
      enrichedProducts.find((p) => p._meta.releaseYear >= 2023 && p._meta.stock > 0) ||
      enrichedProducts[0] ||
      null;
    const newDrops = enrichedProducts.filter((p) => p._meta.releaseYear >= 2024).slice(0, 6);
    const topLoadouts = enrichedProducts.filter((p) => p._meta.stock > 0 && p._meta.stock <= 10).slice(0, 6);
    const under5000 = enrichedProducts.filter((p) => Number(p.price || 0) <= 5000);
    return { featured, newDrops, topLoadouts, under5000 };
  }, [enrichedProducts]);

  const toggleCategory = useCallback((category) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedPlatform('ALL');
    setSelectedCategory(null);
  }, []);

  const isDefaultView =
    !searchQuery.trim() && selectedPlatform === 'ALL' && !selectedCategory;

  return {
    products: filteredProducts,
    rails,
    isDefaultView,
    totalCount: enrichedProducts.length,
    loading,
    refreshing,
    error,
    searchQuery,
    setSearchQuery,
    selectedPlatform,
    setSelectedPlatform,
    selectedCategory,
    toggleCategory,
    clearFilters,
    retry: () => loadProducts({ isRefresh: false }),
    refresh: () => loadProducts({ isRefresh: true }),
  };
}
