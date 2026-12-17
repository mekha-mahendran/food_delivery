import React, { useState } from 'react';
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
import { ScalePressable } from '../components/AnimatedUI';
import { BackArrowIcon, VegBadge } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { COUPONS } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

export const CartScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const {
    cart,
    cartTotals,
    appliedCoupon,
    updateCartQuantity,
    removeCartItem,
    applyCouponCode,
    removeCoupon,
    openCheckout,
    goBack,
    goToTab,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const handleApply = (codeToUse?: string) => {
    const code = codeToUse ?? couponInput;
    const res = applyCouponCode(code);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      setCouponInput('');
    }
  };

  return (
    <View style={styles.root}>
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
            <View>
              <Text style={styles.kicker}>YOUR BAG</Text>
              <Text style={styles.title}>Shopping Cart</Text>
            </View>
          </View>

          {cart.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Your bag is empty</Text>
              <Text style={styles.emptySub}>
                Explore curated Tiruppur kitchens and add dishes you are craving.
              </Text>
              <ScalePressable
                onPress={() => goToTab('Explore')}
                style={styles.emptyCta}>
                <Text style={styles.emptyCtaText}>Explore Menu</Text>
              </ScalePressable>
            </View>
          ) : (
            <View style={isWide ? styles.wideCols : undefined}>
              {/* Items List */}
              <View style={isWide ? styles.leftCol : undefined}>
                <View style={styles.card}>
                  <Text style={styles.cardHeading}>
                    Order Items ({cartTotals.itemCount})
                  </Text>
                  {cart.map((item, idx) => {
                    const addonsPrice = item.selectedCustomizations.reduce(
                      (s, o) => s + o.price,
                      0,
                    );
                    const lineTotal =
                      (item.dish.price + addonsPrice) * item.quantity;

                    return (
                      <View
                        key={item.cartItemId}
                        style={[
                          styles.itemRow,
                          idx > 0 && styles.itemRowBorder,
                        ]}>
                        <Image
                          source={{ uri: item.dish.image }}
                          style={styles.itemImg}
                        />
                        <View style={styles.itemInfo}>
                          <View style={styles.itemTitleRow}>
                            <VegBadge isVeg={item.dish.isVeg} size={13} />
                            <Text style={styles.itemName} numberOfLines={1}>
                              {item.dish.name}
                            </Text>
                          </View>
                          <Text style={styles.itemRest}>
                            {item.dish.restaurantName}
                          </Text>
                          {item.selectedCustomizations.length > 0 && (
                            <Text style={styles.itemCustom}>
                              +{' '}
                              {item.selectedCustomizations
                                .map(c => `${c.name} (₹${c.price})`)
                                .join(', ')}
                            </Text>
                          )}
                          {item.specialInstructions ? (
                            <Text style={styles.itemNotes}>
                              Note: "{item.specialInstructions}"
                            </Text>
                          ) : null}

                          <View style={styles.itemActions}>
                            <Text style={styles.itemPrice}>₹{lineTotal}</Text>
                            <View style={styles.itemControls}>
                              <View style={styles.stepper}>
                                <Pressable
                                  onPress={() =>
                                    updateCartQuantity(item.cartItemId, -1)
                                  }
                                  style={styles.stepBtn}>
                                  <Text style={styles.stepBtnText}>−</Text>
                                </Pressable>
                                <Text style={styles.stepVal}>
                                  {item.quantity}
                                </Text>
                                <Pressable
                                  onPress={() =>
                                    updateCartQuantity(item.cartItemId, 1)
                                  }
                                  style={styles.stepBtn}>
                                  <Text style={styles.stepBtnText}>+</Text>
                                </Pressable>
                              </View>
                              <Pressable
                                onPress={() => removeCartItem(item.cartItemId)}
                                hitSlop={8}>
                                <Text style={styles.removeText}>Remove</Text>
                              </Pressable>
                            </View>
                          </View>
                        </View>
                      </View>
                    );
                  })}
                </View>

                {/* Coupon Section */}
                <View style={styles.card}>
                  <Text style={styles.cardHeading}>Apply Coupon</Text>
                  <View style={styles.couponInputRow}>
                    <TextInput
                      value={couponInput}
                      onChangeText={setCouponInput}
                      placeholder="Enter code (e.g. CRAVE20)"
                      placeholderTextColor={COLORS.mutedText}
                      autoCapitalize="characters"
                      style={styles.couponInput}
                    />
                    <Pressable
                      onPress={() => handleApply()}
                      style={styles.applyBtn}>
                      <Text style={styles.applyBtnText}>Apply</Text>
                    </Pressable>
                  </View>

                  {couponMsg && (
                    <Text
                      style={[
                        styles.couponMsg,
                        couponMsg.ok ? styles.couponOk : styles.couponErr,
                      ]}>
                      {couponMsg.text}
                    </Text>
                  )}

                  {appliedCoupon && (
                    <View style={styles.appliedPill}>
                      <View>
                        <Text style={styles.appliedCode}>
                          {appliedCoupon.code} applied
                        </Text>
                        <Text style={styles.appliedDesc}>
                          Saving ₹{cartTotals.discount} on this order
                        </Text>
                      </View>
                      <Pressable onPress={removeCoupon}>
                        <Text style={styles.removeCouponText}>Remove</Text>
                      </Pressable>
                    </View>
                  )}

                  <Text style={styles.availableLabel}>Available coupons</Text>
                  <View style={styles.couponList}>
                    {COUPONS.map(c => (
                      <Pressable
                        key={c.code}
                        onPress={() => handleApply(c.code)}
                        style={styles.couponChip}>
                        <View style={styles.couponChipTop}>
                          <Text style={styles.couponChipCode}>{c.code}</Text>
                          <Text style={styles.couponChipTap}>Tap to apply</Text>
                        </View>
                        <Text style={styles.couponChipDesc}>
                          {c.description}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>

              {/* Bill Summary */}
              <View style={isWide ? styles.rightCol : undefined}>
                <View style={styles.card}>
                  <Text style={styles.cardHeading}>Order Summary</Text>
                  <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Subtotal</Text>
                    <Text style={styles.billValue}>₹{cartTotals.subtotal}</Text>
                  </View>
                  <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Delivery Fee</Text>
                    <Text style={styles.billValue}>
                      {cartTotals.deliveryFee === 0
                        ? 'FREE'
                        : `₹${cartTotals.deliveryFee}`}
                    </Text>
                  </View>
                  <View style={styles.billRow}>
                    <Text style={styles.billLabel}>Taxes & GST (5%)</Text>
                    <Text style={styles.billValue}>₹{cartTotals.taxes}</Text>
                  </View>
                  {cartTotals.discount > 0 && (
                    <View style={styles.billRow}>
                      <Text style={[styles.billLabel, styles.discountText]}>
                        Coupon Discount
                      </Text>
                      <Text style={[styles.billValue, styles.discountText]}>
                        −₹{cartTotals.discount}
                      </Text>
                    </View>
                  )}
                  <View style={styles.billDivider} />
                  <View style={styles.billRow}>
                    <Text style={styles.totalLabel}>Total Amount</Text>
                    <Text style={styles.totalValue}>₹{cartTotals.total}</Text>
                  </View>

                  <ScalePressable
                    onPress={openCheckout}
                    style={styles.checkoutBtn}>
                    <Text style={styles.checkoutBtnText}>
                      Proceed to Checkout · ₹{cartTotals.total}
                    </Text>
                  </ScalePressable>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 60,
  },
  inner: {
    maxWidth: 1080,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: SPACING.xl,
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
  kicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1.3,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 27,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: 36,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  emptyTitle: {
    fontFamily: FONTS.display,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptySub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.mutedText,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 300,
    lineHeight: 20,
  },
  emptyCta: {
    marginTop: 20,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: RADIUS.pill,
  },
  emptyCtaText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  wideCols: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'flex-start',
  },
  leftCol: {
    flex: 1.4,
  },
  rightCol: {
    flex: 1,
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
  cardHeading: {
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  itemRow: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
  },
  itemRowBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
  },
  itemImg: {
    width: 74,
    height: 74,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceWarm,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  itemName: {
    flex: 1,
    fontFamily: FONTS.display,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  itemRest: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  itemCustom: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.primary,
    marginTop: 4,
  },
  itemNotes: {
    fontFamily: FONTS.body,
    fontSize: 11.5,
    color: COLORS.mutedText,
    fontStyle: 'italic',
    marginTop: 2,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  itemPrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  itemControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 8,
    height: 32,
    gap: 10,
  },
  stepBtn: {
    paddingHorizontal: 3,
  },
  stepBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  stepVal: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  removeText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.danger,
  },
  couponInputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  couponInput: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    height: 44,
    fontSize: 13.5,
    color: COLORS.text,
  },
  applyBtn: {
    backgroundColor: COLORS.dark,
    paddingHorizontal: 18,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  couponMsg: {
    fontSize: 12.5,
    marginTop: 8,
    fontWeight: '600',
  },
  couponOk: {
    color: COLORS.success,
  },
  couponErr: {
    color: COLORS.danger,
  },
  appliedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.vegSoft,
    borderRadius: RADIUS.md,
    padding: 12,
    marginTop: 12,
  },
  appliedCode: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.veg,
  },
  appliedDesc: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.text,
    marginTop: 2,
  },
  removeCouponText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.danger,
  },
  availableLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.mutedText,
    marginTop: 14,
    marginBottom: 8,
  },
  couponList: {
    gap: 8,
  },
  couponChip: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.accent,
    borderRadius: RADIUS.md,
    padding: 11,
  },
  couponChipTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  couponChipCode: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.6,
  },
  couponChipTap: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  couponChipDesc: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 3,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  billLabel: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.mutedText,
  },
  billValue: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  discountText: {
    color: COLORS.veg,
    fontWeight: '700',
  },
  billDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  totalLabel: {
    fontFamily: FONTS.display,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalValue: {
    fontFamily: FONTS.display,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
  },
  checkoutBtn: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    ...SHADOWS.card,
  },
  checkoutBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
});
