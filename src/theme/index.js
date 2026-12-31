/**
 * @file src/theme/index.js
 * @description Central theme barrel export for LOADOUT.
 * Import { theme } or individual token modules from here; never hardcode
 * hex colors, font names, or arbitrary spacing in screens/components.
 */

import { colors, coverPalettes } from './colors';
import { fontFamilies, typeScale, typography } from './typography';
import { spacing, radii, borders, layout } from './spacing';

export const theme = {
  colors,
  coverPalettes,
  fontFamilies,
  typeScale,
  typography,
  spacing,
  radii,
  borders,
  layout,
};

export {
  colors,
  coverPalettes,
  fontFamilies,
  typeScale,
  typography,
  spacing,
  radii,
  borders,
  layout,
};
