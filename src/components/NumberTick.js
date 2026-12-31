/**
 * @file src/components/NumberTick.js
 * @description Smooth count-up / tick animation for DZD prices and cart totals.
 * Uses Reanimated shared values + useAnimatedReaction and thin-space thousands formatting.
 */

import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import {
  Easing,
  runOnJS,
  useAnimatedReaction,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

function formatNumber(val, decimals) {
  if (decimals === 0) {
    const rounded = Math.round(val);
    return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
  }
  return val.toFixed(decimals);
}

export function NumberTick({
  value = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 380,
  style,
}) {
  const numericTarget = Number(value) || 0;
  const reducedMotion = useReducedMotion();
  const animatedValue = useSharedValue(numericTarget);
  const [displayText, setDisplayText] = useState(
    `${prefix}${formatNumber(numericTarget, decimals)}${suffix}`
  );

  useEffect(() => {
    if (reducedMotion) {
      animatedValue.value = numericTarget;
      setDisplayText(`${prefix}${formatNumber(numericTarget, decimals)}${suffix}`);
      return;
    }
    animatedValue.value = withTiming(numericTarget, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [animatedValue, decimals, duration, numericTarget, prefix, reducedMotion, suffix]);

  const updateText = (val) => {
    setDisplayText(`${prefix}${formatNumber(val, decimals)}${suffix}`);
  };

  useAnimatedReaction(
    () => animatedValue.value,
    (current, previous) => {
      if (current !== previous) {
        runOnJS(updateText)(current);
      }
    },
    [decimals, prefix, suffix]
  );

  return <Text style={style}>{displayText}</Text>;
}
