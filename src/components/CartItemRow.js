/**
 * @file src/components/CartItemRow.js
 * @description Rounded cart item card with poster thumbnail, quantity stepper,
 * line total, and a dedicated remove button.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GearCover } from '../art/GearCover';
import { MinusIcon, PlusIcon, TrashIcon } from '../art/Icons';
import { PressableScale } from './PressableScale';
import { NumberTick } from './NumberTick';
import { deriveProductMeta } from '../utils/productMeta';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, radii, spacing } from '../theme/spacing';

export function CartItemRow({ item, onUpdateQuantity, onRemove }) {
  const { product, quantity } = item;
  const meta = deriveProductMeta(product);
  const lineTotal = Number(product.price || 0) * quantity;
  const atMax = quantity >= meta.stock;

  return (
    <View style={styles.card}>
      <GearCover product={product} compact style={styles.thumb} />

      <View style={styles.infoCol}>
        <Text style={styles.meta} numberOfLines={1}>
          {meta.platform} · {meta.category}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.bottomRow}>
          <View style={styles.stepper}>
            <PressableScale
              onPress={() => onUpdateQuantity(product._id, -1)}
              accessibilityLabel={`Decrease quantity of ${product.name}`}
              style={styles.stepBtn}
            >
              <MinusIcon size={14} color={quantity <= 1 ? colors.fog : colors.bone} />
            </PressableScale>
            <Text style={styles.qtyText}>{quantity}</Text>
            <PressableScale
              onPress={() => onUpdateQuantity(product._id, 1)}
              accessibilityLabel={`Increase quantity of ${product.name}`}
              style={styles.stepBtn}
            >
              <PlusIcon size={14} color={atMax ? colors.fog : colors.bone} />
            </PressableScale>
          </View>

          <View style={styles.priceWrap}>
            <NumberTick value={lineTotal} decimals={0} style={styles.lineTotal} />
            <Text style={styles.currency}>DZD</Text>
          </View>
        </View>
      </View>

      <PressableScale
        onPress={() => onRemove(product._id)}
        accessibilityLabel={`Remove ${product.name} from cart`}
        style={styles.removeBtn}
      >
        <TrashIcon size={17} color={colors.ember} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.lg,
    padding: spacing.sm,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  thumb: {
    width: 68,
    height: 88,
    borderRadius: radii.md,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  infoCol: {
    flex: 1,
  },
  meta: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
  },
  title: {
    ...typography.displayCardTitle,
    color: colors.bone,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    backgroundColor: colors.ink,
    borderRadius: radii.pill,
  },
  stepBtn: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    ...typography.monoLabel,
    color: colors.bone,
    minWidth: 22,
    textAlign: 'center',
  },
  priceWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  lineTotal: {
    ...typography.displayPrice,
    fontSize: 15,
    color: colors.bone,
  },
  currency: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
  },
  removeBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
