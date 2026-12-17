import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScalePressable } from '../components/AnimatedUI';
import { DishCard } from '../components/DishCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { useApp } from '../context/AppContext';
import { DISHES, RESTAURANTS } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

export const FavouritesScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const { favouriteRestaurantIds, favouriteDishIds, goToTab } = useApp();
  const [segment, setSegment] = useState<'restaurants' | 'dishes'>('restaurants');

  const favRestaurants = RESTAURANTS.filter(r =>
    favouriteRestaurantIds.includes(r.id),
  );
  const favDishes = DISHES.filter(d => favouriteDishIds.includes(d.id));

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: isWide ? SPACING.xl : Math.max(insets.top + 10, 18) },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        <Text style={styles.kicker}>SAVED COLLECTIONS</Text>
        <Text style={styles.title}>Your Favourites</Text>

        <View style={styles.segmentRow}>
          <Pressable
            onPress={() => setSegment('restaurants')}
            style={[
              styles.segBtn,
              segment === 'restaurants' && styles.segBtnActive,
            ]}>
            <Text
              style={[
                styles.segText,
                segment === 'restaurants' && styles.segTextActive,
              ]}>
              Restaurants ({favRestaurants.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setSegment('dishes')}
            style={[
              styles.segBtn,
              segment === 'dishes' && styles.segBtnActive,
            ]}>
            <Text
              style={[
                styles.segText,
                segment === 'dishes' && styles.segTextActive,
              ]}>
              Dishes ({favDishes.length})
            </Text>
          </Pressable>
        </View>

        {segment === 'restaurants' ? (
          favRestaurants.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No saved restaurants yet</Text>
              <Text style={styles.emptySub}>
                Tap the heart icon on any kitchen to curate your personal dining list.
              </Text>
              <ScalePressable
                onPress={() => goToTab('Explore')}
                style={styles.emptyBtn}>
                <Text style={styles.emptyBtnText}>Discover Restaurants</Text>
              </ScalePressable>
            </View>
          ) : (
            <View style={isWide ? styles.gridWide : styles.gridStack}>
              {favRestaurants.map(rest => (
                <View
                  key={rest.id}
                  style={isWide ? styles.gridWideItem : undefined}>
                  <RestaurantCard restaurant={rest} />
                </View>
              ))}
            </View>
          )
        ) : favDishes.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No saved dishes yet</Text>
            <Text style={styles.emptySub}>
              Bookmark dishes you love for effortless cravings later.
            </Text>
            <ScalePressable
              onPress={() => goToTab('Explore')}
              style={styles.emptyBtn}>
              <Text style={styles.emptyBtnText}>Browse Dishes</Text>
            </ScalePressable>
          </View>
        ) : (
          <View style={styles.dishList}>
            {favDishes.map(dish => (
              <DishCard key={dish.id} dish={dish} variant="row" />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingBottom: 140,
  },
  inner: {
    maxWidth: 1080,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  kicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1.4,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
    marginBottom: SPACING.lg,
  },
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: RADIUS.pill,
    padding: 4,
    marginBottom: SPACING.xl,
  },
  segBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
  },
  segBtnActive: {
    backgroundColor: COLORS.card,
    ...SHADOWS.subtle,
  },
  segText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.mutedText,
  },
  segTextActive: {
    color: COLORS.text,
    fontWeight: '700',
  },
  gridStack: {
    gap: 16,
  },
  gridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  gridWideItem: {
    width: '48.5%',
  },
  dishList: {
    gap: 12,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: 36,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyTitle: {
    fontFamily: FONTS.display,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySub: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.mutedText,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 290,
    lineHeight: 20,
  },
  emptyBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: RADIUS.pill,
  },
  emptyBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
});
