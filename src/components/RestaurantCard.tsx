import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';
import { Restaurant } from '../types';
import { ScalePressable } from './AnimatedUI';
import { HeartIcon, StarIcon } from './Icons';

interface RestaurantCardProps {
  restaurant: Restaurant;
  variant?: 'editorial' | 'compact';
  width?: number;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  variant = 'editorial',
  width,
}) => {
  const { openRestaurant, isRestaurantFavourite, toggleFavouriteRestaurant } =
    useApp();
  const isFav = isRestaurantFavourite(restaurant.id);
  const isCompact = variant === 'compact';

  return (
    <ScalePressable
      onPress={() => openRestaurant(restaurant.id)}
      style={[
        styles.card,
        width ? { width } : styles.fullWidth,
      ]}>
      <View style={[styles.imageWrap, isCompact ? styles.imageCompact : styles.imageEditorial]}>
        <Image
          source={{ uri: restaurant.coverImage }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.imageTopRow}>
          <View style={styles.offerPill}>
            <Text style={styles.offerText} numberOfLines={1}>
              {restaurant.offerBadge}
            </Text>
          </View>
          <Pressable
            onPress={e => {
              e.stopPropagation?.();
              toggleFavouriteRestaurant(restaurant.id);
            }}
            hitSlop={10}
            style={[styles.favBtn, isFav && styles.favBtnActive]}>
            <HeartIcon size={17} color={COLORS.primary} filled={isFav} />
          </Pressable>
        </View>

        <View style={styles.timeBadge}>
          <Text style={styles.timeText}>{restaurant.deliveryTime}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {restaurant.name}
          </Text>
          <View style={styles.ratingPill}>
            <StarIcon size={12} color={COLORS.secondary} />
            <Text style={styles.ratingText}>{restaurant.rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.cuisine} numberOfLines={1}>
          {restaurant.cuisine.slice(0, 3).join(' · ')}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>₹{restaurant.priceForTwo} for two</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>
            {restaurant.deliveryFee === 0
              ? 'Free delivery'
              : `₹${restaurant.deliveryFee} delivery`}
          </Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{restaurant.distance}</Text>
        </View>
      </View>
    </ScalePressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  fullWidth: {
    width: '100%',
  },
  imageWrap: {
    width: '100%',
    backgroundColor: COLORS.surfaceWarm,
    position: 'relative',
  },
  imageEditorial: {
    height: 188,
  },
  imageCompact: {
    height: 152,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageTopRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  offerPill: {
    backgroundColor: 'rgba(31, 29, 26, 0.84)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    maxWidth: '75%',
  },
  offerText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.background,
    letterSpacing: 0.2,
  },
  favBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.subtle,
  },
  favBtnActive: {
    backgroundColor: COLORS.primarySoft,
  },
  timeBadge: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    backgroundColor: 'rgba(250, 248, 244, 0.96)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  timeText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.text,
  },
  body: {
    padding: SPACING.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    flex: 1,
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: -0.2,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  ratingText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  cuisine: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.mutedText,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
  },
  metaText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.text,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.mutedText,
  },
});
