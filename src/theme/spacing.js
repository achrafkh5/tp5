/**
 * @file src/theme/spacing.js
 * @description 4pt base grid spacing, rounded surface radii, and border tokens
 * for LOADOUT's soft arcade-storefront UI.
 */

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii = {
  /** Small chips and inline controls */
  sm: 10,
  /** Inputs and compact buttons */
  md: 14,
  /** Rounded cards and panels */
  lg: 20,
  /** Large sheets and hero cards */
  xl: 28,
  /** Full pill buttons and badges */
  pill: 999,
  /** Legacy alias kept for any untouched component */
  none: 0,
};

export const borders = {
  /** 1px hairline border */
  hairline: 1,
};

export const layout = {
  /** Minimum accessible touch target size (48dp) */
  touchTarget: 48,
  /** Floating bottom dock height */
  dockHeight: 64,
};
