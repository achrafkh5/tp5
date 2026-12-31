/**
 * @file src/data/productImages.js
 * @description Bundled product photos for the 18 seeded LOADOUT gear items.
 * Photos were sourced from official manufacturer / product pages, cropped and
 * normalized to 600x900 posters under assets/products/. Metro requires static
 * require paths, so they are mapped by product `_id` here.
 */

export const PRODUCT_IMAGES = {
  'loadout-001': require('../../assets/products/loadout-001.jpg'),
  'loadout-002': require('../../assets/products/loadout-002.jpg'),
  'loadout-003': require('../../assets/products/loadout-003.jpg'),
  'loadout-004': require('../../assets/products/loadout-004.jpg'),
  'loadout-005': require('../../assets/products/loadout-005.jpg'),
  'loadout-006': require('../../assets/products/loadout-006.jpg'),
  'loadout-007': require('../../assets/products/loadout-007.jpg'),
  'loadout-008': require('../../assets/products/loadout-008.jpg'),
  'loadout-009': require('../../assets/products/loadout-009.jpg'),
  'loadout-010': require('../../assets/products/loadout-010.jpg'),
  'loadout-011': require('../../assets/products/loadout-011.jpg'),
  'loadout-012': require('../../assets/products/loadout-012.jpg'),
  'loadout-013': require('../../assets/products/loadout-013.jpg'),
  'loadout-014': require('../../assets/products/loadout-014.jpg'),
  'loadout-015': require('../../assets/products/loadout-015.jpg'),
  'loadout-016': require('../../assets/products/loadout-016.jpg'),
  'loadout-017': require('../../assets/products/loadout-017.jpg'),
  'loadout-018': require('../../assets/products/loadout-018.jpg'),
};

/**
 * Resolve a bundled poster for a product by id (or by matching slug/name key).
 * Returns a static require() asset source or null when not bundled.
 */
export function getLocalProductImage(product) {
  if (!product) return null;
  const id = product._id || product.id;
  if (id && PRODUCT_IMAGES[id]) return PRODUCT_IMAGES[id];
  return null;
}
