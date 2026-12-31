/**
 * @file src/art/Icons.js
 * @description Custom SVG icon set for LOADOUT.
 * Built with a strict 2px stroke, square linecaps, and miter joins to match
 * the hard-edged arcade-armory aesthetic. No external icon packs are used.
 */

import React from 'react';
import Svg, { Path, Rect, Circle, Line, Polygon } from 'react-native-svg';
import { colors } from '../theme/colors';

const ICON_PROPS = {
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
};

export function CartIcon({ size = 22, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M3 4H6L8.5 16H19L21 8H7"
        stroke={color}
        {...ICON_PROPS}
      />
      <Circle cx="9.5" cy="19.5" r="1.5" fill={color} />
      <Circle cx="18" cy="19.5" r="1.5" fill={color} />
    </Svg>
  );
}

export function SearchIcon({ size = 20, color = colors.fog }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="10.5" cy="10.5" r="6.5" stroke={color} {...ICON_PROPS} />
      <Line x1="15.5" y1="15.5" x2="21" y2="21" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function BackIcon({ size = 22, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M15 5L8 12L15 19" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function PlusIcon({ size = 18, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Line x1="12" y1="5" x2="12" y2="19" stroke={color} {...ICON_PROPS} />
      <Line x1="5" y1="12" x2="19" y2="12" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function MinusIcon({ size = 18, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Line x1="5" y1="12" x2="19" y2="12" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function TrashIcon({ size = 20, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Line x1="4" y1="6" x2="20" y2="6" stroke={color} {...ICON_PROPS} />
      <Path d="M9 6V3H15V6" stroke={color} {...ICON_PROPS} />
      <Path d="M6 6L7 21H17L18 6" stroke={color} {...ICON_PROPS} />
      <Line x1="10" y1="10" x2="10" y2="17" stroke={color} {...ICON_PROPS} />
      <Line x1="14" y1="10" x2="14" y2="17" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function UserIcon({ size = 20, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="8" r="4" stroke={color} {...ICON_PROPS} />
      <Path d="M4 21C4 17.134 7.582 14 12 14C16.418 14 20 17.134 20 21" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function ControllerIcon({ size = 22, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Polygon
        points="4,8 20,8 22,18 17,18 15,14 9,14 7,18 2,18"
        stroke={color}
        {...ICON_PROPS}
      />
      <Line x1="7" y1="11" x2="10" y2="11" stroke={color} {...ICON_PROPS} />
      <Line x1="8.5" y1="9.5" x2="8.5" y2="12.5" stroke={color} {...ICON_PROPS} />
      <Circle cx="16.5" cy="11" r="1" fill={color} />
    </Svg>
  );
}

export function HeartIcon({ size = 18, color = colors.bone, filled = false }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 20L4.5 12.8C2.5 10.8 2.5 7.4 4.6 5.5C6.5 3.8 9.5 4.2 11.2 6.1L12 7L12.8 6.1C14.5 4.2 17.5 3.8 19.4 5.5C21.5 7.4 21.5 10.8 19.5 12.8L12 20Z"
        stroke={color}
        fill={filled ? color : 'none'}
        strokeWidth={2}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </Svg>
  );
}

export function CheckIcon({ size = 20, color = colors.ink }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 12.5L9.5 18L20 6.5" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function CloseIcon({ size = 20, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Line x1="5" y1="5" x2="19" y2="19" stroke={color} {...ICON_PROPS} />
      <Line x1="19" y1="5" x2="5" y2="19" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function FilterIcon({ size = 20, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Line x1="3" y1="6" x2="21" y2="6" stroke={color} {...ICON_PROPS} />
      <Line x1="6" y1="12" x2="18" y2="12" stroke={color} {...ICON_PROPS} />
      <Line x1="10" y1="18" x2="14" y2="18" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function GridIcon({ size = 20, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x="4" y="4" width="6.5" height="6.5" rx="2" stroke={color} {...ICON_PROPS} />
      <Rect x="13.5" y="4" width="6.5" height="6.5" rx="2" stroke={color} {...ICON_PROPS} />
      <Rect x="4" y="13.5" width="6.5" height="6.5" rx="2" stroke={color} {...ICON_PROPS} />
      <Rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}

export function ReceiptIcon({ size = 20, color = colors.bone }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M6 3H18V21L15.5 19L12 21L8.5 19L6 21V3Z" stroke={color} {...ICON_PROPS} />
      <Line x1="9" y1="8" x2="15" y2="8" stroke={color} {...ICON_PROPS} />
      <Line x1="9" y1="12" x2="15" y2="12" stroke={color} {...ICON_PROPS} />
    </Svg>
  );
}
