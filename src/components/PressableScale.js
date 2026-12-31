/**
 * @file src/components/PressableScale.js
 * @description Tactile pressable wrapper for all LOADOUT buttons and interactive rows.
 * Applies a fast 120ms scale-to-0.96 spring on the UI thread and triggers
 * a light haptic impact via expo-haptics.
 */

import React from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PressableScale({
  children,
  onPress,
  disabled = false,
  haptic = true,
  scaleTo = 0.96,
  style,
  hitSlop = 4,
  accessibilityLabel,
  accessibilityRole = 'button',
}) {
  const scale = useSharedValue(1);
  const reducedMotion = useReducedMotion();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (disabled || reducedMotion) return;
    scale.value = withTiming(scaleTo, { duration: 120 });
  };

  const handlePressOut = () => {
    if (reducedMotion) return;
    scale.value = withSpring(1, { damping: 15, stiffness: 280 });
  };

  const handlePress = (event) => {
    if (disabled) return;
    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    if (onPress) onPress(event);
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled}
      hitSlop={hitSlop}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      style={[animatedStyle, style]}
    >
      {children}
    </AnimatedPressable>
  );
}
