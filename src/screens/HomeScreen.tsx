import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeInView, ScalePressable } from '../components/AnimatedUI';
import { DishCard } from '../components/DishCard';
import {
  CravelyLogo,
  LocationPinIcon,
  SearchIcon,
  StarIcon,
  VegBadge,
} from '../components/Icons';
import { RestaurantCard } from '../components/RestaurantCard';
import { useApp } from '../context/AppContext';
import {
  CATEGORIES,
  DISHES,
  HERO_BANNER,
  RESTAURANTS,
} from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

export const HomeScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const {
    selectedAddress,
    openLocationModal,
    goToTab,
    exploreWithCategory,
    openDishModal,
    openOffers,
    openOrderTracking,
    addToCart,
    orders,
  } = useApp();

  const trendingRestaurants = RESTAURANTS.filter(r => r.isTrending);
  const popularNearYou = RESTAURANTS.filter(r => r.isPopularNearYou);
  const recommendedDishes = DISHES.filter(d => d.isRecommended).slice(0, 6);
  const todaysSpecials = DISHES.filter(d => d.isTodaysSpecial);
  const recentlyOrdered = DISHES.filter(d => d.isRecentlyOrdered);
  const activeOrder = orders.find(o => o.status === 'active');

  const leftMasonry = recommendedDishes.filter((_, idx) => idx % 2 === 0);
  const rightMasonry = recommendedDishes.filter((_, idx) => idx % 2 === 1);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: isWide ? SPACING.xl : Math.max(insets.top + 8, 16) },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        {/* Mobile Header */}
        {!isWide && (
          <View style={styles.mobileHeader}>
            <CravelyLogo compact />
            <Pressable onPress={openLocationModal} style={styles.locationPill}>
              <LocationPinIcon size={14} color={COLORS.primary} />
              <Text style={styles.locationText} numberOfLines={1}>
                {selectedAddress.city}
              </Text>
              <Text style={styles.locationChevron}>▾</Text>
            </Pressable>
          </View>
        )}

        {/* Editorial Greeting */}
        <FadeInView delay={20} style={styles.greetingBlock}>
          <Text style={styles.greetingKicker}>CURATED FOR TIRUPPUR</Text>
          <Text style={styles.greetingTitle}>Good afternoon, Alex 👋</Text>
          <View style={styles.greetingSubRow}>
            <Pressable onPress={openLocationModal} style={styles.inlineLocation}>
              <Text style={styles.greetingSub}>
                Delivering to{' '}
                <Text style={styles.greetingSubBold}>
                  {selectedAddress.title}
                </Text>
              </Text>
            </Pressable>
            <Pressable onPress={openOffers} style={styles.offersMiniBtn}>
              <Text style={styles.offersMiniText}>6 Offers →</Text>
            </Pressable>
          </View>
        </FadeInView>

        {/* Search Trigger */}
        <FadeInView delay={60}>
          <ScalePressable
            onPress={() => goToTab('Explore')}
            style={styles.searchBar}>
            <SearchIcon size={17} color={COLORS.mutedText} />
            <Text style={styles.searchPlaceholder}>
              What are you craving today?
            </Text>
            <View style={styles.searchFilterTag}>
              <Text style={styles.searchFilterTagText}>Filter</Text>
            </View>
          </ScalePressable>
        </FadeInView>

        {/* Live Active Order Pill (if any) */}
        {activeOrder && (
          <FadeInView delay={90}>
            <ScalePressable
              onPress={() => openOrderTracking(activeOrder.id)}
              style={styles.liveOrderStrip}>
              <View style={styles.livePulseDot} />
              <View style={styles.liveOrderBody}>
                <Text style={styles.liveOrderTitle}>
                  Live Order · {activeOrder.restaurantName}
                </Text>
                <Text style={styles.liveOrderSub}>
                  {activeOrder.id} · Est. {activeOrder.estimatedDelivery}
                </Text>
              </View>
              <Text style={styles.liveOrderAction}>Track →</Text>
            </ScalePressable>
          </FadeInView>
        )}

        {/* Editorial Full-Width Hero Banner */}
        <FadeInView delay={110}>
          <ScalePressable
            onPress={() => goToTab('Explore')}
            style={[styles.heroCard, isWide && styles.heroCardWide]}>
            <Image
              source={{ uri: HERO_BANNER.image }}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <View style={styles.heroScrim} />
            <View style={styles.heroContent}>
              <View style={styles.heroBadge}>
                <Text style={styles.heroBadgeText}>{HERO_BANNER.badge}</Text>
              </View>
              <Text style={[styles.heroTitle, isWide && styles.heroTitleWide]}>
                {HERO_BANNER.title}
              </Text>
              <Text style={styles.heroSubtitle}>{HERO_BANNER.subtitle}</Text>
              <View style={styles.heroActions}>
                <View style={styles.heroCta}>
                  <Text style={styles.heroCtaText}>{HERO_BANNER.cta}</Text>
                </View>
                <Pressable
                  onPress={e => {
                    e.stopPropagation?.();
                    openOffers();
                  }}
                  style={styles.heroSecondaryBtn}>
                  <Text style={styles.heroSecondaryText}>View offers →</Text>
                </Pressable>
              </View>
            </View>
          </ScalePressable>
        </FadeInView>

        {/* Editorial Info Strip */}
        <View style={styles.editorialStrip}>
          <View style={styles.stripCol}>
            <Text style={styles.stripKicker}>FAST DELIVERY</Text>
            <Text style={styles.stripValue}>20–30 min</Text>
          </View>
          <View style={styles.stripDivider} />
          <Pressable onPress={() => goToTab('Orders')} style={styles.stripCol}>
            <Text style={styles.stripKicker}>YOUR ORDERS</Text>
            <Text style={styles.stripValue}>View history →</Text>
          </Pressable>
        </View>

        {/* Food Categories (10 Image-Based Cards) */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionKicker}>BROWSE BY MOOD</Text>
            <Text style={styles.sectionTitle}>Food Categories</Text>
          </View>
          <Pressable onPress={() => goToTab('Explore')}>
            <Text style={styles.seeAll}>See all →</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalRail}>
          {CATEGORIES.map(cat => (
            <ScalePressable
              key={cat.id}
              onPress={() => exploreWithCategory(cat.name)}
              style={styles.categoryCard}>
              <View style={styles.categoryImgWrap}>
                <Image
                  source={{ uri: cat.image }}
                  style={styles.categoryImg}
                  resizeMode="cover"
                />
                <View style={styles.categoryImgOverlay} />
                <Text style={styles.categoryCount}>{cat.dishCount}</Text>
              </View>
              <Text style={styles.categoryName} numberOfLines={1}>
                {cat.name}
              </Text>
              <Text style={styles.categoryTagline} numberOfLines={1}>
                {cat.tagline}
              </Text>
            </ScalePressable>
          ))}
        </ScrollView>

        {/* Trending Restaurants */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionKicker}>EDITOR'S PICKS</Text>
            <Text style={styles.sectionTitle}>Trending Restaurants</Text>
          </View>
          <Pressable onPress={() => goToTab('Explore')}>
            <Text style={styles.seeAll}>View all →</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalRail}>
          {trendingRestaurants.map(rest => (
            <RestaurantCard
              key={rest.id}
              restaurant={rest}
              variant="compact"
              width={isWide ? 310 : 272}
            />
          ))}
        </ScrollView>

        {/* Today's Special Spotlight */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionKicker}>CHEF'S FEATURE</Text>
            <Text style={styles.sectionTitle}>Today's Special</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalRail}>
          {todaysSpecials.map(dish => (
            <ScalePressable
              key={dish.id}
              onPress={() => openDishModal(dish)}
              style={[styles.specialCard, { width: isWide ? 360 : width - 48 }]}>
              <Image
                source={{ uri: dish.image }}
                style={styles.specialImg}
                resizeMode="cover"
              />
              <View style={styles.specialBody}>
                <View style={styles.specialBadgeRow}>
                  <VegBadge isVeg={dish.isVeg} size={13} />
                  <View style={styles.specialTag}>
                    <Text style={styles.specialTagText}>TODAY'S SPECIAL</Text>
                  </View>
                </View>
                <Text style={styles.specialName} numberOfLines={1}>
                  {dish.name}
                </Text>
                <Text style={styles.specialRest}>{dish.restaurantName}</Text>
                <Text style={styles.specialDesc} numberOfLines={2}>
                  {dish.description}
                </Text>
                <View style={styles.specialFooter}>
                  <Text style={styles.specialPrice}>₹{dish.price}</Text>
                  <Pressable
                    onPress={e => {
                      e.stopPropagation?.();
                      addToCart(dish, 1);
                    }}
                    style={styles.specialAddBtn}>
                    <Text style={styles.specialAddText}>Order Now</Text>
                  </Pressable>
                </View>
              </View>
            </ScalePressable>
          ))}
        </ScrollView>

        {/* Recommended Dishes - Asymmetric Pinterest Masonry Grid */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionKicker}>PINTEREST-INSPIRED CURATION</Text>
            <Text style={styles.sectionTitle}>Recommended Dishes</Text>
          </View>
          <Pressable onPress={() => goToTab('Explore')}>
            <Text style={styles.seeAll}>Explore →</Text>
          </Pressable>
        </View>

        <View style={styles.masonryRow}>
          <View style={styles.masonryCol}>
            {leftMasonry.map((dish, idx) => (
              <DishCard key={dish.id} dish={dish} tall={idx % 2 === 0} />
            ))}
          </View>
          <View style={styles.masonryCol}>
            {rightMasonry.map((dish, idx) => (
              <DishCard key={dish.id} dish={dish} tall={idx % 2 === 1} />
            ))}
          </View>
        </View>

        {/* Recently Ordered */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionKicker}>ORDER AGAIN</Text>
            <Text style={styles.sectionTitle}>Recently Ordered</Text>
          </View>
          <Pressable onPress={() => goToTab('Orders')}>
            <Text style={styles.seeAll}>All orders →</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalRail}>
          {recentlyOrdered.map(dish => (
            <ScalePressable
              key={dish.id}
              onPress={() => openDishModal(dish)}
              style={styles.recentCard}>
              <Image
                source={{ uri: dish.image }}
                style={styles.recentImg}
                resizeMode="cover"
              />
              <View style={styles.recentInfo}>
                <Text style={styles.recentName} numberOfLines={1}>
                  {dish.name}
                </Text>
                <Text style={styles.recentRest} numberOfLines={1}>
                  {dish.restaurantName}
                </Text>
                <View style={styles.recentBottom}>
                  <View style={styles.recentRating}>
                    <StarIcon size={11} color={COLORS.secondary} />
                    <Text style={styles.recentPrice}>₹{dish.price}</Text>
                  </View>
                  <Pressable
                    onPress={e => {
                      e.stopPropagation?.();
                      addToCart(dish, 1);
                    }}
                    style={styles.recentReorderBtn}>
                    <Text style={styles.recentReorderText}>+ Add</Text>
                  </Pressable>
                </View>
              </View>
            </ScalePressable>
          ))}
        </ScrollView>

        {/* Popular Near You */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionKicker}>AROUND TIRUPPUR</Text>
            <Text style={styles.sectionTitle}>Popular Near You</Text>
          </View>
        </View>

        <View style={isWide ? styles.gridWide : styles.gridStack}>
          {popularNearYou.map(rest => (
            <View
              key={rest.id}
              style={isWide ? styles.gridWideItem : undefined}>
              <RestaurantCard restaurant={rest} />
            </View>
          ))}
        </View>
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
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
    gap: 10,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.card,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    maxWidth: '52%',
    ...SHADOWS.subtle,
  },
  locationText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    flexShrink: 1,
  },
  locationChevron: {
    fontSize: 11,
    color: COLORS.mutedText,
  },
  greetingBlock: {
    marginBottom: SPACING.md,
  },
  greetingKicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1.4,
  },
  greetingTitle: {
    fontFamily: FONTS.display,
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: -0.5,
    marginTop: 4,
  },
  greetingSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  inlineLocation: {
    flexShrink: 1,
  },
  greetingSub: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.mutedText,
  },
  greetingSubBold: {
    color: COLORS.text,
    fontWeight: '600',
  },
  offersMiniBtn: {
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  offersMiniText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: SPACING.lg,
    ...SHADOWS.subtle,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 14.5,
    color: COLORS.mutedText,
  },
  searchFilterTag: {
    backgroundColor: COLORS.surfaceWarm,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  searchFilterTagText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  liveOrderStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: SPACING.lg,
    ...SHADOWS.card,
  },
  livePulseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  liveOrderBody: {
    flex: 1,
  },
  liveOrderTitle: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  liveOrderSub: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.accent,
    marginTop: 1,
  },
  liveOrderAction: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  heroCard: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    height: 276,
    position: 'relative',
    backgroundColor: COLORS.dark,
    ...SHADOWS.card,
  },
  heroCardWide: {
    height: 330,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(26, 23, 20, 0.54)',
  },
  heroContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 22,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(250, 248, 244, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(250, 248, 244, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    marginBottom: 10,
  },
  heroBadgeText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.background,
    letterSpacing: 1.3,
  },
  heroTitle: {
    fontFamily: FONTS.display,
    fontSize: 29,
    fontWeight: '700',
    color: COLORS.white,
    lineHeight: 34,
    letterSpacing: -0.4,
    maxWidth: 320,
  },
  heroTitleWide: {
    fontSize: 38,
    lineHeight: 44,
    maxWidth: 460,
  },
  heroSubtitle: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: 'rgba(250, 248, 244, 0.88)',
    marginTop: 7,
    maxWidth: 320,
    lineHeight: 19,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 16,
  },
  heroCta: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: RADIUS.pill,
  },
  heroCtaText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  heroSecondaryBtn: {
    paddingVertical: 8,
  },
  heroSecondaryText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.background,
  },
  editorialStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginTop: SPACING.lg,
    ...SHADOWS.subtle,
  },
  stripCol: {
    flex: 1,
  },
  stripKicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.mutedText,
    letterSpacing: 1.1,
  },
  stripValue: {
    fontFamily: FONTS.display,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 3,
  },
  stripDivider: {
    width: 1,
    height: 34,
    backgroundColor: COLORS.border,
    marginHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  sectionKicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.mutedText,
    letterSpacing: 1.3,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 23,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: -0.3,
    marginTop: 2,
  },
  seeAll: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  horizontalRail: {
    gap: 14,
    paddingRight: 8,
    paddingBottom: 4,
  },
  categoryCard: {
    width: 112,
  },
  categoryImgWrap: {
    width: 112,
    height: 118,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceWarm,
    position: 'relative',
    ...SHADOWS.subtle,
  },
  categoryImg: {
    width: '100%',
    height: '100%',
  },
  categoryImgOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(31, 29, 26, 0.08)',
  },
  categoryCount: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.text,
    overflow: 'hidden',
  },
  categoryName: {
    fontFamily: FONTS.display,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 8,
  },
  categoryTagline: {
    fontFamily: FONTS.body,
    fontSize: 11,
    color: COLORS.mutedText,
    marginTop: 1,
  },
  specialCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    ...SHADOWS.card,
  },
  specialImg: {
    width: 126,
    height: '100%',
    minHeight: 162,
    backgroundColor: COLORS.surfaceWarm,
  },
  specialBody: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  specialBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  specialTag: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  specialTagText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.7,
  },
  specialName: {
    fontFamily: FONTS.display,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 6,
  },
  specialRest: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11.5,
    color: COLORS.mutedText,
  },
  specialDesc: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    lineHeight: 16,
    marginTop: 4,
  },
  specialFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  specialPrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  specialAddBtn: {
    backgroundColor: COLORS.dark,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
  },
  specialAddText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },
  masonryRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  masonryCol: {
    flex: 1,
    gap: 12,
  },
  recentCard: {
    width: 224,
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.subtle,
  },
  recentImg: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceWarm,
  },
  recentInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  recentName: {
    fontFamily: FONTS.display,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  recentRest: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.mutedText,
  },
  recentBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  recentRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recentPrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  recentReorderBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  recentReorderText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primary,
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
});
