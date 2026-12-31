/**
 * @file src/art/GearCover.js
 * @description Gear poster renderer for LOADOUT.
 * Renders remote product photography (product.image) with a pulse shimmer while
 * loading, and falls back seamlessly to the deterministic procedural SVG poster
 * generator if product.image is absent or fails to load.
 */

import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';
import { deriveProductMeta } from '../utils/productMeta';
import { getLocalProductImage } from '../data/productImages';
import { colors } from '../theme/colors';
import { fontFamilies } from '../theme/typography';
import { radii } from '../theme/spacing';

function CategoryMotif({ category, primary, accent, seed }) {
  const shift = (seed % 16) - 8;

  switch (category) {
    case 'CONTROLLERS':
      return (
        <>
          <Polygon
            points="26,74 62,60 118,60 154,74 166,140 132,140 122,112 58,112 48,140 14,140"
            fill={accent}
            fillOpacity="0.85"
          />
          <Line x1="40" y1="88" x2="62" y2="88" stroke={primary} strokeWidth="4" />
          <Line x1="51" y1="77" x2="51" y2="99" stroke={primary} strokeWidth="4" />
          <Circle cx="132" cy="84" r="6" fill={primary} />
          <Circle cx="146" cy="98" r="6" fill={primary} fillOpacity="0.7" />
        </>
      );
    case 'AUDIO':
      return (
        <>
          <Path
            d="M 38 118 L 38 92 A 52 52 0 0 1 142 92 L 142 118"
            stroke={primary}
            strokeWidth="5"
            fill="none"
          />
          <Rect x="20" y="110" width="32" height="56" rx="4" fill={accent} />
          <Rect x="128" y="110" width="32" height="56" rx="4" fill={accent} />
          <Circle cx={100 + shift} cy="138" r="10" fill={primary} fillOpacity="0.85" />
        </>
      );
    case 'KEYBOARDS':
      return (
        <>
          <Rect x="8" y="78" width="164" height="82" fill={primary} fillOpacity="0.16" stroke={primary} strokeWidth="2.5" />
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 7 }).map((_, col) => (
              <Rect
                key={`${row}-${col}`}
                x={18 + col * 21}
                y={88 + row * 17}
                width="15"
                height="11"
                fill={row === 1 && col === 3 ? accent : primary}
                fillOpacity={row === 1 && col === 3 ? 1 : 0.55}
              />
            ))
          )}
        </>
      );
    case 'MICE':
      return (
        <>
          <Path
            d="M 90 34 C 130 34 152 68 150 112 C 148 152 128 174 90 174 C 52 174 32 152 30 112 C 28 68 50 34 90 34 Z"
            fill={accent}
            fillOpacity="0.85"
            stroke={primary}
            strokeWidth="2.5"
          />
          <Line x1="90" y1="36" x2="90" y2="86" stroke={primary} strokeWidth="3" />
          <Rect x="84" y="52" width="12" height="24" fill={primary} />
        </>
      );
    case 'DISPLAYS':
      return (
        <>
          <Rect x="12" y="44" width="156" height="96" fill={primary} fillOpacity="0.14" stroke={primary} strokeWidth="3" />
          <Rect x="24" y="56" width="132" height="72" fill={accent} fillOpacity="0.32" />
          <Line x1="90" y1="140" x2="90" y2="164" stroke={primary} strokeWidth="4" />
          <Line x1="58" y1="166" x2="122" y2="166" stroke={accent} strokeWidth="5" />
          <Polygon points="76,80 98,92 76,104" fill={primary} />
        </>
      );
    case 'CHAIRS':
      return (
        <>
          <Rect x="48" y="34" width="84" height="92" rx="10" fill={accent} fillOpacity="0.8" />
          <Rect x="28" y="78" width="20" height="46" rx="4" fill={primary} fillOpacity="0.8" />
          <Rect x="132" y="78" width="20" height="46" rx="4" fill={primary} fillOpacity="0.8" />
          <Rect x="46" y="130" width="88" height="18" fill={primary} fillOpacity="0.85" />
          <Line x1="90" y1="148" x2="90" y2="176" stroke={accent} strokeWidth="6" />
          <Line x1="58" y1="178" x2="122" y2="178" stroke={primary} strokeWidth="4" />
        </>
      );
    case 'ACCESSORIES':
    default:
      return (
        <>
          <Polygon points="90,28 140,58 140,120 90,150 40,120 40,58" fill={primary} fillOpacity="0.16" stroke={accent} strokeWidth="3" />
          <Path d="M98 42 L62 98 H86 L78 140 L120 82 H94 Z" fill={accent} />
        </>
      );
  }
}

export function GearCover({ product, style, compact = false }) {
  const localImage = getLocalProductImage(product);
  const imageSource = localImage || (product?.image ? { uri: product.image } : null);
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoading, setImageLoading] = useState(Boolean(imageSource));
  const reducedMotion = useReducedMotion();
  const shimmerOpacity = useSharedValue(0.35);

  const meta = deriveProductMeta(product);
  const { bg, primary, accent } = meta.palette;
  const hasImage = Boolean(imageSource) && !imageFailed;

  useEffect(() => {
    setImageFailed(false);
    setImageLoading(Boolean(localImage || product?.image));
  }, [product?.image, localImage]);

  useEffect(() => {
    if (!imageLoading || reducedMotion) return;
    shimmerOpacity.value = withRepeat(
      withSequence(
        withTiming(0.75, { duration: 550, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.35, { duration: 550, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [imageLoading, reducedMotion, shimmerOpacity]);

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmerOpacity.value,
  }));

  if (hasImage) {
    return (
      <View style={[styles.container, { backgroundColor: colors.coal }, style]}>
        {imageLoading && (
          <Animated.View
            style={[StyleSheet.absoluteFill, styles.shimmerFill, shimmerStyle]}
            pointerEvents="none"
          />
        )}
        <Image
          source={imageSource}
          style={styles.image}
          resizeMode="cover"
          onLoadEnd={() => setImageLoading(false)}
          onError={() => {
            setImageLoading(false);
            setImageFailed(true);
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }, style]}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 180 220"
        preserveAspectRatio="xMidYMid slice"
        style={StyleSheet.absoluteFill}
      >
        <Rect x="0" y="0" width="180" height="220" fill={bg} />
        <Rect x="12" y="12" width="156" height="196" stroke={primary} strokeOpacity="0.16" strokeWidth="1" fill="none" />
        <Rect x="0" y="0" width="180" height="6" fill={accent} />
        <CategoryMotif category={meta.category} primary={primary} accent={accent} seed={meta.hash} />
      </Svg>

      {!compact && (
        <View style={[styles.platformBadge, { borderColor: primary }]}>
          <Text style={[styles.platformText, { color: primary }]}>{meta.platform}</Text>
        </View>
      )}

      {!compact && (
        <View style={styles.titleWrap}>
          <Text numberOfLines={2} style={[styles.coverTitle, { color: primary }]}>
            {(product?.name || 'UNTITLED GEAR').toUpperCase()}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: radii.none,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  shimmerFill: {
    backgroundColor: colors.steel,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  platformBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    backgroundColor: 'rgba(8, 11, 20, 0.72)',
  },
  platformText: {
    fontFamily: fontFamilies.monoBold,
    fontSize: 9,
    letterSpacing: 1,
  },
  titleWrap: {
    padding: 10,
    backgroundColor: 'rgba(8, 11, 20, 0.65)',
  },
  coverTitle: {
    fontFamily: fontFamilies.displayBold,
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: 0.6,
  },
});
