/**
 * @file src/theme/typography.js
 * @description Typography scale and font families for LOADOUT.
 * Uses Unbounded (display/prices), Space Mono (metadata/labels), and DM Sans (body/inputs).
 * System fonts (Inter/Roboto/San Francisco) are intentionally excluded.
 */

export const fontFamilies = {
  displayRegular: 'Unbounded_400Regular',
  displaySemiBold: 'Unbounded_600SemiBold',
  displayBold: 'Unbounded_700Bold',
  displayExtraBold: 'Unbounded_800ExtraBold',
  monoRegular: 'SpaceMono_400Regular',
  monoBold: 'SpaceMono_700Bold',
  bodyRegular: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodyBold: 'DMSans_700Bold',
};

/**
 * Modular type scale (11, 13, 15, 18, 24, 32, 48, 72) with explicit
 * lineHeight and letterSpacing so every text element locks to the 4pt grid.
 */
export const typeScale = {
  xs: { fontSize: 11, lineHeight: 14, letterSpacing: 1.2 },
  sm: { fontSize: 13, lineHeight: 18, letterSpacing: 0.4 },
  md: { fontSize: 15, lineHeight: 22, letterSpacing: 0.1 },
  lg: { fontSize: 18, lineHeight: 24, letterSpacing: -0.2 },
  xl: { fontSize: 24, lineHeight: 30, letterSpacing: -0.5 },
  xxl: { fontSize: 32, lineHeight: 38, letterSpacing: -0.8 },
  hero: { fontSize: 48, lineHeight: 52, letterSpacing: -1.2 },
  index: { fontSize: 72, lineHeight: 72, letterSpacing: -2.0 },
};

/**
 * Pre-composed text styles for consistent use across screens and components.
 */
export const typography = {
  /** Large brand wordmark and hero titles */
  displayHero: {
    fontFamily: fontFamilies.displayExtraBold,
    ...typeScale.xxl,
  },
  displayTitle: {
    fontFamily: fontFamilies.displayBold,
    ...typeScale.xl,
  },
  displayCardTitle: {
    fontFamily: fontFamilies.displaySemiBold,
    fontSize: 13,
    lineHeight: 17,
    letterSpacing: -0.2,
  },
  displayPrice: {
    fontFamily: fontFamilies.displayBold,
    ...typeScale.lg,
  },
  displayPriceLarge: {
    fontFamily: fontFamilies.displayExtraBold,
    ...typeScale.xxl,
  },
  /** Oversized cropped tile index numbers (01, 02, 03) */
  outlineIndex: {
    fontFamily: fontFamilies.displayExtraBold,
    ...typeScale.index,
  },
  /** Uppercase tracked mono for spec rows, spine strips, and form labels */
  monoLabel: {
    fontFamily: fontFamilies.monoBold,
    ...typeScale.xs,
    textTransform: 'uppercase',
  },
  monoMeta: {
    fontFamily: fontFamilies.monoRegular,
    ...typeScale.xs,
    textTransform: 'uppercase',
  },
  monoBody: {
    fontFamily: fontFamilies.monoRegular,
    ...typeScale.sm,
  },
  /** Clean body copy and form inputs */
  body: {
    fontFamily: fontFamilies.bodyRegular,
    ...typeScale.md,
  },
  bodyMedium: {
    fontFamily: fontFamilies.bodyMedium,
    ...typeScale.md,
  },
  bodySmall: {
    fontFamily: fontFamilies.bodyRegular,
    ...typeScale.sm,
  },
};
