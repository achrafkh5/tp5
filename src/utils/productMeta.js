/**
 * @file src/utils/productMeta.js
 * @description Metadata & palette helpers for LOADOUT gear.
 * Reads explicit database fields (platform, category, warranty, edition, stock,
 * originalPrice, releaseYear) first, falling back to deterministic hashing only
 * when any field is missing.
 */

import { colors, coverPalettes } from '../theme/colors';

const PLATFORMS = ['PC', 'PS5', 'XBOX', 'SWITCH', 'UNIVERSAL'];
const CATEGORIES = ['CONTROLLERS', 'AUDIO', 'KEYBOARDS', 'MICE', 'DISPLAYS', 'CHAIRS', 'ACCESSORIES'];
const WARRANTIES = ['1Y', '2Y'];
const EDITIONS = ['STANDARD', 'PRO', 'WIRELESS', 'LIMITED', 'COLLECTOR'];

export function hashString(input = '') {
  const str = String(input || 'loadout-default');
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getCoverPalette(productId) {
  const hash = hashString(productId);
  return coverPalettes[hash % coverPalettes.length];
}

function normalizePlatform(rawPlatform, category = '', name = '', hash = 0) {
  const src = `${rawPlatform || ''} ${category} ${name}`.toUpperCase();
  if (src.includes('PS5') || src.includes('PS4') || src.includes('PLAYSTATION')) return 'PS5';
  if (src.includes('XBOX')) return 'XBOX';
  if (src.includes('SWITCH') || src.includes('NINTENDO')) return 'SWITCH';
  if (src.includes('UNIVERSAL') || src.includes('CROSS')) return 'UNIVERSAL';
  if (src.includes('PC') || src.includes('WINDOWS')) return 'PC';
  return PLATFORMS[hash % PLATFORMS.length];
}

function normalizeCategory(category = '', name = '', hash = 0) {
  const upper = `${category} ${name}`.toUpperCase();
  for (const item of CATEGORIES) {
    if (upper.includes(item)) return item;
  }
  return CATEGORIES[(hash >> 3) % CATEGORIES.length];
}

/**
 * Compatibility color coding as thin 2px top borders:
 * PS5 = bone, Xbox = plasma, Switch = ember, Universal = fog, PC = steel.
 */
export function getPlatformAccentColor(platform = '') {
  const upper = String(platform).toUpperCase();
  if (upper.includes('PS')) return colors.bone;
  if (upper.includes('XBOX')) return colors.plasma;
  if (upper.includes('SWITCH')) return colors.ember;
  if (upper.includes('UNIVERSAL')) return colors.fog;
  return colors.steel;
}

export function deriveProductMeta(product = {}, index = 0) {
  const id = product._id || product.id || `item-${index}`;
  const hash = hashString(id);
  const palette = getCoverPalette(id);

  const platform = normalizePlatform(product.platform, product.category, product.name, hash);
  const category = normalizeCategory(product.category, product.name, hash);
  const warranty = product.warranty || WARRANTIES[(hash >> 6) % WARRANTIES.length];
  const edition = product.edition || EDITIONS[(hash >> 9) % EDITIONS.length];
  const stock = typeof product.stock === 'number' ? product.stock : 0;
  const originalPrice =
    typeof product.originalPrice === 'number' && product.originalPrice > Number(product.price || 0)
      ? product.originalPrice
      : null;
  const releaseYear = product.releaseYear || 2024;
  const sku = `LDT-${String((hash % 9000) + 1000)}`;

  // Sticker priority: LAST UNITS (stock > 0 && stock < 4) -> SALE -> NEW
  let sticker = null;
  if (stock > 0 && stock < 4) {
    sticker = { label: 'LAST UNITS', variant: 'ember' };
  } else if (originalPrice) {
    sticker = { label: 'SALE', variant: 'ember' };
  } else if (releaseYear >= 2025) {
    sticker = { label: 'NEW', variant: 'plasma' };
  }

  return {
    id,
    hash,
    palette,
    platform,
    platformColor: getPlatformAccentColor(platform),
    category,
    warranty,
    edition: String(edition).toUpperCase(),
    stock,
    originalPrice,
    releaseYear,
    sku,
    sticker,
    indexNumber: String(index + 1).padStart(2, '0'),
  };
}
