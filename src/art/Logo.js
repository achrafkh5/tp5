/**
 * @file src/art/Logo.js
 * @description LOADOUT wordmark paired with a hexagonal power-core emblem.
 * Keeps the brand mark sharp and minimal across Login, Splash, and Header.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Polygon } from 'react-native-svg';
import { colors } from '../theme/colors';
import { fontFamilies } from '../theme/typography';
import { spacing } from '../theme/spacing';

export function Logo({ size = 'md', showMark = true, color = colors.bone }) {
  const fontSize = size === 'lg' ? 32 : size === 'sm' ? 16 : 22;
  const iconSize = size === 'lg' ? 28 : size === 'sm' ? 16 : 22;

  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="LOADOUT">
      {showMark && (
        <Svg width={iconSize} height={iconSize} viewBox="0 0 28 28" style={styles.mark}>
          <Polygon
            points="14,1.5 25,8 25,20 14,26.5 3,20 3,8"
            stroke={color}
            strokeWidth="2"
            fill="none"
          />
          <Path d="M15.5 5.5 L9 14.5 H13.5 L12.5 22.5 L19 13.5 H14.5 Z" fill={colors.plasma} />
        </Svg>
      )}
      <Text
        style={[
          styles.wordmark,
          {
            fontSize,
            lineHeight: fontSize * 1.1,
            color,
          },
        ]}
      >
        LOADOUT
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mark: {
    marginRight: spacing.xs,
  },
  wordmark: {
    fontFamily: fontFamilies.displayExtraBold,
    letterSpacing: -1,
    textTransform: 'uppercase',
  },
});
