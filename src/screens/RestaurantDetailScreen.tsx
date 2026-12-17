import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DishCard } from '../components/DishCard';
import {
  BackArrowIcon,
  HeartIcon,
  SearchIcon,
  StarIcon,
} from '../components/Icons';
import { useApp } from '../context/AppContext';
import { DISHES, RESTAURANTS } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

interface Props {
  restaurantId: string;
}

export const RestaurantDetailScreen: React.FC<Props> = ({ restaurantId }) => {
  const insets = useSafeAreaInsets();
  const { goBack, isRestaurantFavourite, toggleFavouriteRestaurant } = useApp();

  const restaurant =
    RESTAURANTS.find(r => r.id === restaurantId) ?? RESTAURANTS[0];

  const [menuQuery, setMenuQuery] = useState('');
  const [selectedMenuCat, setSelectedMenuCat] = useState<string>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeTab, setActiveTab] = useState<'menu' | 'reviews'>('menu');

  const restaurantDishes = useMemo(() => {
    const owned = DISHES.filter(d => d.restaurantId === restaurant.id);
    if (owned.length >= 3) {
      return owned;
    }
    // Supplement with matching cuisine dishes so every restaurant has a lush menu
    const extra = DISHES.filter(
      d =>
        d.restaurantId !== restaurant.id &&
        restaurant.categories.includes(d.category),
    ).slice(0, 4);
    return [...owned, ...extra];
  }, [restaurant]);

  const menuCategories = useMemo(() => {
    const cats = Array.from(new Set(restaurantDishes.map(d => d.category)));
    return ['All', ...cats];
  }, [restaurantDishes]);

  const filteredDishes = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    return restaurantDishes.filter(dish => {
      if (vegOnly && !dish.isVeg) {
        return false;
      }
      if (selectedMenuCat !== 'All' && dish.category !== selectedMenuCat) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    });
  }, [restaurantDishes, menuQuery, selectedMenuCat, vegOnly]);

  const popularDishes = useMemo(
    () => restaurantDishes.filter(d => d.isPopular),
    [restaurantDishes],
  );
  const recommendedDishes = useMemo(
    () => restaurantDishes.filter(d => d.isRecommended),
    [restaurantDishes],
  );

  const isFav = isRestaurantFavourite(restaurant.id);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      {/* Hero Cover */}
      <View style={styles.coverWrap}>
        <Image
          source={{ uri: restaurant.coverImage }}
          style={styles.coverImg}
          resizeMode="cover"
        />
        <View style={styles.coverScrim} />
        <View
          style={[
            styles.coverNav,
            { top: Math.max(insets.top + 8, 16) },
          ]}>
          <Pressable onPress={goBack} style={styles.circleBtn}>
            <BackArrowIcon size={18} color={COLORS.text} />
          </Pressable>
          <Pressable
            onPress={() => toggleFavouriteRestaurant(restaurant.id)}
            style={styles.circleBtn}>
            <HeartIcon size={18} color={COLORS.primary} filled={isFav} />
          </Pressable>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.inner}>
        {/* Info Card overlapping hero */}
        <View style={styles.infoCard}>
          <View style={styles.offerPill}>
            <Text style={styles.offerPillText}>{restaurant.offerBadge}</Text>
          </View>

          <View style={styles.titleRow}>
            <Text style={styles.name}>{restaurant.name}</Text>
            <View style={styles.ratingBadge}>
              <StarIcon size={13} color={COLORS.secondary} />
              <Text style={styles.ratingText}>
                {restaurant.rating.toFixed(1)}
              </Text>
              <Text style={styles.reviewCount}>
                ({restaurant.reviewCount})
              </Text>
            </View>
          </View>

          <Text style={styles.cuisine}>{restaurant.cuisine.join(' · ')}</Text>
          <Text style={styles.description}>{restaurant.description}</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statKicker}>DELIVERY</Text>
              <Text style={styles.statValue}>{restaurant.deliveryTime}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statKicker}>MIN ORDER</Text>
              <Text style={styles.statValue}>₹{restaurant.minOrder}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statKicker}>DELIVERY FEE</Text>
              <Text style={styles.statValue}>
                {restaurant.deliveryFee === 0
                  ? 'Free'
                  : `₹${restaurant.deliveryFee}`}
              </Text>
            </View>
          </View>
        </View>

        {/* Menu vs Reviews Switcher */}
        <View style={styles.tabRow}>
          <Pressable
            onPress={() => setActiveTab('menu')}
            style={[
              styles.tabBtn,
              activeTab === 'menu' && styles.tabBtnActive,
            ]}>
            <Text
              style={[
                styles.tabText,
                activeTab === 'menu' && styles.tabTextActive,
              ]}>
              Menu ({restaurantDishes.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab('reviews')}
            style={[
              styles.tabBtn,
              activeTab === 'reviews' && styles.tabBtnActive,
            ]}>
            <Text
              style={[
                styles.tabText,
                activeTab === 'reviews' && styles.tabTextActive,
              ]}>
              Reviews ({restaurant.reviews.length})
            </Text>
          </Pressable>
        </View>

        {activeTab === 'menu' ? (
          <>
            {/* Search within Menu + Veg toggle */}
            <View style={styles.menuControls}>
              <View style={styles.menuSearch}>
                <SearchIcon size={15} color={COLORS.mutedText} />
                <TextInput
                  value={menuQuery}
                  onChangeText={setMenuQuery}
                  placeholder={`Search in ${restaurant.name}...`}
                  placeholderTextColor={COLORS.mutedText}
                  style={styles.menuSearchInput}
                />
              </View>
              <Pressable
                onPress={() => setVegOnly(v => !v)}
                style={[
                  styles.vegToggle,
                  vegOnly && styles.vegToggleActive,
                ]}>
                <Text
                  style={[
                    styles.vegToggleText,
                    vegOnly && styles.vegToggleTextActive,
                  ]}>
                  ● Veg
                </Text>
              </Pressable>
            </View>

            {/* Menu Category Pills */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catRail}>
              {menuCategories.map(cat => {
                const active = selectedMenuCat === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setSelectedMenuCat(cat)}
                    style={[styles.catPill, active && styles.catPillActive]}>
                    <Text
                      style={[
                        styles.catPillText,
                        active && styles.catPillTextActive,
                      ]}>
                      {cat}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Popular Dishes (when unfiltered) */}
            {!menuQuery.trim() &&
              selectedMenuCat === 'All' &&
              popularDishes.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionKicker}>MOST LOVED</Text>
                  <Text style={styles.sectionTitle}>Popular Dishes</Text>
                  <View style={styles.dishList}>
                    {popularDishes.map(dish => (
                      <DishCard
                        key={`pop-${dish.id}`}
                        dish={dish}
                        variant="row"
                        showRestaurant={false}
                      />
                    ))}
                  </View>
                </View>
              )}

            {/* Recommended Dishes */}
            {!menuQuery.trim() &&
              selectedMenuCat === 'All' &&
              recommendedDishes.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionKicker}>CHEF'S SELECTION</Text>
                  <Text style={styles.sectionTitle}>Recommended</Text>
                  <View style={styles.dishList}>
                    {recommendedDishes.map(dish => (
                      <DishCard
                        key={`rec-${dish.id}`}
                        dish={dish}
                        variant="row"
                        showRestaurant={false}
                      />
                    ))}
                  </View>
                </View>
              )}

            {/* Full Filtered Menu */}
            <View style={styles.section}>
              <Text style={styles.sectionKicker}>FULL MENU</Text>
              <Text style={styles.sectionTitle}>
                {selectedMenuCat === 'All' ? 'All Dishes' : selectedMenuCat} (
                {filteredDishes.length})
              </Text>
              {filteredDishes.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>
                    No dishes match your search in this kitchen.
                  </Text>
                </View>
              ) : (
                <View style={styles.dishList}>
                  {filteredDishes.map(dish => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      variant="row"
                      showRestaurant={false}
                    />
                  ))}
                </View>
              )}
            </View>
          </>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionKicker}>VERIFIED DINERS</Text>
            <Text style={styles.sectionTitle}>Customer Reviews</Text>
            <View style={styles.reviewList}>
              {restaurant.reviews.map(rev => (
                <View key={rev.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {rev.avatarInitials}
                      </Text>
                    </View>
                    <View style={styles.reviewMeta}>
                      <Text style={styles.reviewAuthor}>{rev.author}</Text>
                      <Text style={styles.reviewDate}>
                        {rev.date} · Ordered {rev.orderedItem}
                      </Text>
                    </View>
                    <View style={styles.reviewRatingPill}>
                      <StarIcon size={11} color={COLORS.secondary} />
                      <Text style={styles.reviewRatingVal}>
                        {rev.rating.toFixed(1)}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.reviewComment}>{rev.comment}</Text>
                </View>
              ))}
            </View>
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
    paddingBottom: 130,
  },
  coverWrap: {
    height: 250,
    width: '100%',
    position: 'relative',
    backgroundColor: COLORS.dark,
  },
  coverImg: {
    width: '100%',
    height: '100%',
  },
  coverScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(31, 29, 26, 0.25)',
  },
  coverNav: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  inner: {
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  infoCard: {
    marginTop: -42,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  offerPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    marginBottom: 10,
  },
  offerPillText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  name: {
    flex: 1,
    fontFamily: FONTS.display,
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  ratingText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  reviewCount: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.mutedText,
  },
  cuisine: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    color: COLORS.mutedText,
    marginTop: 4,
  },
  description: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
    lineHeight: 20,
    marginTop: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
  },
  statItem: {
    flex: 1,
  },
  statKicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.mutedText,
    letterSpacing: 1,
  },
  statValue: {
    fontFamily: FONTS.display,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: RADIUS.pill,
    padding: 4,
    marginTop: SPACING.lg,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: COLORS.card,
    ...SHADOWS.subtle,
  },
  tabText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.mutedText,
  },
  tabTextActive: {
    color: COLORS.text,
    fontWeight: '700',
  },
  menuControls: {
    flexDirection: 'row',
    gap: 10,
    marginTop: SPACING.lg,
  },
  menuSearch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    height: 44,
  },
  menuSearchInput: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
    paddingVertical: 0,
  },
  vegToggle: {
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegToggleActive: {
    backgroundColor: COLORS.vegSoft,
    borderColor: COLORS.veg,
  },
  vegToggleText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.mutedText,
  },
  vegToggleTextActive: {
    color: COLORS.veg,
  },
  catRail: {
    gap: 8,
    paddingVertical: 14,
  },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceWarm,
  },
  catPillActive: {
    backgroundColor: COLORS.dark,
  },
  catPillText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  catPillTextActive: {
    color: COLORS.white,
  },
  section: {
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  sectionKicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.mutedText,
    letterSpacing: 1.2,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  dishList: {
    gap: 12,
  },
  emptyBox: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyText: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.mutedText,
  },
  reviewList: {
    gap: 12,
  },
  reviewCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surfaceWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: FONTS.display,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  reviewMeta: {
    flex: 1,
  },
  reviewAuthor: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  reviewDate: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.mutedText,
    marginTop: 1,
  },
  reviewRatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  reviewRatingVal: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  reviewComment: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
    lineHeight: 20,
    marginTop: 10,
  },
});
