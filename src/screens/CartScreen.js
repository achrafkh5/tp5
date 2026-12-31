/**
 * @file src/screens/CartScreen.js
 * @description Redesigned cart screen for LOADOUT.
 * Rounded header, poster item cards, floating summary panel, and guest-aware
 * checkout that resumes after login.
 */

import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { BackIcon, CheckIcon } from '../art/Icons';
import { EmptyCrateIllustration } from '../art/Illustrations';
import { CartItemRow } from '../components/CartItemRow';
import { NumberTick } from '../components/NumberTick';
import { PressableScale } from '../components/PressableScale';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { createOrderRequest } from '../api/ordersApi';
import { deriveProductMeta } from '../utils/productMeta';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, layout, radii, spacing } from '../theme/spacing';

export function CartScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { isAuthenticated, setLoginPrompt } = useAuth();
  const {
    items,
    itemCount,
    subtotal,
    shipping,
    total,
    freeShippingRemaining,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const submitOrder = useCallback(async () => {
    if (items.length === 0 || submitting) return;
    setSubmitting(true);
    setCheckoutError(null);
    try {
      const payloadItems = items.map(({ product, quantity }) => {
        const meta = deriveProductMeta(product);
        return {
          productId: product._id,
          name: product.name,
          platform: meta.platform,
          price: Number(product.price || 0),
          quantity,
          image: product.image || '',
        };
      });
      const order = await createOrderRequest({ items: payloadItems });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setConfirmedOrder(order);
      clearCart();
    } catch (err) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      if (err?.type === 'UNAUTHORIZED') {
        navigation.navigate('Login', { returnTo: 'Cart' });
      } else {
        setCheckoutError(err?.message || 'Could not place order.');
      }
    } finally {
      setSubmitting(false);
    }
  }, [clearCart, items, navigation, submitting]);

  useEffect(() => {
    if (route?.params?.resumeCheckout && isAuthenticated && items.length > 0 && !confirmedOrder) {
      navigation.setParams({ resumeCheckout: false });
      submitOrder();
    }
  }, [confirmedOrder, isAuthenticated, items.length, navigation, route?.params?.resumeCheckout, submitOrder]);

  const handleCheckoutPress = () => {
    if (items.length === 0) return;
    if (!isAuthenticated) {
      setLoginPrompt('Sign in to complete your order.');
      navigation.navigate('Login', { returnTo: 'Cart' });
      return;
    }
    submitOrder();
  };

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
        <PressableScale
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
          style={styles.backBtn}
        >
          <BackIcon size={22} color={colors.bone} />
        </PressableScale>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>YOUR CART</Text>
        </View>
        <View style={styles.countPill}>
          <Text style={styles.countPillText}>{itemCount}</Text>
        </View>
      </View>

      {confirmedOrder ? (
        <View style={styles.centerState}>
          <View style={styles.confirmCard}>
            <View style={styles.confirmBadge}>
              <CheckIcon size={30} color={colors.ink} />
            </View>
            <Text style={styles.confirmRef}>{confirmedOrder.orderNumber}</Text>
            <Text style={styles.stateTitle}>ORDER CONFIRMED</Text>
            <Text style={styles.stateCopy}>
              {formatPrice(confirmedOrder.total)} saved to your order history.
            </Text>
            <View style={styles.confirmActions}>
              <PressableScale
                onPress={() => {
                  setConfirmedOrder(null);
                  navigation.navigate('Orders');
                }}
                accessibilityLabel="View my orders"
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryBtnText}>VIEW MY ORDERS</Text>
              </PressableScale>
              <PressableScale
                onPress={() => {
                  setConfirmedOrder(null);
                  navigation.navigate('Products');
                }}
                accessibilityLabel="Return to catalog"
                style={styles.outlineBtn}
              >
                <Text style={styles.outlineBtnText}>KEEP SHOPPING</Text>
              </PressableScale>
            </View>
          </View>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.centerState}>
          <EmptyCrateIllustration size={140} />
          <Text style={styles.stateTitle}>YOUR CART IS EMPTY</Text>
          <Text style={styles.stateCopy}>
            No gear in your cart yet. Browse the armory and add your first upgrade.
          </Text>
          <PressableScale
            onPress={() => navigation.navigate('Products')}
            accessibilityLabel="Browse catalog"
            style={styles.primaryBtn}
          >
            <Text style={styles.primaryBtnText}>BROWSE GEAR</Text>
          </PressableScale>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(entry) => entry.product._id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <CartItemRow
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            )}
          />

          <View style={[styles.footerWrap, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
            <View style={styles.footer}>
              {checkoutError ? (
                <Text style={styles.errorText}>{checkoutError}</Text>
              ) : null}

              {freeShippingRemaining > 0 ? (
                <Text style={styles.shippingNote}>
                  Add {formatPrice(freeShippingRemaining)} more for free shipping
                </Text>
              ) : (
                <Text style={[styles.shippingNote, { color: colors.plasma }]}>
                  Free shipping unlocked
                </Text>
              )}

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>SUBTOTAL</Text>
                <Text style={styles.summaryVal}>{formatPrice(subtotal)}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>SHIPPING</Text>
                <Text style={styles.summaryVal}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </Text>
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>TOTAL</Text>
                <View style={styles.totalValWrap}>
                  <NumberTick value={total} decimals={0} style={styles.totalValue} />
                  <Text style={styles.totalCurrency}>DZD</Text>
                </View>
              </View>

              <PressableScale
                onPress={handleCheckoutPress}
                disabled={submitting}
                accessibilityLabel={isAuthenticated ? 'Place order' : 'Sign in to checkout'}
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryBtnText}>
                  {submitting
                    ? 'PLACING ORDER...'
                    : isAuthenticated
                    ? 'PLACE ORDER'
                    : 'SIGN IN TO CHECKOUT'}
                </Text>
              </PressableScale>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    ...typography.displayCardTitle,
    fontSize: 16,
    color: colors.bone,
  },
  countPill: {
    minWidth: 44,
    height: 34,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countPillText: {
    ...typography.monoLabel,
    color: colors.plasma,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
  },
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  confirmCard: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    padding: spacing.lg,
  },
  confirmBadge: {
    width: 64,
    height: 64,
    borderRadius: radii.pill,
    backgroundColor: colors.plasma,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmRef: {
    ...typography.monoLabel,
    color: colors.plasma,
    marginTop: spacing.md,
  },
  stateTitle: {
    ...typography.displayCardTitle,
    fontSize: 18,
    color: colors.bone,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  stateCopy: {
    ...typography.bodySmall,
    color: colors.fog,
    textAlign: 'center',
    marginTop: spacing.xs,
    maxWidth: 280,
  },
  confirmActions: {
    width: '100%',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  footerWrap: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
  },
  footer: {
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    padding: spacing.md,
  },
  errorText: {
    ...typography.monoMeta,
    color: colors.ember,
    marginBottom: spacing.xs,
  },
  shippingNote: {
    ...typography.monoMeta,
    color: colors.fog,
    marginBottom: spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  summaryLabel: {
    ...typography.monoMeta,
    color: colors.fog,
  },
  summaryVal: {
    ...typography.monoBody,
    color: colors.bone,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
    marginBottom: spacing.md,
    borderTopWidth: borders.hairline,
    borderTopColor: colors.steel,
  },
  totalLabel: {
    ...typography.monoLabel,
    color: colors.bone,
  },
  totalValWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  totalValue: {
    ...typography.displayTitle,
    color: colors.bone,
  },
  totalCurrency: {
    ...typography.monoMeta,
    color: colors.fog,
  },
  primaryBtn: {
    minHeight: layout.touchTarget + 4,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.plasma,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnText: {
    ...typography.monoLabel,
    fontSize: 12,
    color: colors.ink,
  },
  outlineBtn: {
    minHeight: layout.touchTarget + 4,
    paddingHorizontal: spacing.lg,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineBtnText: {
    ...typography.monoLabel,
    fontSize: 12,
    color: colors.bone,
  },
});
