/**
 * @file src/screens/SplashScreen.js
 * @description Static branded startup screen: logo mark, LOADOUT wordmark,
 * arcade tagline, and a subtle loading bar. No spinning elements.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Logo } from '../art/Logo';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, radii } from '../theme/spacing';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.centerBlock}>
        <View style={styles.logoWrap}>
          <Logo size="lg" showMark={true} />
        </View>
        <Text style={styles.tagline}>GAMING GEAR STORE</Text>
      </View>
      <View style={styles.footerBlock}>
        <View style={styles.loadTrack}>
          <View style={styles.loadFill} />
        </View>
        <Text style={styles.loadingLabel}>PREPARING YOUR LOADOUT</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.ink,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  centerBlock: {
    alignItems: 'center',
  },
  logoWrap: {
    marginBottom: spacing.xs,
  },
  tagline: {
    ...typography.monoLabel,
    color: colors.plasma,
    letterSpacing: 2.4,
    marginTop: spacing.xs,
  },
  footerBlock: {
    position: 'absolute',
    bottom: 72,
    alignItems: 'center',
    gap: spacing.xs,
  },
  loadTrack: {
    width: 120,
    height: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.steel,
    overflow: 'hidden',
  },
  loadFill: {
    width: '62%',
    height: '100%',
    borderRadius: radii.pill,
    backgroundColor: colors.plasma,
  },
  loadingLabel: {
    ...typography.monoMeta,
    fontSize: 9,
    color: colors.fog,
  },
});
