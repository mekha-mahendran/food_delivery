import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';
import { MainTab } from '../types';
import { AnimatedBadge, ScalePressable } from './AnimatedUI';
import {
  BagIcon,
  CompassNavIcon,
  CravelyLogo,
  HeartIcon,
  HomeNavIcon,
  LocationPinIcon,
  OrdersNavIcon,
  ProfileNavIcon,
  SearchIcon,
} from './Icons';

export const TopNavigationBar: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const {
    screen,
    goToTab,
    openOffers,
    openCart,
    openLocationModal,
    selectedAddress,
    searchQuery,
    setSearchQuery,
    cartTotals,
  } = useApp();

  if (width < 768) {
    return null;
  }

  const activeTab = screen.name === 'Main' ? screen.tab : null;

  return (
    <View style={[styles.desktopBar, { paddingTop: Math.max(12, insets.top) }]}>
      <View style={styles.desktopInner}>
        <Pressable onPress={() => goToTab('Home')}>
          <CravelyLogo compact />
        </Pressable>

        <Pressable onPress={openLocationModal} style={styles.desktopLocation}>
          <LocationPinIcon size={15} color={COLORS.primary} />
          <Text style={styles.desktopLocationText} numberOfLines={1}>
            {selectedAddress.city}
          </Text>
          <Text style={styles.chevron}>▾</Text>
        </Pressable>

        <View style={styles.desktopSearch}>
          <SearchIcon size={15} color={COLORS.mutedText} />
          <TextInput
            value={searchQuery}
            onChangeText={text => {
              setSearchQuery(text);
              if (screen.name !== 'Main' || screen.tab !== 'Explore') {
                goToTab('Explore');
              }
            }}
            placeholder="What are you craving today?"
            placeholderTextColor={COLORS.mutedText}
            style={styles.desktopSearchInput}
          />
        </View>

        <View style={styles.desktopLinks}>
          {(
            [
              { label: 'Home', onPress: () => goToTab('Home'), active: activeTab === 'Home' },
              { label: 'Explore', onPress: () => goToTab('Explore'), active: activeTab === 'Explore' },
              { label: 'Offers', onPress: openOffers, active: screen.name === 'Offers' },
              { label: 'Orders', onPress: () => goToTab('Orders'), active: activeTab === 'Orders' },
              { label: 'Profile', onPress: () => goToTab('Profile'), active: activeTab === 'Profile' },
            ] as const
          ).map(item => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              style={[styles.desktopLinkBtn, item.active && styles.desktopLinkActive]}>
              <Text
                style={[
                  styles.desktopLinkText,
                  item.active && styles.desktopLinkTextActive,
                ]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <ScalePressable onPress={openCart} style={styles.desktopCartBtn}>
          <BagIcon size={17} color={COLORS.white} />
          <Text style={styles.desktopCartText}>Cart</Text>
          {cartTotals.itemCount > 0 && <AnimatedBadge count={cartTotals.itemCount} />}
        </ScalePressable>
      </View>
    </View>
  );
};

export const FloatingCartBar: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { screen, cartTotals, openCart } = useApp();

  if (
    width >= 768 ||
    cartTotals.itemCount === 0 ||
    screen.name === 'Cart' ||
    screen.name === 'Checkout' ||
    screen.name === 'OrderTracking'
  ) {
    return null;
  }

  const isMainTab = screen.name === 'Main';
  const bottomOffset = isMainTab ? 72 + Math.max(insets.bottom, 8) : 18 + insets.bottom;

  return (
    <View style={[styles.floatingWrap, { bottom: bottomOffset }]} pointerEvents="box-none">
      <ScalePressable onPress={openCart} style={styles.floatingBar}>
        <View style={styles.floatingLeft}>
          <View style={styles.floatingCountPill}>
            <Text style={styles.floatingCountText}>{cartTotals.itemCount}</Text>
          </View>
          <View>
            <Text style={styles.floatingTitle}>
              {cartTotals.itemCount === 1 ? '1 item in bag' : `${cartTotals.itemCount} items in bag`}
            </Text>
            <Text style={styles.floatingSub}>₹{cartTotals.total} · Tap to view cart</Text>
          </View>
        </View>
        <View style={styles.floatingCta}>
          <Text style={styles.floatingCtaText}>View Cart →</Text>
        </View>
      </ScalePressable>
    </View>
  );
};

export const BottomNavigationBar: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { screen, goToTab, favouriteDishIds, favouriteRestaurantIds } = useApp();

  if (width >= 768 || screen.name !== 'Main') {
    return null;
  }

  const activeTab = screen.tab;
  const favCount = favouriteDishIds.length + favouriteRestaurantIds.length;

  const tabs: { key: MainTab; label: string }[] = [
    { key: 'Home', label: 'Home' },
    { key: 'Explore', label: 'Explore' },
    { key: 'Favourites', label: 'Favourites' },
    { key: 'Orders', label: 'Orders' },
    { key: 'Profile', label: 'Profile' },
  ];

  const renderIcon = (key: MainTab, active: boolean) => {
    const color = active ? COLORS.primary : COLORS.mutedText;
    switch (key) {
      case 'Home':
        return <HomeNavIcon size={19} color={color} filled={active} />;
      case 'Explore':
        return <CompassNavIcon size={19} color={color} filled={active} />;
      case 'Favourites':
        return <HeartIcon size={20} color={color} filled={active} />;
      case 'Orders':
        return <OrdersNavIcon size={19} color={color} filled={active} />;
      case 'Profile':
        return <ProfileNavIcon size={19} color={color} filled={active} />;
    }
  };

  return (
    <View
      style={[
        styles.bottomBar,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}>
      {tabs.map(tab => {
        const active = activeTab === tab.key;
        return (
          <Pressable
            key={tab.key}
            onPress={() => goToTab(tab.key)}
            style={styles.bottomItem}>
            <View style={styles.iconHolder}>
              {renderIcon(tab.key, active)}
              {tab.key === 'Favourites' && favCount > 0 && (
                <View style={styles.favDot} />
              )}
            </View>
            <Text
              style={[
                styles.bottomLabel,
                active && styles.bottomLabelActive,
              ]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  desktopBar: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: SPACING.xxl,
    paddingBottom: 12,
  },
  desktopInner: {
    maxWidth: 1220,
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  desktopLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    maxWidth: 190,
  },
  desktopLocationText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  chevron: {
    fontSize: 11,
    color: COLORS.mutedText,
  },
  desktopSearch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    height: 40,
  },
  desktopSearchInput: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
    paddingVertical: 0,
  },
  desktopLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  desktopLinkBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  desktopLinkActive: {
    backgroundColor: COLORS.surfaceWarm,
  },
  desktopLinkText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.mutedText,
  },
  desktopLinkTextActive: {
    color: COLORS.text,
    fontWeight: '700',
  },
  desktopCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.dark,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
  },
  desktopCartText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.white,
  },

  floatingWrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 40,
  },
  floatingBar: {
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...SHADOWS.floating,
  },
  floatingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  floatingCountPill: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingCountText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  floatingTitle: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  floatingSub: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.accent,
    marginTop: 1,
  },
  floatingCta: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  floatingCtaText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.white,
  },

  bottomBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    paddingHorizontal: 6,
  },
  bottomItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconHolder: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    height: 22,
  },
  favDot: {
    position: 'absolute',
    top: -1,
    right: -5,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  bottomLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '500',
    color: COLORS.mutedText,
  },
  bottomLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
