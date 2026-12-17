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
import { ScalePressable } from '../components/AnimatedUI';
import { useApp } from '../context/AppContext';
import { TRACKING_STAGES } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

export const OrdersScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const { orders, openOrderTracking, reorderPastOrder } = useApp();

  const activeOrders = orders.filter(o => o.status === 'active');
  const pastOrders = orders.filter(o => o.status === 'delivered');

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: isWide ? SPACING.xl : Math.max(insets.top + 10, 18) },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        <Text style={styles.kicker}>YOUR CULINARY LOG</Text>
        <Text style={styles.title}>Orders & Tracking</Text>

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Orders</Text>
            {activeOrders.map(order => (
              <ScalePressable
                key={order.id}
                onPress={() => openOrderTracking(order.id)}
                style={styles.activeCard}>
                <View style={styles.activeTop}>
                  <View style={styles.liveTag}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveTagText}>
                      {TRACKING_STAGES[order.stageIndex].title}
                    </Text>
                  </View>
                  <Text style={styles.orderId}>{order.id}</Text>
                </View>

                <View style={styles.activeRow}>
                  <Image
                    source={{ uri: order.restaurantImage }}
                    style={styles.thumb}
                  />
                  <View style={styles.activeInfo}>
                    <Text style={styles.restName}>{order.restaurantName}</Text>
                    <Text style={styles.itemsSummary} numberOfLines={1}>
                      {order.items
                        .map(i => `${i.quantity}× ${i.name}`)
                        .join(', ')}
                    </Text>
                    <Text style={styles.partnerLine}>
                      Partner: {order.deliveryPartner.name} · Est.{' '}
                      {order.estimatedDelivery}
                    </Text>
                  </View>
                </View>

                <View style={styles.activeFooter}>
                  <Text style={styles.priceText}>
                    ₹{order.total} · {order.itemCount} items
                  </Text>
                  <View style={styles.trackBtn}>
                    <Text style={styles.trackBtnText}>Track Live →</Text>
                  </View>
                </View>
              </ScalePressable>
            ))}
          </View>
        )}

        {/* Order History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Past Orders ({pastOrders.length})
          </Text>
          <View style={styles.pastList}>
            {pastOrders.map(order => (
              <View key={order.id} style={styles.pastCard}>
                <View style={styles.pastTop}>
                  <Image
                    source={{ uri: order.restaurantImage }}
                    style={styles.thumbSmall}
                  />
                  <View style={styles.pastInfo}>
                    <View style={styles.pastTitleRow}>
                      <Text style={styles.restNameSmall}>
                        {order.restaurantName}
                      </Text>
                      <Text style={styles.pastTotal}>₹{order.total}</Text>
                    </View>
                    <Text style={styles.pastMeta}>
                      {order.placedAt} · {order.id}
                    </Text>
                    <Text style={styles.pastItems} numberOfLines={2}>
                      {order.items
                        .map(i => `${i.quantity}× ${i.name}`)
                        .join(', ')}
                    </Text>
                  </View>
                </View>

                <View style={styles.pastFooter}>
                  <View style={styles.deliveredBadge}>
                    <Text style={styles.deliveredText}>✓ Delivered</Text>
                  </View>
                  <View style={styles.pastActions}>
                    <Pressable
                      onPress={() => openOrderTracking(order.id)}
                      style={styles.receiptBtn}>
                      <Text style={styles.receiptText}>Details</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => reorderPastOrder(order)}
                      style={styles.reorderBtn}>
                      <Text style={styles.reorderText}>Reorder</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}
          </View>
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
    maxWidth: 920,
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
  section: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  activeCard: {
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  activeTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  liveTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(231, 111, 69, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  liveTagText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.background,
  },
  orderId: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    color: COLORS.accent,
  },
  activeRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.md,
  },
  activeInfo: {
    flex: 1,
  },
  restName: {
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.white,
  },
  itemsSummary: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.accent,
    marginTop: 3,
  },
  partnerLine: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 4,
  },
  activeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  priceText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  trackBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  trackBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  pastList: {
    gap: 12,
  },
  pastCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.subtle,
  },
  pastTop: {
    flexDirection: 'row',
    gap: 12,
  },
  thumbSmall: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceWarm,
  },
  pastInfo: {
    flex: 1,
  },
  pastTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restNameSmall: {
    fontFamily: FONTS.display,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  pastTotal: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  pastMeta: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  pastItems: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.text,
    marginTop: 5,
  },
  pastFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
  },
  deliveredBadge: {
    backgroundColor: COLORS.vegSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  deliveredText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.veg,
  },
  pastActions: {
    flexDirection: 'row',
    gap: 8,
  },
  receiptBtn: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceWarm,
  },
  receiptText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  reorderBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
  },
  reorderText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
});
