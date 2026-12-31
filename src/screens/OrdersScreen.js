/**
 * @file src/screens/OrdersScreen.js
 * @description Redesigned protected order history screen fetching GET /orders/mine.
 * Rounded order cards with confirmed status pill and item lines.
 */

import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackIcon, ReceiptIcon } from '../art/Icons';
import { BrokenCoreIllustration, EmptyCrateIllustration } from '../art/Illustrations';
import { PressableScale } from '../components/PressableScale';
import { fetchMyOrdersRequest } from '../api/ordersApi';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, layout, radii, spacing } from '../theme/spacing';

export function OrdersScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMyOrdersRequest();
      setOrders(data);
    } catch (err) {
      setError(err?.message || 'Unable to fetch orders.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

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
        <Text style={styles.headerTitle}>ORDER HISTORY</Text>
        <View style={styles.headerIcon}>
          <ReceiptIcon size={18} color={colors.plasma} />
        </View>
      </View>

      {loading ? (
        <View style={styles.listPad}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={styles.skeletonCard} />
          ))}
        </View>
      ) : error ? (
        <View style={styles.centerState}>
          <BrokenCoreIllustration size={120} />
          <Text style={styles.stateTitle}>ACCESS DENIED / OFFLINE</Text>
          <Text style={styles.stateCopy}>{error}</Text>
          <PressableScale
            onPress={loadOrders}
            accessibilityLabel="Retry loading orders"
            style={styles.primaryBtn}
          >
            <Text style={styles.primaryBtnText}>RETRY</Text>
          </PressableScale>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.centerState}>
          <EmptyCrateIllustration size={130} />
          <Text style={styles.stateTitle}>NO ORDERS YET</Text>
          <Text style={styles.stateCopy}>
            Completed checkouts will appear here with their order reference.
          </Text>
          <PressableScale
            onPress={() => navigation.navigate('Products')}
            accessibilityLabel="Browse catalog"
            style={styles.primaryBtn}
          >
            <Text style={styles.primaryBtnText}>START SHOPPING</Text>
          </PressableScale>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item._id || item.orderNumber}
          contentContainerStyle={[
            styles.listPad,
            { paddingBottom: insets.bottom + spacing.lg },
          ]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderTop}>
                <View style={styles.orderRefPill}>
                  <Text style={styles.orderNumber}>{item.orderNumber}</Text>
                </View>
                <View style={styles.statusPill}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>CONFIRMED</Text>
                </View>
              </View>

              <Text style={styles.orderDate}>
                {new Date(item.date || item.createdAt).toLocaleDateString()}
              </Text>

              <View style={styles.itemsBox}>
                {item.items?.map((entry, idx) => (
                  <Text key={idx} style={styles.orderItem} numberOfLines={1}>
                    {entry.quantity}x {entry.name} ({entry.platform})
                  </Text>
                ))}
              </View>

              <View style={styles.orderBottom}>
                <Text style={styles.totalLabel}>TOTAL</Text>
                <Text style={styles.totalVal}>{formatPrice(item.total)}</Text>
              </View>
            </View>
          )}
        />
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
  headerTitle: {
    ...typography.displayCardTitle,
    fontSize: 16,
    color: colors.bone,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listPad: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    gap: spacing.sm,
  },
  skeletonCard: {
    height: 140,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.lg,
  },
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  stateTitle: {
    ...typography.displayCardTitle,
    fontSize: 18,
    color: colors.bone,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  stateCopy: {
    ...typography.bodySmall,
    color: colors.fog,
    textAlign: 'center',
    maxWidth: 280,
  },
  primaryBtn: {
    marginTop: spacing.xs,
    minHeight: layout.touchTarget,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.plasma,
    borderRadius: radii.pill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnText: {
    ...typography.monoLabel,
    color: colors.ink,
  },
  orderCard: {
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    padding: spacing.md,
  },
  orderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderRefPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  orderNumber: {
    ...typography.monoLabel,
    fontSize: 10,
    color: colors.plasma,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: spacing.xs,
    paddingVertical: 4,
    borderRadius: radii.pill,
    backgroundColor: '#102332',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.plasma,
  },
  statusText: {
    ...typography.monoMeta,
    fontSize: 8,
    color: colors.plasma,
  },
  orderDate: {
    ...typography.monoMeta,
    color: colors.fog,
    marginTop: spacing.xs,
  },
  itemsBox: {
    marginTop: spacing.sm,
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.ink,
  },
  orderItem: {
    ...typography.bodySmall,
    color: colors.bone,
    marginBottom: 3,
  },
  orderBottom: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    ...typography.monoMeta,
    color: colors.fog,
  },
  totalVal: {
    ...typography.displayPrice,
    fontSize: 16,
    color: colors.bone,
  },
});
