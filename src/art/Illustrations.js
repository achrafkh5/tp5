/**
 * @file src/art/Illustrations.js
 * @description Bespoke line-art SVG illustrations for LOADOUT empty and error states.
 * Uses only the strict LOADOUT palette and 2px square-cap linework.
 */

import React from 'react';
import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';
import { colors } from '../theme/colors';

/**
 * Network / API failure state: a cracked power core split along a diagonal fracture.
 */
export function BrokenCoreIllustration({ size = 140 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 140 140">
      {/* Left half shifted slightly down-left */}
      <Path
        d="M 66 16 A 54 54 0 0 0 66 124 L 62 94 L 70 74 L 58 52 Z"
        fill={colors.coal}
        stroke={colors.bone}
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* Right half shifted slightly up-right */}
      <Path
        d="M 76 14 A 54 54 0 0 1 76 122 L 70 92 L 78 72 L 66 50 Z"
        fill={colors.coal}
        stroke={colors.ember}
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* Inner rings */}
      <Path
        d="M 65 44 A 26 26 0 0 0 65 96"
        stroke={colors.steel}
        strokeWidth="1.5"
        fill="none"
      />
      <Path
        d="M 77 42 A 26 26 0 0 1 77 94"
        stroke={colors.ember}
        strokeOpacity="0.6"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Fracture sparks */}
      <Line x1="56" y1="30" x2="48" y2="20" stroke={colors.ember} strokeWidth="2" />
      <Line x1="86" y1="110" x2="94" y2="120" stroke={colors.ember} strokeWidth="2" />
    </Svg>
  );
}

/**
 * Empty Cart state: an open empty loot crate with a missing gear core.
 */
export function EmptyCrateIllustration({ size = 140 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 140 140">
      {/* Left open lid */}
      <Rect
        x="16"
        y="24"
        width="48"
        height="92"
        fill={colors.coal}
        stroke={colors.steel}
        strokeWidth="2"
      />
      <Line x1="24" y1="36" x2="56" y2="36" stroke={colors.steel} strokeWidth="1.5" />
      <Line x1="24" y1="44" x2="48" y2="44" stroke={colors.steel} strokeWidth="1.5" />

      {/* Center hinge */}
      <Rect x="64" y="24" width="8" height="92" fill={colors.ink} stroke={colors.bone} strokeWidth="2" />

      {/* Right crate tray */}
      <Rect
        x="72"
        y="24"
        width="52"
        height="92"
        fill={colors.coal}
        stroke={colors.bone}
        strokeWidth="2"
      />
      {/* Empty circular core socket */}
      <Circle cx="98" cy="70" r="20" stroke={colors.steel} strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
      {/* Empty power hub */}
      <Circle cx="98" cy="70" r="6" fill={colors.ink} stroke={colors.plasma} strokeWidth="2" />
    </Svg>
  );
}

/**
 * Empty search / filter state: a lone geometric gamepad resting on a baseline.
 */
export function LoneControllerIllustration({ size = 140 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 140 140">
      {/* Ground hairline */}
      <Line x1="16" y1="104" x2="124" y2="104" stroke={colors.steel} strokeWidth="2" />
      {/* Gamepad silhouette */}
      <Polygon
        points="32,52 108,52 118,96 94,96 84,78 56,78 46,96 22,96"
        fill={colors.coal}
        stroke={colors.bone}
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* D-pad */}
      <Line x1="42" y1="65" x2="54" y2="65" stroke={colors.plasma} strokeWidth="2.5" />
      <Line x1="48" y1="59" x2="48" y2="71" stroke={colors.plasma} strokeWidth="2.5" />
      {/* Face buttons */}
      <Circle cx="90" cy="61" r="2.5" fill={colors.bone} />
      <Circle cx="97" cy="67" r="2.5" fill={colors.fog} />
      <Circle cx="83" cy="67" r="2.5" fill={colors.fog} />
      <Circle cx="90" cy="73" r="2.5" fill={colors.ember} />
      {/* Unplugged cord */}
      <Path
        d="M 70 52 L 70 36 L 84 36 L 84 26"
        stroke={colors.fog}
        strokeWidth="2"
        fill="none"
      />
    </Svg>
  );
}
