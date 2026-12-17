import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScalePressable } from '../components/AnimatedUI';
import { BackArrowIcon, StarIcon } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { TRACKING_STAGES } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

interface Props {
  orderId: string;
}

export const OrderTrackingScreen: React.FC<Props> = ({ orderId }) => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const { orders, advanceOrderStage, goBack, showToast } = useApp();
  const order = orders.find(o => o.id === orderId) ?? orders[0];

  const progressAnim = useRef(new Animated.Value(order.stageIndex / 5)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: order.stageIndex / 5,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [order.stageIndex, progressAnim]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['8%', '100%'],
  });

  const riderLeft = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['10%', '84%'],
  });

  const currentStage = TRACKING_STAGES[order.stageIndex];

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
        <View style={styles.header}>
          <Pressable onPress={goBack} style={styles.backBtn}>
            <BackArrowIcon size={18} color={COLORS.text} />
          </Pressable>
          <View style={styles.headerText}>
            <Text style={styles.kicker}>ORDER {order.id}</Text>
            <Text style={styles.title}>{currentStage.title}</Text>
          </View>
          <View style={styles.etaBadge}>
            <Text style={styles.etaText}>{order.estimatedDelivery}</Text>
          </View>
        </View>

        {/* Illustrated Interactive Demo Map */}
        <View style={styles.mapCard}>
          <View style={styles.mapCanvas}>
            {/* Stylized Editorial City Grid */}
            <View style={styles.roadH1} />
            <View style={styles.roadH2} />
            <View style={styles.roadV1} />
            <View style={styles.roadV2} />
            <View style={styles.parkPatch} />

            {/* Route Line */}
            <View style={styles.routeTrack}>
              <Animated.View
                style={[styles.routeFill, { width: progressWidth }]}
              />
            </View>

            {/* Restaurant Pin */}
            <View style={styles.restPin}>
              <Text style={styles.pinEmoji}>🍽</Text>
              <Text style={styles.pinLabel} numberOfLines={1}>
                {order.restaurantName}
              </Text>
            </View>

            {/* Animated Rider Marker */}
            <Animated.View style={[styles.riderMarker, { left: riderLeft }]}>
              <Animated.View
                style={[
                  styles.riderPulse,
                  { transform: [{ scale: pulseAnim }] },
                ]}
              />
              <View style={styles.riderCore}>
                <Text style={styles.riderText}>🛵</Text>
              </View>
            </Animated.View>

            {/* Destination Pin */}
            <View style={styles.homePin}>
              <Text style={styles.pinEmoji}>🏡</Text>
              <Text style={styles.pinLabel}>Tiruppur</Text>
            </View>

            <View style={styles.mapTag}>
              <Text style={styles.mapTagText}>LIVE ROUTE · TIRUPPUR</Text>
            </View>
          </View>

          {/* Animated Progress Bar */}
          <View style={styles.mapFooter}>
            <View style={styles.progressBarBg}>
              <Animated.View
                style={[styles.progressBarFill, { width: progressWidth }]}
              />
            </View>
            <View style={styles.mapFooterRow}>
              <Text style={styles.stageSub}>{currentStage.subtitle}</Text>
              {order.stageIndex < 5 && (
                <ScalePressable
                  onPress={() => advanceOrderStage(order.id)}
                  style={styles.simBtn}>
                  <Text style={styles.simBtnText}>Next Stage →</Text>
                </ScalePressable>
              )}
            </View>
          </View>
        </View>

        {/* Delivery Partner Card */}
        <View style={styles.card}>
          <Text style={styles.cardKicker}>DELIVERY PARTNER</Text>
          <View style={styles.partnerRow}>
            <View style={styles.partnerAvatar}>
              <Text style={styles.partnerInitials}>
                {order.deliveryPartner.name.slice(0, 2).toUpperCase()}
              </Text>
            </View>
            <View style={styles.partnerInfo}>
              <View style={styles.partnerNameRow}>
                <Text style={styles.partnerName}>
                  {order.deliveryPartner.name}
                </Text>
                <View style={styles.ratingPill}>
                  <StarIcon size={11} color={COLORS.secondary} />
                  <Text style={styles.ratingVal}>
                    {order.deliveryPartner.rating}
                  </Text>
                </View>
              </View>
              <Text style={styles.partnerSub}>
                {order.deliveryPartner.vehicle} · Vaccinated & Verified
              </Text>
            </View>
            <Pressable
              onPress={() =>
                showToast(`Calling ${order.deliveryPartner.name} (simulated)`)
              }
              style={styles.callBtn}>
              <Text style={styles.callBtnText}>Call</Text>
            </Pressable>
          </View>
        </View>

        {/* 6-Stage Order Timeline */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Live Tracking Timeline</Text>
          <View style={styles.timeline}>
            {TRACKING_STAGES.map((stage, idx) => {
              const completed = idx <= order.stageIndex;
              const current = idx === order.stageIndex;
              const isLast = idx === TRACKING_STAGES.length - 1;

              return (
                <View key={stage.key} style={styles.timelineRow}>
                  <View style={styles.timelineLeft}>
                    <View
                      style={[
                        styles.stageDot,
                        completed && styles.stageDotDone,
                        current && styles.stageDotCurrent,
                      ]}>
                      {completed && <Text style={styles.stageCheck}>✓</Text>}
                    </View>
                    {!isLast && (
                      <View
                        style={[
                          styles.stageLine,
                          idx < order.stageIndex && styles.stageLineDone,
                        ]}
                      />
                    )}
                  </View>
                  <View style={styles.timelineBody}>
                    <View style={styles.timelineTop}>
                      <Text
                        style={[
                          styles.stageTitle,
                          completed && styles.stageTitleDone,
                        ]}>
                        {stage.title}
                      </Text>
                      <Text style={styles.stageTime}>
                        {completed ? stage.time : 'Pending'}
                      </Text>
                    </View>
                    <Text style={styles.stageDesc}>{stage.subtitle}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Order Details Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          <Text style={styles.orderRest}>{order.restaurantName}</Text>
          <Text style={styles.orderMeta}>
            {order.itemCount} items · Paid via {order.paymentMethod}
          </Text>
          <View style={styles.divider} />
          {order.items.map((item, idx) => (
            <View key={`${item.dishId}-${idx}`} style={styles.itemLine}>
              <Text style={styles.itemLineName}>
                {item.quantity} × {item.name}
              </Text>
              <Text style={styles.itemLinePrice}>
                ₹{item.price * item.quantity}
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.itemLine}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>₹{order.total}</Text>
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
    paddingBottom: 80,
  },
  inner: {
    maxWidth: 820,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: SPACING.lg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  kicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1.2,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 23,
    fontWeight: '700',
    color: COLORS.text,
  },
  etaBadge: {
    backgroundColor: COLORS.dark,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  etaText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.secondary,
  },
  mapCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.card,
  },
  mapCanvas: {
    height: 196,
    backgroundColor: '#F2ECE1',
    position: 'relative',
    justifyContent: 'center',
  },
  roadH1: {
    position: 'absolute',
    top: 56,
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: '#FAF8F4',
  },
  roadH2: {
    position: 'absolute',
    bottom: 42,
    left: 0,
    right: 0,
    height: 10,
    backgroundColor: '#FAF8F4',
  },
  roadV1: {
    position: 'absolute',
    left: '28%',
    top: 0,
    bottom: 0,
    width: 12,
    backgroundColor: '#FAF8F4',
  },
  roadV2: {
    position: 'absolute',
    right: '24%',
    top: 0,
    bottom: 0,
    width: 10,
    backgroundColor: '#FAF8F4',
  },
  parkPatch: {
    position: 'absolute',
    top: 16,
    right: 26,
    width: 78,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#DCE8DA',
  },
  routeTrack: {
    position: 'absolute',
    left: '14%',
    right: '14%',
    top: 98,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
    overflow: 'hidden',
  },
  routeFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  restPin: {
    position: 'absolute',
    left: 16,
    top: 72,
    alignItems: 'center',
    width: 84,
  },
  homePin: {
    position: 'absolute',
    right: 14,
    top: 72,
    alignItems: 'center',
    width: 72,
  },
  pinEmoji: {
    fontSize: 22,
  },
  pinLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.text,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    marginTop: 4,
    overflow: 'hidden',
  },
  riderMarker: {
    position: 'absolute',
    top: 78,
    marginLeft: -20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riderPulse: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(231, 111, 69, 0.25)',
  },
  riderCore: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
    ...SHADOWS.card,
  },
  riderText: {
    fontSize: 16,
  },
  mapTag: {
    position: 'absolute',
    top: 12,
    left: 14,
    backgroundColor: 'rgba(31, 29, 26, 0.86)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  mapTagText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.background,
    letterSpacing: 1,
  },
  mapFooter: {
    padding: SPACING.lg,
  },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surfaceWarm,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  mapFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  stageSub: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.mutedText,
  },
  simBtn: {
    backgroundColor: COLORS.dark,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },
  simBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.subtle,
  },
  cardKicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.mutedText,
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  cardTitle: {
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  partnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  partnerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  partnerInitials: {
    fontFamily: FONTS.display,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  partnerInfo: {
    flex: 1,
  },
  partnerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  partnerName: {
    fontFamily: FONTS.display,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  ratingVal: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.text,
  },
  partnerSub: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  callBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
  },
  callBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },
  timeline: {
    gap: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 14,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 24,
  },
  stageDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.accent,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageDotDone: {
    backgroundColor: COLORS.veg,
    borderColor: COLORS.veg,
  },
  stageDotCurrent: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stageCheck: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  stageLine: {
    width: 2,
    flex: 1,
    minHeight: 28,
    backgroundColor: COLORS.border,
    marginVertical: 3,
  },
  stageLineDone: {
    backgroundColor: COLORS.veg,
  },
  timelineBody: {
    flex: 1,
    paddingBottom: 16,
  },
  timelineTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stageTitle: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14.5,
    fontWeight: '600',
    color: COLORS.mutedText,
  },
  stageTitleDone: {
    color: COLORS.text,
    fontWeight: '700',
  },
  stageTime: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.mutedText,
  },
  stageDesc: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  orderRest: {
    fontFamily: FONTS.display,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  orderMeta: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceWarm,
    marginVertical: 12,
  },
  itemLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  itemLineName: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
  },
  itemLinePrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  totalLabel: {
    fontFamily: FONTS.display,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalValue: {
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
});
