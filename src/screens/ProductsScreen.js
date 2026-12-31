/**
 * @file src/screens/ProductsScreen.js
 * @description Redesigned LOADOUT catalog screen.
 * Flat header, category tiles, rounded hero card, trending rail, uniform
 * 2-column storefront grid, and a floating bottom navigation dock.
 */

import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '../art/Logo';
import { GearCover } from '../art/GearCover';
import { CategoryIcon, PlatformMark } from '../art/Glyphs';
import {
  CartIcon,
  CloseIcon,
  GridIcon,
  ReceiptIcon,
  SearchIcon,
  UserIcon,
} from '../art/Icons';
import { BrokenCoreIllustration, LoneControllerIllustration } from '../art/Illustrations';
import { PressableScale } from '../components/PressableScale';
import { ProductTile } from '../components/ProductTile';
import { UnderlineInput } from '../components/UnderlineInput';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import {
  CATEGORY_FILTERS,
  PLATFORM_FILTERS,
  useProducts,
} from '../hooks/useProducts';
import { formatPrice } from '../utils/formatPrice';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, layout, radii, spacing } from '../theme/spacing';

function TrendingCard({ item, onPress }) {
  const meta = item._meta;
  return (
    <PressableScale
      onPress={() => onPress(item)}
      accessibilityLabel={`${item.name}, ${formatPrice(item.price)}`}
      style={styles.trendingCard}
    >
      <GearCover product={item} compact style={styles.trendingImage} />
      <View style={styles.trendingBody}>
        <Text style={styles.trendingMeta} numberOfLines={1}>
          {meta.platform} · {meta.category}
        </Text>
        <Text style={styles.trendingName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.trendingPrice}>{formatPrice(item.price)}</Text>
      </View>
    </PressableScale>
  );
}

export function ProductsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, isAuthenticated, logout, loginPrompt, setLoginPrompt } = useAuth();
  const { itemCount } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [profileOpen, setProfileOpen] = useState(false);

  const {
    products,
    rails,
    isDefaultView,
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
    retry,
    refresh,
  } = useProducts();

  const { leftColumn, rightColumn } = useMemo(() => {
    const left = [];
    const right = [];
    products.forEach((item, idx) => {
      if (idx % 2 === 0) left.push(item);
      else right.push(item);
    });
    return { leftColumn: left, rightColumn: right };
  }, [products]);

  const handleOpenProduct = (product) => {
    navigation.navigate('ProductDetails', { product });
  };

  const handleCategoryPress = (category) => {
    toggleCategory(category);
  };

  const handleOrdersDock = () => {
    if (isAuthenticated) {
      navigation.navigate('Orders');
    } else {
      navigation.navigate('Login', { returnTo: 'Orders' });
    }
  };

  const hasFilters = Boolean(searchQuery.trim()) || selectedPlatform !== 'ALL' || Boolean(selectedCategory);

  return (
    <View style={styles.root}>
      {/* Flat storefront header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
        <View style={styles.brandBlock}>
          <Logo size="md" showMark={true} />
          <Text style={styles.brandSub}>
            GAMING GEAR // {isAuthenticated ? (user?.name || 'PLAYER').toUpperCase() : 'GUEST'}
          </Text>
        </View>

        <View style={styles.headerActions}>
          <PressableScale
            onPress={() => setProfileOpen(true)}
            accessibilityLabel={user ? 'Open account menu' : 'Sign in or register'}
            style={styles.iconBtn}
          >
            <UserIcon size={20} color={user ? colors.plasma : colors.bone} />
          </PressableScale>
          <PressableScale
            onPress={() => navigation.navigate('Cart')}
            accessibilityLabel={`Open cart with ${itemCount} items`}
            style={styles.iconBtn}
          >
            <CartIcon size={20} color={colors.bone} />
            {itemCount > 0 ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount > 99 ? '99+' : itemCount}</Text>
              </View>
            ) : null}
          </PressableScale>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 116 }]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.plasma}
            colors={[colors.plasma]}
            progressBackgroundColor={colors.coal}
          />
        }
      >
        {loginPrompt ? (
          <View style={styles.loginPromptBanner}>
            <Text style={styles.loginPromptText}>{loginPrompt}</Text>
            <PressableScale
              onPress={() => {
                setLoginPrompt(null);
                navigation.navigate('Login');
              }}
              accessibilityLabel="Sign in now"
              style={styles.loginPromptBtn}
            >
              <Text style={styles.loginPromptBtnText}>SIGN IN</Text>
            </PressableScale>
          </View>
        ) : null}

        {/* Search */}
        <View style={styles.searchWrap}>
          <UnderlineInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search gear, brands, categories..."
            accessibilityLabel="Search gear"
            leftSlot={<SearchIcon size={18} color={colors.fog} />}
            rightSlot={
              searchQuery ? (
                <PressableScale
                  onPress={() => setSearchQuery('')}
                  accessibilityLabel="Clear search"
                  style={styles.clearBtn}
                >
                  <CloseIcon size={15} color={colors.fog} />
                </PressableScale>
              ) : null
            }
            containerStyle={styles.searchInputWrap}
          />
        </View>

        {/* Category tiles */}
        <Text style={styles.sectionLabel}>SHOP BY CATEGORY</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {CATEGORY_FILTERS.map((category) => {
            const active = selectedCategory === category;
            return (
              <PressableScale
                key={category}
                onPress={() => handleCategoryPress(category)}
                accessibilityLabel={`Filter by category ${category}`}
                style={[styles.categoryTile, active && styles.categoryTileActive]}
              >
                <View style={[styles.categoryIconWrap, active && styles.categoryIconWrapActive]}>
                  <CategoryIcon
                    category={category}
                    size={20}
                    color={active ? colors.ink : colors.plasma}
                  />
                </View>
                <Text
                  style={[styles.categoryLabel, active && styles.categoryLabelActive]}
                  numberOfLines={1}
                >
                  {category}
                </Text>
              </PressableScale>
            );
          })}
        </ScrollView>

        {/* Ecosystem chips */}
        <Text style={styles.sectionLabel}>COMPATIBILITY</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.platformRow}
        >
          {PLATFORM_FILTERS.map((platform) => {
            const active = selectedPlatform === platform;
            return (
              <PressableScale
                key={platform}
                onPress={() => setSelectedPlatform(platform)}
                accessibilityLabel={`Filter by ecosystem ${platform}`}
                style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
              >
                {platform !== 'ALL' ? (
                  <PlatformMark
                    platform={platform}
                    size={8}
                    color={active ? colors.ink : undefined}
                  />
                ) : null}
                <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
                  {platform}
                </Text>
              </PressableScale>
            );
          })}
        </ScrollView>

        {loading && !refreshing ? (
          <View style={styles.stateBox}>
            <ActivityIndicator size="large" color={colors.plasma} />
            <Text style={styles.loadingText}>LOADING GEAR...</Text>
          </View>
        ) : null}

        {!loading && error ? (
          <View style={styles.stateBox}>
            <BrokenCoreIllustration size={110} />
            <Text style={styles.stateTitle}>CONNECTION LOST</Text>
            <Text style={styles.stateCopy}>{error.message}</Text>
            <PressableScale
              onPress={retry}
              accessibilityLabel="Retry loading products"
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryBtnText}>TRY AGAIN</Text>
            </PressableScale>
          </View>
        ) : null}

        {!loading && !error && products.length === 0 ? (
          <View style={styles.stateBox}>
            <LoneControllerIllustration size={110} />
            <Text style={styles.stateTitle}>NO GEAR FOUND</Text>
            <Text style={styles.stateCopy}>
              Try a different search or clear your category and compatibility filters.
            </Text>
            <PressableScale
              onPress={clearFilters}
              accessibilityLabel="Reset filters"
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryBtnText}>CLEAR FILTERS</Text>
            </PressableScale>
          </View>
        ) : null}

        {!loading && !error && products.length > 0 ? (
          <>
            {isDefaultView && rails.featured ? (
              <>
                <Text style={styles.sectionLabel}>FEATURED DROP</Text>
                <View style={styles.featuredCard}>
                  <GearCover product={rails.featured} compact style={styles.featuredImage} />
                  <View style={styles.featuredInfo}>
                    <View style={styles.featuredPill}>
                      <Text style={styles.featuredPillText}>GEAR OF THE WEEK</Text>
                    </View>
                    <Text style={styles.featuredMeta}>
                      {rails.featured._meta.platform} · {rails.featured._meta.category}
                    </Text>
                    <Text style={styles.featuredTitle} numberOfLines={3}>
                      {rails.featured.name}
                    </Text>
                    <Text style={styles.featuredPrice}>
                      {formatPrice(rails.featured.price)}
                    </Text>
                    <PressableScale
                      onPress={() => handleOpenProduct(rails.featured)}
                      accessibilityLabel={`View ${rails.featured.name}`}
                      style={styles.featuredBtn}
                    >
                      <Text style={styles.featuredBtnText}>VIEW GEAR</Text>
                    </PressableScale>
                  </View>
                </View>
              </>
            ) : null}

            {isDefaultView && rails.topLoadouts?.length ? (
              <>
                <Text style={styles.sectionLabel}>TRENDING NOW</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.trendingRow}
                >
                  {rails.topLoadouts.map((item) => (
                    <TrendingCard key={`trend-${item._id}`} item={item} onPress={handleOpenProduct} />
                  ))}
                </ScrollView>
              </>
            ) : null}

            <View style={styles.gridHeaderRow}>
              <Text style={styles.sectionLabel}>
                {hasFilters ? `RESULTS (${products.length})` : 'ALL GEAR'}
              </Text>
              {hasFilters ? (
                <PressableScale
                  onPress={clearFilters}
                  accessibilityLabel="Clear all filters"
                  style={styles.resetChip}
                >
                  <Text style={styles.resetChipText}>RESET</Text>
                </PressableScale>
              ) : null}
            </View>

            <View style={styles.grid}>
              <View style={styles.column}>
                {leftColumn.map((item) => (
                  <ProductTile
                    key={item._id}
                    product={item}
                    isWishlisted={isWishlisted(item._id)}
                    onPress={handleOpenProduct}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </View>
              <View style={styles.column}>
                {rightColumn.map((item) => (
                  <ProductTile
                    key={item._id}
                    product={item}
                    isWishlisted={isWishlisted(item._id)}
                    onPress={handleOpenProduct}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </View>
            </View>
          </>
        ) : null}
      </ScrollView>

      {/* Floating bottom navigation dock */}
      <View style={[styles.dockWrap, { paddingBottom: Math.max(insets.bottom, spacing.xs) }]}>
        <View style={styles.dock}>
          <PressableScale
            onPress={() => {}}
            accessibilityLabel="Shop catalog"
            style={styles.dockItem}
          >
            <GridIcon size={20} color={colors.plasma} />
            <Text style={[styles.dockLabel, styles.dockLabelActive]}>SHOP</Text>
          </PressableScale>

          <PressableScale
            onPress={handleOrdersDock}
            accessibilityLabel="View my orders"
            style={styles.dockItem}
          >
            <ReceiptIcon size={20} color={colors.fog} />
            <Text style={styles.dockLabel}>ORDERS</Text>
          </PressableScale>

          <PressableScale
            onPress={() => navigation.navigate('Cart')}
            accessibilityLabel={`Open cart with ${itemCount} items`}
            style={styles.dockItem}
          >
            <View>
              <CartIcon size={20} color={colors.fog} />
              {itemCount > 0 ? (
                <View style={styles.dockBadge}>
                  <Text style={styles.dockBadgeText}>{itemCount > 9 ? '9+' : itemCount}</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.dockLabel}>CART</Text>
          </PressableScale>

          <PressableScale
            onPress={() => setProfileOpen(true)}
            accessibilityLabel="Open profile menu"
            style={styles.dockItem}
          >
            <UserIcon size={20} color={colors.fog} />
            <Text style={styles.dockLabel}>PROFILE</Text>
          </PressableScale>
        </View>
      </View>

      {/* Profile / account sheet */}
      <Modal
        visible={profileOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setProfileOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.profileSheet, { paddingBottom: Math.max(insets.bottom, spacing.md) + spacing.md }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetTop}>
              <Text style={styles.sheetKicker}>
                {isAuthenticated ? 'SIGNED IN' : 'GUEST MODE'}
              </Text>
              <PressableScale
                onPress={() => setProfileOpen(false)}
                accessibilityLabel="Close profile sheet"
                style={styles.closeBtn}
              >
                <CloseIcon size={18} color={colors.bone} />
              </PressableScale>
            </View>

            <Text style={styles.sheetName}>
              {isAuthenticated ? user?.name || user?.email : 'GUEST PLAYER'}
            </Text>
            <Text style={styles.sheetSub}>
              {isAuthenticated
                ? user?.email
                : 'Sign in to save your cart and track your gear orders.'}
            </Text>

            {isAuthenticated ? (
              <View style={styles.sheetActions}>
                <PressableScale
                  onPress={() => {
                    setProfileOpen(false);
                    navigation.navigate('Orders');
                  }}
                  accessibilityLabel="View my orders"
                  style={styles.sheetPrimaryBtn}
                >
                  <Text style={styles.sheetPrimaryText}>MY ORDERS</Text>
                </PressableScale>
                <PressableScale
                  onPress={async () => {
                    await logout();
                    setProfileOpen(false);
                  }}
                  accessibilityLabel="Log out"
                  style={styles.sheetDangerBtn}
                >
                  <Text style={styles.sheetDangerText}>LOG OUT</Text>
                </PressableScale>
              </View>
            ) : (
              <View style={styles.sheetActions}>
                <PressableScale
                  onPress={() => {
                    setProfileOpen(false);
                    navigation.navigate('Login');
                  }}
                  accessibilityLabel="Sign in to your account"
                  style={styles.sheetPrimaryBtn}
                >
                  <Text style={styles.sheetPrimaryText}>SIGN IN</Text>
                </PressableScale>
                <PressableScale
                  onPress={() => {
                    setProfileOpen(false);
                    navigation.navigate('Login', { initialMode: 'register' });
                  }}
                  accessibilityLabel="Create a new account"
                  style={styles.sheetOutlineBtn}
                >
                  <Text style={styles.sheetOutlineText}>CREATE ACCOUNT</Text>
                </PressableScale>
              </View>
            )}
          </View>
        </View>
      </Modal>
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
  brandBlock: {
    flex: 1,
  },
  brandSub: {
    ...typography.monoMeta,
    color: colors.fog,
    fontSize: 9,
    marginTop: 2,
    marginLeft: 30,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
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
  badgeText: {
    ...typography.monoLabel,
    fontSize: 9,
    color: colors.bone,
  },
  scrollContent: {
    paddingTop: spacing.xs,
  },
  loginPromptBanner: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.plasma,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  loginPromptText: {
    flex: 1,
    ...typography.monoMeta,
    color: colors.bone,
  },
  loginPromptBtn: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.plasma,
    borderRadius: radii.pill,
  },
  loginPromptBtnText: {
    ...typography.monoLabel,
    fontSize: 10,
    color: colors.ink,
  },
  searchWrap: {
    paddingHorizontal: spacing.md,
  },
  searchInputWrap: {
    marginBottom: spacing.xs,
  },
  clearBtn: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionLabel: {
    ...typography.monoLabel,
    color: colors.fog,
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  categoryRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
    paddingBottom: spacing.xxs,
  },
  categoryTile: {
    width: 104,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.lg,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    alignItems: 'center',
    gap: 6,
  },
  categoryTileActive: {
    borderColor: colors.plasma,
    backgroundColor: '#102332',
  },
  categoryIconWrap: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIconWrapActive: {
    backgroundColor: colors.plasma,
    borderColor: colors.plasma,
  },
  categoryLabel: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: colors.bone,
  },
  platformRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
    paddingBottom: spacing.xxs,
  },
  chip: {
    height: 36,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: borders.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipActive: {
    backgroundColor: colors.plasma,
    borderColor: colors.plasma,
  },
  chipInactive: {
    backgroundColor: colors.coal,
    borderColor: colors.steel,
  },
  chipText: {
    ...typography.monoLabel,
    fontSize: 10,
  },
  chipTextActive: {
    color: colors.ink,
  },
  chipTextInactive: {
    color: colors.fog,
  },
  stateBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxl,
    gap: spacing.sm,
  },
  loadingText: {
    ...typography.monoMeta,
    color: colors.fog,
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
  featuredCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.xs,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    padding: spacing.sm,
    flexDirection: 'row',
    gap: spacing.md,
  },
  featuredImage: {
    width: 128,
    height: 172,
    borderRadius: radii.lg,
  },
  featuredInfo: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  featuredPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.xs,
    paddingVertical: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.plasma,
  },
  featuredPillText: {
    ...typography.monoLabel,
    fontSize: 8,
    color: colors.ink,
  },
  featuredMeta: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
    marginTop: 4,
  },
  featuredTitle: {
    ...typography.displayCardTitle,
    fontSize: 15,
    lineHeight: 19,
    color: colors.bone,
  },
  featuredPrice: {
    ...typography.displayPrice,
    color: colors.bone,
  },
  featuredBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.plasma,
  },
  featuredBtnText: {
    ...typography.monoLabel,
    fontSize: 10,
    color: colors.ink,
  },
  trendingRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    paddingBottom: spacing.xxs,
  },
  trendingCard: {
    width: 146,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  trendingImage: {
    width: '100%',
    height: 126,
  },
  trendingBody: {
    padding: spacing.xs,
    gap: 2,
  },
  trendingMeta: {
    ...typography.monoMeta,
    fontSize: 8,
    color: colors.fog,
  },
  trendingName: {
    ...typography.displayCardTitle,
    fontSize: 11,
    color: colors.bone,
  },
  trendingPrice: {
    ...typography.monoLabel,
    fontSize: 10,
    color: colors.plasma,
    marginTop: 2,
  },
  gridHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: spacing.md,
  },
  resetChip: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
  },
  resetChipText: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.plasma,
  },
  grid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  column: {
    flex: 1,
  },
  dockWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    backgroundColor: 'transparent',
  },
  dock: {
    height: layout.dockHeight,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.xs,
  },
  dockItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: spacing.xs,
  },
  dockLabel: {
    ...typography.monoMeta,
    fontSize: 8,
    color: colors.fog,
  },
  dockLabelActive: {
    color: colors.plasma,
  },
  dockBadge: {
    position: 'absolute',
    top: -6,
    right: -12,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
    borderRadius: radii.pill,
    backgroundColor: colors.ember,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dockBadgeText: {
    ...typography.monoLabel,
    fontSize: 8,
    color: colors.bone,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(4, 7, 15, 0.78)',
    justifyContent: 'flex-end',
  },
  profileSheet: {
    backgroundColor: colors.coal,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    borderTopWidth: borders.hairline,
    borderColor: colors.steel,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.steel,
    marginBottom: spacing.sm,
  },
  sheetTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sheetKicker: {
    ...typography.monoMeta,
    color: colors.plasma,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetName: {
    ...typography.displayTitle,
    color: colors.bone,
    marginTop: spacing.xs,
  },
  sheetSub: {
    ...typography.bodySmall,
    color: colors.fog,
    marginTop: spacing.xxs,
    marginBottom: spacing.lg,
  },
  sheetActions: {
    gap: spacing.sm,
  },
  sheetPrimaryBtn: {
    minHeight: layout.touchTarget + 4,
    backgroundColor: colors.plasma,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetPrimaryText: {
    ...typography.monoLabel,
    fontSize: 12,
    color: colors.ink,
  },
  sheetOutlineBtn: {
    minHeight: layout.touchTarget + 4,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetOutlineText: {
    ...typography.monoLabel,
    fontSize: 12,
    color: colors.bone,
  },
  sheetDangerBtn: {
    minHeight: layout.touchTarget + 4,
    borderWidth: borders.hairline,
    borderColor: colors.ember,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetDangerText: {
    ...typography.monoLabel,
    fontSize: 12,
    color: colors.ember,
  },
});
