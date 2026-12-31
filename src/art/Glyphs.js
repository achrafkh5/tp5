/**
 * @file src/art/Glyphs.js
 * @description Controller face-button glyphs (Circle, Cross, Triangle, Square),
 * compact ecosystem badge marks, and gear category icons drawn as pure 2px-stroke SVG.
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';
import { colors } from '../theme/colors';

const STROKE_PROPS = {
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
};

export function CircleGlyph({ size = 12, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Circle cx="8" cy="8" r="5.5" stroke={color} {...STROKE_PROPS} />
    </Svg>
  );
}

export function CrossGlyph({ size = 12, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Line x1="3.5" y1="3.5" x2="12.5" y2="12.5" stroke={color} {...STROKE_PROPS} />
      <Line x1="12.5" y1="3.5" x2="3.5" y2="12.5" stroke={color} {...STROKE_PROPS} />
    </Svg>
  );
}

export function TriangleGlyph({ size = 12, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Polygon points="8,2.5 13.5,13 2.5,13" stroke={color} {...STROKE_PROPS} />
    </Svg>
  );
}

export function SquareGlyph({ size = 12, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Rect x="3" y="3" width="10" height="10" stroke={color} {...STROKE_PROPS} />
    </Svg>
  );
}

/**
 * Horizontal row of the four controller face-button symbols for empty states and dividers.
 */
export function FaceButtonRow({ size = 14, color = colors.fog, accentLast = true }) {
  return (
    <View style={styles.row}>
      <TriangleGlyph size={size} color={color} />
      <CircleGlyph size={size} color={color} />
      <CrossGlyph size={size} color={accentLast ? colors.plasma : color} />
      <SquareGlyph size={size} color={color} />
    </View>
  );
}

/**
 * Small gear-category icons for the filter chips.
 */
export function CategoryIcon({ category = 'CONTROLLERS', size = 12, color = colors.fog }) {
  const c = String(category).toUpperCase();
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      {c === 'CONTROLLERS' && (
        <>
          <Path d="M4 5H12L14.5 13H11L10 10H6L5 13H1.5Z" stroke={color} {...STROKE_PROPS} />
          <Line x1="4" y1="8" x2="6" y2="8" stroke={color} {...STROKE_PROPS} />
          <Line x1="5" y1="7" x2="5" y2="9" stroke={color} {...STROKE_PROPS} />
        </>
      )}
      {c === 'AUDIO' && (
        <>
          <Path d="M3 9V8A5 5 0 0 1 13 8V9" stroke={color} {...STROKE_PROPS} />
          <Rect x="1.5" y="9" width="3" height="5" stroke={color} {...STROKE_PROPS} />
          <Rect x="11.5" y="9" width="3" height="5" stroke={color} {...STROKE_PROPS} />
        </>
      )}
      {c === 'KEYBOARDS' && (
        <>
          <Rect x="1.5" y="4" width="13" height="8" stroke={color} {...STROKE_PROPS} />
          <Line x1="4" y1="7" x2="12" y2="7" stroke={color} {...STROKE_PROPS} />
          <Line x1="4" y1="10" x2="9" y2="10" stroke={color} {...STROKE_PROPS} />
        </>
      )}
      {c === 'MICE' && (
        <>
          <Path d="M8 1.5C11 1.5 12.5 4 12.5 8C12.5 12 11 14.5 8 14.5C5 14.5 3.5 12 3.5 8C3.5 4 5 1.5 8 1.5Z" stroke={color} {...STROKE_PROPS} />
          <Line x1="8" y1="2" x2="8" y2="7" stroke={color} {...STROKE_PROPS} />
        </>
      )}
      {c === 'DISPLAYS' && (
        <>
          <Rect x="1.5" y="2.5" width="13" height="9" stroke={color} {...STROKE_PROPS} />
          <Line x1="8" y1="11.5" x2="8" y2="14" stroke={color} {...STROKE_PROPS} />
          <Line x1="5" y1="14" x2="11" y2="14" stroke={color} {...STROKE_PROPS} />
        </>
      )}
      {c === 'CHAIRS' && (
        <>
          <Path d="M5 2V9H11V2" stroke={color} {...STROKE_PROPS} />
          <Line x1="3" y1="9" x2="13" y2="9" stroke={color} {...STROKE_PROPS} />
          <Line x1="8" y1="9" x2="8" y2="13" stroke={color} {...STROKE_PROPS} />
          <Line x1="5" y1="14" x2="11" y2="14" stroke={color} {...STROKE_PROPS} />
        </>
      )}
      {c === 'ACCESSORIES' && (
        <>
          <Polygon points="8,1.5 14,5 14,11 8,14.5 2,11 2,5" stroke={color} {...STROKE_PROPS} />
          <Path d="M8.8 4L5.5 8.5H7.8L7 12L10.5 7.5H8.2Z" fill={color} />
        </>
      )}
    </Svg>
  );
}

/**
 * Tiny ecosystem badge mark for filter chips and cards.
 */
export function PlatformMark({ platform = 'ALL', size = 8, color }) {
  const upper = String(platform).toUpperCase();
  const markColor =
    color ||
    (upper.includes('PS')
      ? colors.bone
      : upper.includes('XBOX')
      ? colors.plasma
      : upper.includes('SWITCH')
      ? colors.ember
      : colors.fog);

  return (
    <Svg width={size} height={size} viewBox="0 0 10 10">
      {upper.includes('PS') ? (
        <Polygon points="5,1 9,8.5 1,8.5" fill={markColor} />
      ) : upper.includes('XBOX') ? (
        <Circle cx="5" cy="5" r="4" fill={markColor} />
      ) : upper.includes('SWITCH') ? (
        <Rect x="1.5" y="1.5" width="7" height="7" fill={markColor} />
      ) : (
        <Polygon points="5,1 9,5 5,9 1,5" fill={markColor} />
      )}
    </Svg>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
