/**
 * @file src/theme/colors.js
 * @description Strict color palette for LOADOUT.
 * Only these 7 tokens are permitted across the entire application so the
 * dark arcade-armory aesthetic stays disciplined and cohesive.
 */

export const colors = {
  /** Main dark background (armory vault) */
  ink: '#080B14',
  /** Raised surfaces (cards, sticky bars, inputs) */
  coal: '#111726',
  /** 1px hairline dividers, borders, inactive chip outlines */
  steel: '#26314A',
  /** Secondary metadata text and muted labels */
  fog: '#8B9BB8',
  /** Primary text on dark surfaces; also used as inverted sheet background */
  bone: '#F0F4FF',
  /** The ONE accent color: primary CTAs and active filter/tab states (max 1-2x per screen) */
  plasma: '#00E5FF',
  /** Sale tags, low-stock warnings, destructive actions, and validation errors */
  ember: '#FF3B6B',
};

/**
 * Curated 8 harmonious 3-color palettes for procedural GearCover SVG art.
 * Each palette is derived from or complementary to the core LOADOUT tokens
 * without introducing off-brand neon gradients.
 */
export const coverPalettes = [
  { bg: '#111726', primary: '#F0F4FF', accent: '#00E5FF' },
  { bg: '#131A2E', primary: '#E6ECFF', accent: '#FF3B6B' },
  { bg: '#161C33', primary: '#F0F4FF', accent: '#7C5CFF' },
  { bg: '#0F1B24', primary: '#E8F7FF', accent: '#00E5FF' },
  { bg: '#1B1430', primary: '#F1ECFF', accent: '#FFB547' },
  { bg: '#141B2D', primary: '#F0F4FF', accent: '#4ADE80' },
  { bg: '#0D1626', primary: '#DCE7FF', accent: '#38BDF8' },
  { bg: '#231324', primary: '#FFEFF5', accent: '#FF3B6B' },
];
