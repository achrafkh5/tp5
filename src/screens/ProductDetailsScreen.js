/**
 * @file src/screens/ProductDetailsScreen.js
 * @description Redesigned product detail screen for LOADOUT.
 * Full-bleed rounded hero photo, floating top controls, rounded spec cards,
 * simple stock meter, and a floating quantity + add-to-cart bar.
 */

import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { GearCover } from '../art/GearCover';
import { PlatformMark } from '../art/Glyphs';
import {
  BackIcon,
  CartIcon,
  CheckIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
} from '../art/Icons';
import { PressableScale } from '../components/PressableScale';
import { NumberTick } from '../components/NumberTick';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { deriveProductMeta } from '../utils/productMeta';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, layout, radii, spacing } from '../theme/spacing';

export function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const meta = deriveProductMeta(product);
  const insets = useSafeAreaInsets();

  const { addItem, itemCount } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const feedbackTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    };
  }, []);

  const outOfStock = meta.stock === 0;
  const lowStock = meta.stock > 0 && meta.stock < 4;
  const wishlisted = isWishlisted(product._id);
  const stockPercent = outOfStock ? 0 : Math.min(100, Math.max(8, (meta.stock / 20) * 100));

  const handleAddToCart = () => {
    if (outOfStock || addedFeedback) return;
    setAddedFeedback(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    addItem(product, quantity);
    feedbackTimer.current = setTimeout(() => setAddedFeedback(false), 1100);
  };

  const specs = [
    ['ECOSYSTEM', meta.platform],
    ['CATEGORY', meta.category],
    ['WARRANTY', meta.warranty],
    ['EDITION', meta.edition],
    ['LAUNCH', String(meta.releaseYear)],
    ['SKU', meta.sku],
  ];

  const promoLabel =
    meta.sticker?.label === 'LAST UNITS' ? 'LOW STOCK' : meta.sticker?.label || null;

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 132 + insets.bottom }}
      >
        <View style={styles.hero}>
          <GearCover product={product} style={styles.heroImage} />

          <View style={[styles.topBar, { paddingTop: insets.top + spacing.xs }]}>
            <PressableScale
              onPress={() => navigation.goBack()}
              accessibilityLabel="Back to catalog"
              style={styles.floatingBtn}
            >
              <BackIcon size={22} color={colors.bone} />
            </PressableScale>

            <View style={styles.topRight}>
              <PressableScale
                onPress={() => toggleWishlist(product._id)}
                accessibilityLabel={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                style={styles.floatingBtn}
              >
                <HeartIcon
                  size={20}
                  color={wishlisted ? colors.ember : colors.bone}
                  filled={wishlisted}
                />
              </PressableScale>

              <PressableScale
                onPress={() => navigation.navigate('Cart')}
                accessibilityLabel={`Open cart with ${itemCount} items`}
                style={styles.floatingBtn}
              >
                <CartIcon size={20} color={colors.bone} />
                {itemCount > 0 ? (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{itemCount > 99 ? '99+' : itemCount}</Text>
                  </View>
                ) : null}
              </PressableScale>
            </View>
          </View>

          {promoLabel ? (
            <View
              style={[
                styles.promoPill,
                meta.sticker.variant === 'ember' ? styles.promoEmber : styles.promoPlasma,
              ]}
            >
              <Text
                style={[
                  styles.promoText,
                  meta.sticker.variant === 'ember' ? styles.promoTextLight : styles.promoTextDark,
                ]}
              >
                {promoLabel}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.sheet}>
          <View style={styles.pillRow}>
            <View style={styles.pill}>
              <PlatformMark platform={meta.platform} size={8} />
              <Text style={styles.pillText}>{meta.platform}</Text>
            </View>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{meta.category}</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.name}</Text>

          <View style={styles.priceRow}>
            <NumberTick value={product.price} decimals={0} style={styles.priceLarge} />
            <Text style={styles.currency}>DZD</Text>
            {meta.originalPrice ? (
              <View style={styles.oldPricePill}>
                <Text style={styles.oldPrice}>{formatPrice(meta.originalPrice)}</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.stockCard}>
            <View style={styles.stockTop}>
              <View
                style={[
                  styles.stockDot,
                  { backgroundColor: lowStock || outOfStock ? colors.ember : colors.plasma },
                ]}
              />
              <Text style={[styles.stockLabel, (lowStock || outOfStock) && { color: colors.ember }]}>
                {outOfStock
                  ? 'OUT OF STOCK'
                  : lowStock
                  ? `ONLY ${meta.stock} LEFT`
                  : `${meta.stock} UNITS IN STOCK`}
              </Text>
            </View>
            <View style={styles.stockTrack}>
              <View
                style={[
                  styles.stockFill,
                  {
                    width: `${stockPercent}%`,
                    backgroundColor: lowStock || outOfStock ? colors.ember : colors.plasma,
                  },
                ]}
              />
            </View>
          </View>

          <Text style={styles.sectionTitle}>SPECS</Text>
          <View style={styles.specGrid}>
            {specs.map(([label, value]) => (
              <View key={label} style={styles.specCard}>
                <Text style={styles.specLabel}>{label}</Text>
                <Text style={styles.specValue} numberOfLines={1}>
                  {value}
                </Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>ABOUT THIS GEAR</Text>
          <Text style={styles.description}>
            {product.description ||
              'Factory-sealed LOADOUT gear with protective sleeve, quick-start guide, and authenticity card.'}
          </Text>
        </View>
      </ScrollView>

      {/* Floating bottom purchase bar */}
      <View style={[styles.bottomWrap, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
        <View style={styles.bottomBar}>
          <View style={styles.stepper}>
            <PressableScale
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={outOfStock || quantity <= 1}
              accessibilityLabel="Decrease quantity"
              style={styles.stepBtn}
            >
              <MinusIcon size={16} color={quantity <= 1 ? colors.fog : colors.bone} />
            </PressableScale>
            <Text style={styles.qtyText}>{quantity}</Text>
            <PressableScale
              onPress={() => setQuantity((q) => Math.min(meta.stock || 1, q + 1))}
              disabled={outOfStock || quantity >= meta.stock}
              accessibilityLabel="Increase quantity"
              style={styles.stepBtn}
            >
              <PlusIcon size={16} color={quantity >= meta.stock ? colors.fog : colors.bone} />
            </PressableScale>
          </View>

          <PressableScale
            onPress={handleAddToCart}
            disabled={outOfStock}
            accessibilityLabel={outOfStock ? 'Out of stock' : 'Add to cart'}
            style={[styles.addBtn, outOfStock && styles.addBtnDisabled]}
          >
            {addedFeedback ? <CheckIcon size={18} color={colors.ink} /> : null}
            <Text style={[styles.addBtnText, outOfStock && { color: colors.fog }]}>
              {outOfStock ? 'SOLD OUT' : addedFeedback ? 'ADDED' : 'ADD TO CART'}
            </Text>
          </PressableScale>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  hero: {
    position: 'relative',
    backgroundColor: colors.coal,
  },
  heroImage: {
    width: '100%',
    height: 400,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  topRight: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  floatingBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(8, 11, 20, 0.78)',
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.ember,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    ...typography.monoLabel,
    fontSize: 9,
    color: colors.bone,
  },
  promoPill: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  promoPlasma: {
    backgroundColor: colors.plasma,
  },
  promoEmber: {
    backgroundColor: colors.ember,
  },
  promoText: {
    ...typography.monoLabel,
    fontSize: 10,
  },
  promoTextDark: {
    color: colors.ink,
  },
  promoTextLight: {
    color: colors.bone,
  },
  sheet: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  pillRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  pillText: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
  },
  title: {
    ...typography.displayTitle,
    fontSize: 25,
    lineHeight: 31,
    color: colors.bone,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  priceLarge: {
    ...typography.displayPriceLarge,
    fontSize: 30,
    color: colors.bone,
  },
  currency: {
    ...typography.monoLabel,
    color: colors.fog,
  },
  oldPricePill: {
    marginLeft: spacing.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 3,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
  },
  oldPrice: {
    ...typography.monoMeta,
    fontSize: 10,
    color: colors.ember,
    textDecorationLine: 'line-through',
  },
  stockCard: {
    marginTop: spacing.md,
    padding: spacing.sm,
    borderRadius: radii.lg,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  stockTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.xs,
  },
  stockDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  stockLabel: {
    ...typography.monoLabel,
    fontSize: 10,
    color: colors.bone,
  },
  stockTrack: {
    height: 6,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    overflow: 'hidden',
  },
  stockFill: {
    height: '100%',
    borderRadius: radii.pill,
  },
  sectionTitle: {
    ...typography.monoLabel,
    color: colors.fog,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  specGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  specCard: {
    width: '48.5%',
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  specLabel: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
    marginBottom: 3,
  },
  specValue: {
    ...typography.monoLabel,
    fontSize: 11,
    color: colors.bone,
  },
  description: {
    ...typography.body,
    color: colors.bone,
    lineHeight: 23,
  },
  bottomWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    backgroundColor: 'transparent',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    padding: spacing.xs,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: radii.md,
    height: layout.touchTarget + 4,
  },
  stepBtn: {
    width: 40,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    ...typography.monoLabel,
    color: colors.bone,
    minWidth: 24,
    textAlign: 'center',
  },
  addBtn: {
    flex: 1,
    height: layout.touchTarget + 4,
    borderRadius: radii.md,
    backgroundColor: colors.plasma,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  addBtnDisabled: {
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  addBtnText: {
    ...typography.monoLabel,
    fontSize: 12,
    color: colors.ink,
  },
});
