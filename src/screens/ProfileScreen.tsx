import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { COUPONS, USER_PROFILE } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

type ExpandedPanel =
  | null
  | 'addresses'
  | 'coupons'
  | 'payments'
  | 'notifications'
  | 'support';

export const ProfileScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const {
    addresses,
    openLocationModal,
    orders,
    favouriteRestaurantIds,
    favouriteDishIds,
    goToTab,
    openOffers,
    showToast,
  } = useApp();

  const [expanded, setExpanded] = useState<ExpandedPanel>(null);
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifOffers, setNotifOffers] = useState(true);
  const [notifSpecials, setNotifSpecials] = useState(false);

  const togglePanel = (panel: ExpandedPanel) => {
    setExpanded(prev => (prev === panel ? null : panel));
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: isWide ? SPACING.xl : Math.max(insets.top + 10, 18) },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        {/* Editorial Profile Hero */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{USER_PROFILE.avatarInitials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.tierPill}>
              <Text style={styles.tierText}>{USER_PROFILE.memberTier}</Text>
            </View>
            <Text style={styles.fullName}>{USER_PROFILE.fullName}</Text>
            <Text style={styles.contact}>
              {USER_PROFILE.email} · {USER_PROFILE.phone}
            </Text>
          </View>
        </View>

        {/* Stats Strip */}
        <View style={styles.statsCard}>
          <Pressable
            onPress={() => goToTab('Orders')}
            style={styles.statCol}>
            <Text style={styles.statVal}>{orders.length}</Text>
            <Text style={styles.statLbl}>Orders</Text>
          </Pressable>
          <View style={styles.statDiv} />
          <Pressable
            onPress={() => goToTab('Favourites')}
            style={styles.statCol}>
            <Text style={styles.statVal}>
              {favouriteRestaurantIds.length + favouriteDishIds.length}
            </Text>
            <Text style={styles.statLbl}>Favourites</Text>
          </Pressable>
          <View style={styles.statDiv} />
          <Pressable
            onPress={() => togglePanel('coupons')}
            style={styles.statCol}>
            <Text style={styles.statVal}>{USER_PROFILE.rewardPoints}</Text>
            <Text style={styles.statLbl}>Cravely Pts</Text>
          </Pressable>
        </View>

        {/* Quick Menu Sections */}
        <View style={styles.menuCard}>
          {/* Saved Addresses */}
          <Pressable
            onPress={() => togglePanel('addresses')}
            style={styles.menuRow}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>Saved Addresses</Text>
              <Text style={styles.menuSub}>
                {addresses.length} saved in Tiruppur
              </Text>
            </View>
            <Text style={styles.chevron}>
              {expanded === 'addresses' ? '▴' : '▾'}
            </Text>
          </Pressable>
          {expanded === 'addresses' && (
            <View style={styles.panelBody}>
              {addresses.map(a => (
                <View key={a.id} style={styles.panelItem}>
                  <Text style={styles.panelItemTitle}>{a.label}</Text>
                  <Text style={styles.panelItemSub}>
                    {a.street}, {a.city}
                  </Text>
                </View>
              ))}
              <Pressable onPress={openLocationModal} style={styles.panelAction}>
                <Text style={styles.panelActionText}>
                  Manage or Add Address →
                </Text>
              </Pressable>
            </View>
          )}

          {/* My Orders */}
          <Pressable
            onPress={() => goToTab('Orders')}
            style={[styles.menuRow, styles.rowBorder]}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>My Orders</Text>
              <Text style={styles.menuSub}>
                Track live orders & reorder past favourites
              </Text>
            </View>
            <Text style={styles.chevron}>→</Text>
          </Pressable>

          {/* Favourite Restaurants */}
          <Pressable
            onPress={() => goToTab('Favourites')}
            style={[styles.menuRow, styles.rowBorder]}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>
                Favourite Restaurants & Dishes
              </Text>
              <Text style={styles.menuSub}>
                {favouriteRestaurantIds.length} restaurants ·{' '}
                {favouriteDishIds.length} dishes saved
              </Text>
            </View>
            <Text style={styles.chevron}>→</Text>
          </Pressable>

          {/* Coupons & Rewards */}
          <Pressable
            onPress={() => togglePanel('coupons')}
            style={[styles.menuRow, styles.rowBorder]}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>Coupons & Rewards</Text>
              <Text style={styles.menuSub}>
                {COUPONS.length} active codes · {USER_PROFILE.rewardPoints}{' '}
                points
              </Text>
            </View>
            <Text style={styles.chevron}>
              {expanded === 'coupons' ? '▴' : '▾'}
            </Text>
          </Pressable>
          {expanded === 'coupons' && (
            <View style={styles.panelBody}>
              {COUPONS.map(c => (
                <View key={c.code} style={styles.panelItem}>
                  <Text style={styles.couponCode}>{c.code}</Text>
                  <Text style={styles.panelItemSub}>{c.description}</Text>
                </View>
              ))}
              <Pressable onPress={openOffers} style={styles.panelAction}>
                <Text style={styles.panelActionText}>View All Offers →</Text>
              </Pressable>
            </View>
          )}

          {/* Payment Methods */}
          <Pressable
            onPress={() => togglePanel('payments')}
            style={[styles.menuRow, styles.rowBorder]}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>Payment Methods</Text>
              <Text style={styles.menuSub}>UPI, Visa ···· 4821, Cash</Text>
            </View>
            <Text style={styles.chevron}>
              {expanded === 'payments' ? '▴' : '▾'}
            </Text>
          </Pressable>
          {expanded === 'payments' && (
            <View style={styles.panelBody}>
              <View style={styles.panelItem}>
                <Text style={styles.panelItemTitle}>UPI · alex@okaxis</Text>
                <Text style={styles.panelItemSub}>Primary instant payment</Text>
              </View>
              <View style={styles.panelItem}>
                <Text style={styles.panelItemTitle}>
                  HDFC Visa Signature ···· 4821
                </Text>
                <Text style={styles.panelItemSub}>Expires 09/29</Text>
              </View>
            </View>
          )}

          {/* Notifications */}
          <Pressable
            onPress={() => togglePanel('notifications')}
            style={[styles.menuRow, styles.rowBorder]}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>Notifications</Text>
              <Text style={styles.menuSub}>Order alerts & chef specials</Text>
            </View>
            <Text style={styles.chevron}>
              {expanded === 'notifications' ? '▴' : '▾'}
            </Text>
          </Pressable>
          {expanded === 'notifications' && (
            <View style={styles.panelBody}>
              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Live Order Updates</Text>
                <Switch
                  value={notifOrders}
                  onValueChange={setNotifOrders}
                  trackColor={{ false: COLORS.accent, true: COLORS.primary }}
                />
              </View>
              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Exclusive Offers & Coupons</Text>
                <Switch
                  value={notifOffers}
                  onValueChange={setNotifOffers}
                  trackColor={{ false: COLORS.accent, true: COLORS.primary }}
                />
              </View>
              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Weekend Chef Specials</Text>
                <Switch
                  value={notifSpecials}
                  onValueChange={setNotifSpecials}
                  trackColor={{ false: COLORS.accent, true: COLORS.primary }}
                />
              </View>
            </View>
          )}

          {/* Help & Support */}
          <Pressable
            onPress={() => togglePanel('support')}
            style={[styles.menuRow, styles.rowBorder]}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuTitle}>Help & Support</Text>
              <Text style={styles.menuSub}>24/7 Cravely concierge</Text>
            </View>
            <Text style={styles.chevron}>
              {expanded === 'support' ? '▴' : '▾'}
            </Text>
          </Pressable>
          {expanded === 'support' && (
            <View style={styles.panelBody}>
              <Text style={styles.panelItemSub}>
                Need assistance with an active delivery or refund? Our Tiruppur
                support concierge replies within 2 minutes.
              </Text>
              <Pressable
                onPress={() => showToast('Support chat started (demo)')}
                style={styles.panelAction}>
                <Text style={styles.panelActionText}>
                  Start Concierge Chat →
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Logout */}
        <Pressable
          onPress={() => showToast('Signed out of demo session')}
          style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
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
    maxWidth: 820,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOWS.card,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: FONTS.display,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.white,
  },
  profileInfo: {
    flex: 1,
  },
  tierPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(217, 164, 65, 0.22)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    marginBottom: 6,
  },
  tierText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.secondary,
    letterSpacing: 0.6,
  },
  fullName: {
    fontFamily: FONTS.display,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.white,
  },
  contact: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.accent,
    marginTop: 3,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    paddingVertical: 16,
    marginTop: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.subtle,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontFamily: FONTS.display,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
  },
  statLbl: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  statDiv: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  menuCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    marginTop: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    ...SHADOWS.subtle,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: 16,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
  },
  menuLeft: {
    flex: 1,
    paddingRight: 10,
  },
  menuTitle: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  menuSub: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  chevron: {
    fontSize: 14,
    color: COLORS.mutedText,
    fontWeight: '600',
  },
  panelBody: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.xl,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
    gap: 10,
  },
  panelItem: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  panelItemTitle: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  panelItemSub: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.mutedText,
    marginTop: 2,
    lineHeight: 18,
  },
  couponCode: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.7,
  },
  panelAction: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  panelActionText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  switchLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  logoutBtn: {
    marginTop: SPACING.xl,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.danger,
  },
});
