import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DishCard } from '../components/DishCard';
import { SearchIcon } from '../components/Icons';
import { RestaurantCard } from '../components/RestaurantCard';
import { useApp } from '../context/AppContext';
import { CATEGORIES, DISHES, RESTAURANTS } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

export const ExploreScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filters,
    setFilters,
    resetFilters,
    openOffers,
  } = useApp();

  const [viewMode, setViewMode] = useState<'all' | 'restaurants' | 'dishes'>('all');

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = RESTAURANTS.filter(rest => {
      if (selectedCategory && !rest.categories.includes(selectedCategory)) {
        return false;
      }
      if (filters.minRating > 0 && rest.rating < filters.minRating) {
        return false;
      }
      if (filters.maxPrice && rest.priceForTwo > filters.maxPrice) {
        return false;
      }
      if (
        filters.maxDeliveryMinutes &&
        rest.deliveryMinutes > filters.maxDeliveryMinutes
      ) {
        return false;
      }
      if (filters.vegOnly && !rest.isVegOnly) {
        // Also allow restaurants that have veg dishes unless strict veg-only
        const hasVeg = DISHES.some(d => d.restaurantId === rest.id && d.isVeg);
        if (!hasVeg) {
          return false;
        }
      }
      if (filters.offersOnly && !rest.offerBadge) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        rest.name.toLowerCase().includes(q) ||
        rest.cuisine.some(c => c.toLowerCase().includes(q)) ||
        rest.categories.some(c => c.toLowerCase().includes(q)) ||
        rest.description.toLowerCase().includes(q)
      );
    });

    if (filters.sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'deliveryTime') {
      list = [...list].sort((a, b) => a.deliveryMinutes - b.deliveryMinutes);
    } else if (filters.sortBy === 'priceLow') {
      list = [...list].sort((a, b) => a.priceForTwo - b.priceForTwo);
    } else {
      list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return list;
  }, [searchQuery, selectedCategory, filters]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = DISHES.filter(dish => {
      if (selectedCategory && dish.category !== selectedCategory) {
        return false;
      }
      if (filters.vegOnly && !dish.isVeg) {
        return false;
      }
      if (filters.minRating > 0 && dish.rating < filters.minRating) {
        return false;
      }
      if (filters.maxPrice && dish.price > filters.maxPrice) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.restaurantName.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q)
      );
    });

    if (filters.sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'priceLow') {
      list = [...list].sort((a, b) => a.price - b.price);
    }
    return list;
  }, [searchQuery, selectedCategory, filters]);

  const hasActiveFilters =
    Boolean(selectedCategory) ||
    Boolean(searchQuery.trim()) ||
    filters.vegOnly ||
    filters.minRating > 0 ||
    filters.maxDeliveryMinutes !== null ||
    filters.maxPrice !== null ||
    filters.offersOnly;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: isWide ? SPACING.xl : Math.max(insets.top + 10, 18) },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.kicker}>DISCOVER & FILTER</Text>
            <Text style={styles.title}>Explore Cravely</Text>
          </View>
          <Pressable onPress={openOffers} style={styles.offersBtn}>
            <Text style={styles.offersBtnText}>Offers %</Text>
          </Pressable>
        </View>

        {/* Search Input */}
        <View style={styles.searchBox}>
          <SearchIcon size={17} color={COLORS.mutedText} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search restaurants, dishes, cuisines..."
            placeholderTextColor={COLORS.mutedText}
            style={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Text style={styles.clearIcon}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* Category Pills with Thumbnails */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRail}>
          <Pressable
            onPress={() => setSelectedCategory(null)}
            style={[styles.catChip, !selectedCategory && styles.catChipActive]}>
            <Text
              style={[
                styles.catChipText,
                !selectedCategory && styles.catChipTextActive,
              ]}>
              All Cuisines
            </Text>
          </Pressable>
          {CATEGORIES.map(cat => {
            const active = selectedCategory === cat.name;
            return (
              <Pressable
                key={cat.id}
                onPress={() =>
                  setSelectedCategory(active ? null : cat.name)
                }
                style={[styles.catChip, active && styles.catChipActive]}>
                <Image source={{ uri: cat.image }} style={styles.catChipImg} />
                <Text
                  style={[
                    styles.catChipText,
                    active && styles.catChipTextActive,
                  ]}>
                  {cat.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRail}>
          <Pressable
            onPress={() =>
              setFilters(prev => ({ ...prev, vegOnly: !prev.vegOnly }))
            }
            style={[
              styles.filterChip,
              filters.vegOnly && styles.filterChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                filters.vegOnly && styles.filterTextActive,
              ]}>
              ● Veg Only
            </Text>
          </Pressable>

          <Pressable
            onPress={() =>
              setFilters(prev => ({
                ...prev,
                minRating: prev.minRating === 4.7 ? 0 : 4.7,
              }))
            }
            style={[
              styles.filterChip,
              filters.minRating === 4.7 && styles.filterChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                filters.minRating === 4.7 && styles.filterTextActive,
              ]}>
              ★ 4.7+ Rated
            </Text>
          </Pressable>

          <Pressable
            onPress={() =>
              setFilters(prev => ({
                ...prev,
                maxDeliveryMinutes: prev.maxDeliveryMinutes === 25 ? null : 25,
              }))
            }
            style={[
              styles.filterChip,
              filters.maxDeliveryMinutes === 25 && styles.filterChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                filters.maxDeliveryMinutes === 25 && styles.filterTextActive,
              ]}>
              Under 25 min
            </Text>
          </Pressable>

          <Pressable
            onPress={() =>
              setFilters(prev => ({
                ...prev,
                maxPrice: prev.maxPrice === 200 ? null : 200,
              }))
            }
            style={[
              styles.filterChip,
              filters.maxPrice === 200 && styles.filterChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                filters.maxPrice === 200 && styles.filterTextActive,
              ]}>
              Under ₹200
            </Text>
          </Pressable>

          <Pressable
            onPress={() =>
              setFilters(prev => ({
                ...prev,
                offersOnly: !prev.offersOnly,
              }))
            }
            style={[
              styles.filterChip,
              filters.offersOnly && styles.filterChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                filters.offersOnly && styles.filterTextActive,
              ]}>
              Great Offers
            </Text>
          </Pressable>

          <Pressable
            onPress={() =>
              setFilters(prev => ({
                ...prev,
                sortBy:
                  prev.sortBy === 'popular'
                    ? 'rating'
                    : prev.sortBy === 'rating'
                      ? 'deliveryTime'
                      : prev.sortBy === 'deliveryTime'
                        ? 'priceLow'
                        : 'popular',
              }))
            }
            style={styles.sortChip}>
            <Text style={styles.sortChipText}>
              Sort:{' '}
              {filters.sortBy === 'popular'
                ? 'Popularity'
                : filters.sortBy === 'rating'
                  ? 'Top Rated'
                  : filters.sortBy === 'deliveryTime'
                    ? 'Fastest'
                    : 'Price Low'}
            </Text>
          </Pressable>

          {hasActiveFilters && (
            <Pressable onPress={resetFilters} style={styles.resetChip}>
              <Text style={styles.resetChipText}>Reset</Text>
            </Pressable>
          )}
        </ScrollView>

        {/* View Mode Switcher */}
        <View style={styles.segmentRow}>
          {(
            [
              { key: 'all', label: 'All' },
              {
                key: 'restaurants',
                label: `Restaurants (${filteredRestaurants.length})`,
              },
              { key: 'dishes', label: `Dishes (${filteredDishes.length})` },
            ] as const
          ).map(seg => (
            <Pressable
              key={seg.key}
              onPress={() => setViewMode(seg.key)}
              style={[
                styles.segmentBtn,
                viewMode === seg.key && styles.segmentBtnActive,
              ]}>
              <Text
                style={[
                  styles.segmentText,
                  viewMode === seg.key && styles.segmentTextActive,
                ]}>
                {seg.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Restaurants Results */}
        {(viewMode === 'all' || viewMode === 'restaurants') && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Curated Kitchens ({filteredRestaurants.length})
            </Text>
            {filteredRestaurants.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No matching restaurants</Text>
                <Text style={styles.emptySub}>
                  Try clearing a filter or exploring another cuisine.
                </Text>
                <Pressable onPress={resetFilters} style={styles.emptyBtn}>
                  <Text style={styles.emptyBtnText}>Reset filters</Text>
                </Pressable>
              </View>
            ) : (
              <View style={isWide ? styles.gridWide : styles.gridStack}>
                {filteredRestaurants.map(rest => (
                  <View
                    key={rest.id}
                    style={isWide ? styles.gridWideItem : undefined}>
                    <RestaurantCard restaurant={rest} />
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Dishes Results */}
        {(viewMode === 'all' || viewMode === 'dishes') && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Dishes to Crave ({filteredDishes.length})
            </Text>
            {filteredDishes.length === 0 ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>No matching dishes</Text>
                <Text style={styles.emptySub}>
                  Try searching for Pizza, Biryani, Tiramisu, or Cold Coffee.
                </Text>
              </View>
            ) : (
              <View style={styles.dishList}>
                {filteredDishes.map(dish => (
                  <DishCard key={dish.id} dish={dish} variant="row" />
                ))}
              </View>
            )}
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
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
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
  },
  offersBtn: {
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  offersBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: SPACING.md,
    ...SHADOWS.subtle,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 14.5,
    color: COLORS.text,
    paddingVertical: 0,
  },
  clearIcon: {
    fontSize: 14,
    color: COLORS.mutedText,
    padding: 4,
  },
  catRail: {
    gap: 8,
    paddingVertical: 4,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
  },
  catChipActive: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },
  catChipImg: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  catChipText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  catChipTextActive: {
    color: COLORS.white,
  },
  filterRail: {
    gap: 8,
    paddingVertical: 10,
  },
  filterChip: {
    backgroundColor: COLORS.surfaceWarm,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterChipActive: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  filterTextActive: {
    color: COLORS.primary,
  },
  sortChip: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
  },
  sortChipText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  resetChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  resetChipText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: RADIUS.pill,
    padding: 4,
    marginTop: 4,
    marginBottom: SPACING.lg,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: COLORS.card,
    ...SHADOWS.subtle,
  },
  segmentText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.mutedText,
  },
  segmentTextActive: {
    color: COLORS.text,
    fontWeight: '700',
  },
  section: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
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
    borderRadius: RADIUS.lg,
    padding: SPACING.xxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyTitle: {
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySub: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.mutedText,
    marginTop: 6,
    textAlign: 'center',
  },
  emptyBtn: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
  },
  emptyBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
});
