/**
 * @file src/components/AchievementToast.js
 * @description Floating rounded cart toast ("ADDED TO CART: <title>").
 * Displayed for 2 seconds when gear is added to the cart.
 */

import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckIcon } from '../art/Icons';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, spacing, radii } from '../theme/spacing';

export function AchievementToast({ title, visible }) {
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const translateY = useSharedValue(-120);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = reducedMotion
        ? 0
        : withTiming(0, { duration: 240, easing: Easing.out(Easing.cubic) });
      opacity.value = withTiming(1, { duration: 180 });
    } else {
      translateY.value = reducedMotion
        ? -120
        : withTiming(-120, { duration: 200, easing: Easing.in(Easing.cubic) });
      opacity.value = withTiming(0, { duration: 160 });
    }
  }, [opacity, reducedMotion, translateY, visible]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!title && !visible) return null;

  return (
    <Animated.View
      style={[styles.toast, { top: insets.top + spacing.xs }, animStyle]}
      pointerEvents="none"
    >
      <View style={styles.badge}>
        <CheckIcon size={16} color={colors.ink} />
      </View>
      <View style={styles.textCol}>
        <Text style={styles.kicker}>ADDED TO CART</Text>
        <Text style={styles.title} numberOfLines={1}>
          {String(title || '').toUpperCase()}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    zIndex: 999,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.plasma,
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    gap: spacing.sm,
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: radii.pill,
    backgroundColor: colors.plasma,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textCol: {
    flex: 1,
  },
  kicker: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.plasma,
  },
  title: {
    ...typography.monoLabel,
    color: colors.bone,
    marginTop: 1,
  },
});
