/**
 * @file src/context/CartContext.js
 * @description Local shopping cart state in React Context.
 * Persists across guest and logged-in states (never cleared on login).
 * Computes DZD subtotal, shipping (free above 15 000 DZD, else 600 DZD),
 * and drives the 2-second "GEAR ACQUIRED" achievement toast.
 */

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import * as Haptics from 'expo-haptics';
import {
  calculateShippingDzd,
  FREE_SHIPPING_THRESHOLD_DZD,
} from '../utils/formatPrice';
import { AchievementToast } from '../components/AchievementToast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [toastState, setToastState] = useState({ visible: false, title: '' });
  const toastTimerRef = useRef(null);

  const showAchievement = useCallback((title) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastState({ visible: true, title });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    toastTimerRef.current = setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }));
    }, 2000);
  }, []);

  const addItem = useCallback(
    (product, quantity = 1) => {
      if (!product?._id) return;
      setItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.product._id === product._id);
        const maxStock = typeof product.stock === 'number' && product.stock > 0 ? product.stock : 99;

        if (existingIndex >= 0) {
          const updated = [...prev];
          const nextQty = Math.min(maxStock, updated[existingIndex].quantity + quantity);
          updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
          return updated;
        }

        return [...prev, { product, quantity: Math.min(maxStock, Math.max(1, quantity)) }];
      });
      showAchievement(product.name);
    },
    [showAchievement]
  );

  const updateQuantity = useCallback((productId, delta) => {
    setItems((prev) =>
      prev
        .map((entry) => {
          if (entry.product._id !== productId) return entry;
          const maxStock =
            typeof entry.product.stock === 'number' && entry.product.stock > 0
              ? entry.product.stock
              : 99;
          const nextQty = entry.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...entry, quantity: Math.min(maxStock, nextQty) };
        })
        .filter(Boolean)
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((entry) => entry.product._id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce(
      (sum, entry) => sum + Number(entry.product.price || 0) * entry.quantity,
      0
    );
    const shipping = calculateShippingDzd(subtotal);
    const total = subtotal + shipping;
    return {
      itemCount,
      subtotal,
      shipping,
      total,
      freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD_DZD - subtotal),
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        ...summary,
      }}
    >
      {children}
      <AchievementToast visible={toastState.visible} title={toastState.title} />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
