import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '../theme/theme';

/**
 * Minimal sophisticated Cravely wordmark logo with a stylized cloche + botanical dot mark.
 */
export const CravelyLogo: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <View style={styles.logoRow}>
    <View style={styles.logoMark}>
      <View style={styles.clocheKnob} />
      <View style={styles.clocheDome} />
      <View style={styles.clocheBase} />
    </View>
    <View>
      <Text style={[styles.logoWordmark, compact && styles.logoWordmarkCompact]}>
        Cravely
      </Text>
      {!compact && <Text style={styles.logoTagline}>Discover. Crave. Enjoy.</Text>}
    </View>
  </View>
);

export const VegBadge: React.FC<{ isVeg: boolean; size?: number }> = ({
  isVeg,
  size = 14,
}) => {
  const color = isVeg ? COLORS.veg : COLORS.nonVeg;
  return (
    <View
      style={[
        styles.vegBox,
        {
          width: size,
          height: size,
          borderColor: color,
        },
      ]}>
      <View
        style={[
          styles.vegDot,
          {
            width: Math.max(6, size - 6),
            height: Math.max(6, size - 6),
            borderRadius: size,
            backgroundColor: color,
          },
        ]}
      />
    </View>
  );
};

interface IconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const HeartIcon: React.FC<IconProps> = ({
  size = 18,
  color = COLORS.primary,
  filled = false,
}) => (
  <Text
    style={{
      fontSize: size,
      color: filled ? color : COLORS.text,
      lineHeight: size + 2,
      includeFontPadding: false,
    }}>
    {filled ? '♥' : '♡'}
  </Text>
);

export const StarIcon: React.FC<IconProps> = ({
  size = 13,
  color = COLORS.secondary,
}) => (
  <Text
    style={{
      fontSize: size,
      color,
      lineHeight: size + 2,
      includeFontPadding: false,
    }}>
    ★
  </Text>
);

export const SearchIcon: React.FC<IconProps> = ({
  size = 16,
  color = COLORS.mutedText,
}) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.68,
        height: size * 0.68,
        borderRadius: size,
        borderWidth: 1.7,
        borderColor: color,
        position: 'absolute',
        top: 1,
        left: 1,
      }}
    />
    <View
      style={{
        width: size * 0.34,
        height: 1.8,
        backgroundColor: color,
        borderRadius: 2,
        position: 'absolute',
        bottom: 2,
        right: 0,
        transform: [{ rotate: '45deg' }],
      }}
    />
  </View>
);

export const LocationPinIcon: React.FC<IconProps> = ({
  size = 16,
  color = COLORS.primary,
}) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.62,
        height: size * 0.62,
        borderRadius: size,
        borderWidth: 1.8,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <View
        style={{
          width: size * 0.22,
          height: size * 0.22,
          borderRadius: size,
          backgroundColor: color,
        }}
      />
    </View>
    <View
      style={{
        width: 2,
        height: size * 0.26,
        backgroundColor: color,
        marginTop: -1,
        borderRadius: 1,
      }}
    />
  </View>
);

export const BagIcon: React.FC<IconProps> = ({
  size = 18,
  color = COLORS.text,
}) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
    <View
      style={{
        width: size * 0.44,
        height: size * 0.3,
        borderTopLeftRadius: size,
        borderTopRightRadius: size,
        borderWidth: 1.6,
        borderBottomWidth: 0,
        borderColor: color,
        marginBottom: -1,
      }}
    />
    <View
      style={{
        width: size * 0.78,
        height: size * 0.64,
        borderRadius: 3,
        borderWidth: 1.6,
        borderColor: color,
      }}
    />
  </View>
);

export const HomeNavIcon: React.FC<IconProps> = ({
  size = 19,
  color = COLORS.text,
  filled = false,
}) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.62,
        height: size * 0.62,
        borderTopWidth: 1.8,
        borderLeftWidth: 1.8,
        borderColor: color,
        transform: [{ rotate: '45deg' }],
        marginBottom: -size * 0.32,
      }}
    />
    <View
      style={{
        width: size * 0.68,
        height: size * 0.48,
        borderWidth: 1.7,
        borderTopWidth: 0,
        borderColor: color,
        borderBottomLeftRadius: 3,
        borderBottomRightRadius: 3,
        backgroundColor: filled ? `${color}22` : 'transparent',
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}>
      <View
        style={{
          width: size * 0.22,
          height: size * 0.24,
          backgroundColor: color,
          borderTopLeftRadius: 2,
          borderTopRightRadius: 2,
        }}
      />
    </View>
  </View>
);

export const CompassNavIcon: React.FC<IconProps> = ({
  size = 19,
  color = COLORS.text,
  filled = false,
}) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: size,
      borderWidth: 1.7,
      borderColor: color,
      backgroundColor: filled ? `${color}20` : 'transparent',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
    <View
      style={{
        width: size * 0.36,
        height: size * 0.36,
        backgroundColor: color,
        transform: [{ rotate: '45deg' }],
        borderRadius: 1,
      }}
    />
  </View>
);

export const OrdersNavIcon: React.FC<IconProps> = ({
  size = 19,
  color = COLORS.text,
  filled = false,
}) => (
  <View
    style={{
      width: size * 0.78,
      height: size * 0.9,
      borderRadius: 3.5,
      borderWidth: 1.7,
      borderColor: color,
      backgroundColor: filled ? `${color}1C` : 'transparent',
      paddingHorizontal: 3,
      paddingVertical: 3.5,
      justifyContent: 'space-between',
    }}>
    <View style={{ height: 1.6, backgroundColor: color, borderRadius: 1 }} />
    <View style={{ height: 1.6, width: '75%', backgroundColor: color, borderRadius: 1 }} />
    <View style={{ height: 1.6, width: '55%', backgroundColor: color, borderRadius: 1 }} />
  </View>
);

export const ProfileNavIcon: React.FC<IconProps> = ({
  size = 19,
  color = COLORS.text,
  filled = false,
}) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <View
      style={{
        width: size * 0.42,
        height: size * 0.42,
        borderRadius: size,
        borderWidth: 1.7,
        borderColor: color,
        backgroundColor: filled ? `${color}26` : 'transparent',
        marginBottom: 2,
      }}
    />
    <View
      style={{
        width: size * 0.78,
        height: size * 0.36,
        borderTopLeftRadius: size,
        borderTopRightRadius: size,
        borderWidth: 1.7,
        borderBottomWidth: 0,
        borderColor: color,
        backgroundColor: filled ? `${color}26` : 'transparent',
      }}
    />
  </View>
);

export const BackArrowIcon: React.FC<IconProps> = ({
  size = 18,
  color = COLORS.text,
}) => (
  <Text style={{ fontSize: size, color, fontWeight: '600', lineHeight: size + 2 }}>
    ←
  </Text>
);

const styles = StyleSheet.create({
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: COLORS.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clocheKnob: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.secondary,
    marginBottom: 1.5,
  },
  clocheDome: {
    width: 17,
    height: 9,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderWidth: 1.8,
    borderBottomWidth: 0,
    borderColor: COLORS.background,
  },
  clocheBase: {
    width: 21,
    height: 2,
    borderRadius: 1,
    backgroundColor: COLORS.primary,
    marginTop: 1,
  },
  logoWordmark: {
    fontFamily: FONTS.display,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: -0.4,
    lineHeight: 24,
  },
  logoWordmarkCompact: {
    fontSize: 19,
    lineHeight: 21,
  },
  logoTagline: {
    fontFamily: FONTS.body,
    fontSize: 10,
    color: COLORS.mutedText,
    letterSpacing: 0.6,
    marginTop: 1,
  },
  vegBox: {
    borderWidth: 1.4,
    borderRadius: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  vegDot: {},
});
