import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';
import { Dish } from '../types';
import { ScalePressable } from './AnimatedUI';
import { HeartIcon, StarIcon, VegBadge } from './Icons';

interface DishCardProps {
  dish: Dish;
  variant?: 'tile' | 'row';
  tall?: boolean;
  showRestaurant?: boolean;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  variant = 'tile',
  tall = false,
  showRestaurant = true,
}) => {
  const {
    openDishModal,
    addToCart,
    getDishCartQuantity,
    decrementDishInCart,
    isDishFavourite,
    toggleFavouriteDish,
  } = useApp();

  const qty = getDishCartQuantity(dish.id);
  const isFav = isDishFavourite(dish.id);

  if (variant === 'row') {
    return (
      <ScalePressable
        onPress={() => openDishModal(dish)}
        style={styles.rowCard}>
        <View style={styles.rowInfo}>
          <View style={styles.rowHeader}>
            <VegBadge isVeg={dish.isVeg} size={13} />
            {dish.isPopular && (
              <View style={styles.bestsellerPill}>
                <Text style={styles.bestsellerText}>Bestseller</Text>
              </View>
            )}
            <View style={styles.inlineRating}>
              <StarIcon size={11} color={COLORS.secondary} />
              <Text style={styles.inlineRatingText}>{dish.rating.toFixed(1)}</Text>
            </View>
          </View>

          <Text style={styles.rowName}>{dish.name}</Text>
          {showRestaurant && (
            <Text style={styles.restaurantLabel}>{dish.restaurantName}</Text>
          )}
          <Text style={styles.rowDesc} numberOfLines={2}>
            {dish.description}
          </Text>

          <View style={styles.rowFooter}>
            <Text style={styles.price}>₹{dish.price}</Text>
            {dish.customizations.length > 0 && (
              <Text style={styles.customizableText}>Customizable</Text>
            )}
          </View>
        </View>

        <View style={styles.rowRight}>
          <View style={styles.rowImageBox}>
            <Image
              source={{ uri: dish.image }}
              style={styles.rowImage}
              resizeMode="cover"
            />
            <Pressable
              onPress={e => {
                e.stopPropagation?.();
                toggleFavouriteDish(dish.id);
              }}
              hitSlop={8}
              style={styles.rowFavBtn}>
              <HeartIcon size={14} color={COLORS.primary} filled={isFav} />
            </Pressable>
          </View>

          {qty > 0 ? (
            <View style={styles.stepper}>
              <Pressable
                onPress={e => {
                  e.stopPropagation?.();
                  decrementDishInCart(dish.id);
                }}
                hitSlop={6}
                style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepperCount}>{qty}</Text>
              <Pressable
                onPress={e => {
                  e.stopPropagation?.();
                  addToCart(dish, 1);
                }}
                hitSlop={6}
                style={styles.stepperBtn}>
                <Text style={styles.stepperBtnText}>+</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={e => {
                e.stopPropagation?.();
                if (dish.customizations.length > 0) {
                  openDishModal(dish);
                } else {
                  addToCart(dish, 1);
                }
              }}
              style={styles.addBtn}>
              <Text style={styles.addBtnText}>Add +</Text>
            </Pressable>
          )}
        </View>
      </ScalePressable>
    );
  }

  return (
    <ScalePressable onPress={() => openDishModal(dish)} style={styles.tileCard}>
      <View style={[styles.tileImgWrap, { height: tall ? 186 : 142 }]}>
        <Image
          source={{ uri: dish.image }}
          style={styles.tileImg}
          resizeMode="cover"
        />
        <View style={styles.tileTopRow}>
          <VegBadge isVeg={dish.isVeg} size={14} />
          <Pressable
            onPress={e => {
              e.stopPropagation?.();
              toggleFavouriteDish(dish.id);
            }}
            hitSlop={8}
            style={styles.tileFavBtn}>
            <HeartIcon size={15} color={COLORS.primary} filled={isFav} />
          </Pressable>
        </View>
        <View style={styles.tileRatingBadge}>
          <StarIcon size={11} color={COLORS.secondary} />
          <Text style={styles.tileRatingText}>{dish.rating.toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.tileBody}>
        {showRestaurant && (
          <Text style={styles.tileRestaurant} numberOfLines={1}>
            {dish.restaurantName}
          </Text>
        )}
        <Text style={styles.tileName} numberOfLines={2}>
          {dish.name}
        </Text>
        <Text style={styles.tileDesc} numberOfLines={2}>
          {dish.description}
        </Text>

        <View style={styles.tileFooter}>
          <Text style={styles.tilePrice}>₹{dish.price}</Text>
          {qty > 0 ? (
            <View style={styles.stepperCompact}>
              <Pressable
                onPress={e => {
                  e.stopPropagation?.();
                  decrementDishInCart(dish.id);
                }}
                style={styles.stepperCompactBtn}>
                <Text style={styles.stepperBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepperCompactCount}>{qty}</Text>
              <Pressable
                onPress={e => {
                  e.stopPropagation?.();
                  addToCart(dish, 1);
                }}
                style={styles.stepperCompactBtn}>
                <Text style={styles.stepperBtnText}>+</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={e => {
                e.stopPropagation?.();
                addToCart(dish, 1);
              }}
              style={styles.tileAddBtn}>
              <Text style={styles.tileAddText}>+</Text>
            </Pressable>
          )}
        </View>
      </View>
    </ScalePressable>
  );
};

const styles = StyleSheet.create({
  tileCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  tileImgWrap: {
    width: '100%',
    backgroundColor: COLORS.surfaceWarm,
    position: 'relative',
  },
  tileImg: {
    width: '100%',
    height: '100%',
  },
  tileTopRow: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tileFavBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileRatingBadge: {
    position: 'absolute',
    bottom: 8,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255,255,255,0.94)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  tileRatingText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.text,
  },
  tileBody: {
    padding: SPACING.md,
  },
  tileRestaurant: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    color: COLORS.mutedText,
    letterSpacing: 0.2,
  },
  tileName: {
    fontFamily: FONTS.display,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
    lineHeight: 20,
  },
  tileDesc: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 4,
    lineHeight: 16,
  },
  tileFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  tilePrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  tileAddBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileAddText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 20,
  },
  stepperCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 6,
    height: 30,
    gap: 8,
  },
  stepperCompactBtn: {
    paddingHorizontal: 3,
  },
  stepperCompactCount: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },

  // Row variant
  rowCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
    ...SHADOWS.subtle,
  },
  rowInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bestsellerPill: {
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  bestsellerText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.text,
  },
  inlineRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  inlineRatingText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.mutedText,
  },
  rowName: {
    fontFamily: FONTS.display,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 5,
  },
  restaurantLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    color: COLORS.primary,
    marginTop: 1,
  },
  rowDesc: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.mutedText,
    lineHeight: 17,
    marginTop: 4,
  },
  rowFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  price: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  customizableText: {
    fontFamily: FONTS.body,
    fontSize: 11,
    color: COLORS.mutedText,
  },
  rowRight: {
    width: 108,
    alignItems: 'center',
  },
  rowImageBox: {
    width: 108,
    height: 98,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceWarm,
    position: 'relative',
  },
  rowImage: {
    width: '100%',
    height: '100%',
  },
  rowFavBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    marginTop: -14,
    backgroundColor: COLORS.white,
    borderWidth: 1.2,
    borderColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    ...SHADOWS.subtle,
  },
  addBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.primary,
  },
  stepper: {
    marginTop: -14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 10,
    ...SHADOWS.subtle,
  },
  stepperBtn: {
    paddingHorizontal: 2,
  },
  stepperBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 17,
  },
  stepperCount: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
