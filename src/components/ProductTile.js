/**
 * @file src/components/ProductTile.js
 * @description Rounded storefront product card for LOADOUT.
 * Photo-forward card with floating wishlist button, sale/new chip, clean
 * category metadata, and a simple stock pill instead of the old HUD design.
 */

import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GearCover } from '../art/GearCover';
import { HeartIcon } from '../art/Icons';
import { PlatformMark } from '../art/Glyphs';
import { PressableScale } from './PressableScale';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, radii, spacing } from '../theme/spacing';

function ProductTileComponent({
  product,
  isWishlisted = false,
  onPress,
  onToggleWishlist,
}) {
  const meta = product._meta;
  const lowStock = meta.stock > 0 && meta.stock < 4;

  const promoLabel =
    meta.sticker?.label === 'LAST UNITS'
      ? 'LOW STOCK'
      : meta.sticker?.label || null;
  const promoVariant = meta.sticker?.variant || 'plasma';

  return (
    <PressableScale
      onPress={() => onPress(product)}
      accessibilityLabel={`${product.name}, ${formatPrice(product.price)}`}
      style={styles.card}
    >
      <View style={styles.imageWrap}>
        <GearCover product={product} compact style={styles.image} />

        {promoLabel ? (
          <View
            style={[
              styles.chip,
              promoVariant === 'ember' ? styles.chipEmber : styles.chipPlasma,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                promoVariant === 'ember' ? styles.chipTextLight : styles.chipTextDark,
              ]}
            >
              {promoLabel}
            </Text>
          </View>
        ) : null}

        <PressableScale
          onPress={() => onToggleWishlist(product._id)}
          hitSlop={8}
          accessibilityLabel={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          style={styles.heartBtn}
        >
          <HeartIcon
            size={16}
            color={isWishlisted ? colors.ember : colors.bone}
            filled={isWishlisted}
          />
        </PressableScale>
      </View>

      <View style={styles.body}>
        <View style={styles.metaRow}>
          <PlatformMark platform={meta.platform} size={7} />
          <Text style={styles.metaText} numberOfLines={1}>
            {meta.platform} · {meta.category}
          </Text>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(product.price, false)}</Text>
          <Text style={styles.currency}>DZD</Text>
          {meta.originalPrice ? (
            <Text style={styles.oldPrice}>{formatPrice(meta.originalPrice, false)}</Text>
          ) : null}
        </View>

        <View style={styles.stockRow}>
          <View
            style={[
              styles.stockDot,
              { backgroundColor: lowStock ? colors.ember : colors.plasma },
            ]}
          />
          <Text
            style={[
              styles.stockText,
              lowStock && { color: colors.ember },
            ]}
          >
            {lowStock ? `Only ${meta.stock} left` : `${meta.stock} in stock`}
          </Text>
        </View>
      </View>
    </PressableScale>
  );
}

export const ProductTile = memo(ProductTileComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  imageWrap: {
    position: 'relative',
    backgroundColor: colors.ink,
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 5,
  },
  chip: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  chipPlasma: {
    backgroundColor: colors.plasma,
  },
  chipEmber: {
    backgroundColor: colors.ember,
  },
  chipText: {
    ...typography.monoLabel,
    fontSize: 9,
    letterSpacing: 0.8,
  },
  chipTextDark: {
    color: colors.ink,
  },
  chipTextLight: {
    color: colors.bone,
  },
  heartBtn: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 34,
    height: 34,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(8, 11, 20, 0.72)',
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    padding: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  metaText: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
    flex: 1,
  },
  title: {
    ...typography.displayCardTitle,
    color: colors.bone,
    fontSize: 12,
    lineHeight: 16,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginTop: spacing.xs,
  },
  price: {
    ...typography.displayPrice,
    fontSize: 16,
    color: colors.bone,
  },
  currency: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
  },
  oldPrice: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.ember,
    textDecorationLine: 'line-through',
    marginLeft: 2,
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: spacing.xs,
  },
  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  stockText: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
  },
});
