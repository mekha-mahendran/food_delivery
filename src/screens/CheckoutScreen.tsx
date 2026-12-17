import React, { useState } from 'react';
import {
  ActivityIndicator,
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
import { BackArrowIcon, LocationPinIcon } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { USER_PROFILE } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';
import { PaymentMethodType } from '../types';

export const CheckoutScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const {
    cart,
    cartTotals,
    selectedAddress,
    openLocationModal,
    placeOrder,
    goBack,
  } = useApp();

  const [contactName, setContactName] = useState(USER_PROFILE.fullName);
  const [contactPhone, setContactPhone] = useState(USER_PROFILE.phone);
  const [deliveryInstructions, setDeliveryInstructions] = useState(
    'Leave at front gate & ring the bell once.',
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('UPI');
  const [upiId, setUpiId] = useState('alex@okaxis');
  const [placing, setPlacing] = useState(false);

  const handlePlaceOrder = () => {
    if (placing || cart.length === 0) {
      return;
    }
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      placeOrder({
        paymentMethod,
        deliveryInstructions,
        contactName,
        contactPhone,
      });
    }, 900);
  };

  const paymentOptions: {
    key: PaymentMethodType;
    title: string;
    subtitle: string;
    tag: string;
  }[] = [
    {
      key: 'UPI',
      title: 'UPI Instant Pay',
      subtitle: 'GPay, PhonePe, Paytm or any UPI ID',
      tag: 'FASTEST',
    },
    {
      key: 'CARD',
      title: 'Credit / Debit Card',
      subtitle: 'Visa ···· 4821 (Simulated Checkout)',
      tag: 'SAVED',
    },
    {
      key: 'COD',
      title: 'Cash on Delivery',
      subtitle: 'Pay cleanly at your doorstep',
      tag: 'FLEXIBLE',
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: isWide ? SPACING.xl : Math.max(insets.top + 10, 18) },
      ]}
      showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        <View style={styles.header}>
          <Pressable onPress={goBack} style={styles.backBtn}>
            <BackArrowIcon size={18} color={COLORS.text} />
          </Pressable>
          <View>
            <Text style={styles.kicker}>ALMOST THERE</Text>
            <Text style={styles.title}>Checkout</Text>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Delivery Address</Text>
            <Pressable onPress={openLocationModal}>
              <Text style={styles.changeLink}>Change</Text>
            </Pressable>
          </View>
          <View style={styles.addressBox}>
            <View style={styles.pinWrap}>
              <LocationPinIcon size={17} color={COLORS.primary} />
            </View>
            <View style={styles.addressBody}>
              <Text style={styles.addrLabel}>{selectedAddress.label}</Text>
              <Text style={styles.addrLine}>{selectedAddress.street}</Text>
              <Text style={styles.addrCity}>
                {selectedAddress.city} – {selectedAddress.pincode}
              </Text>
            </View>
          </View>
        </View>

        {/* Contact Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contact Details</Text>
          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput
            value={contactName}
            onChangeText={setContactName}
            style={styles.input}
            placeholderTextColor={COLORS.mutedText}
          />
          <Text style={styles.fieldLabel}>Phone Number</Text>
          <TextInput
            value={contactPhone}
            onChangeText={setContactPhone}
            keyboardType="phone-pad"
            style={styles.input}
            placeholderTextColor={COLORS.mutedText}
          />
        </View>

        {/* Delivery Instructions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Delivery Instructions</Text>
          <TextInput
            value={deliveryInstructions}
            onChangeText={setDeliveryInstructions}
            multiline
            placeholder="Any directions for the delivery partner..."
            placeholderTextColor={COLORS.mutedText}
            style={[styles.input, styles.textArea]}
          />
        </View>

        {/* Payment Methods */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Method</Text>
          <Text style={styles.simNote}>
            Demo mode — simulated instant confirmation, no real charge.
          </Text>
          <View style={styles.paymentList}>
            {paymentOptions.map(opt => {
              const active = paymentMethod === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => setPaymentMethod(opt.key)}
                  style={[
                    styles.paymentCard,
                    active && styles.paymentCardActive,
                  ]}>
                  <View
                    style={[
                      styles.radioOuter,
                      active && styles.radioOuterActive,
                    ]}>
                    {active && <View style={styles.radioInner} />}
                  </View>
                  <View style={styles.paymentInfo}>
                    <View style={styles.paymentTitleRow}>
                      <Text style={styles.paymentTitle}>{opt.title}</Text>
                      <View style={styles.paymentTag}>
                        <Text style={styles.paymentTagText}>{opt.tag}</Text>
                      </View>
                    </View>
                    <Text style={styles.paymentSub}>{opt.subtitle}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {paymentMethod === 'UPI' && (
            <View style={styles.upiBox}>
              <Text style={styles.fieldLabel}>UPI ID</Text>
              <TextInput
                value={upiId}
                onChangeText={setUpiId}
                placeholder="yourname@upi"
                placeholderTextColor={COLORS.mutedText}
                style={styles.input}
              />
            </View>
          )}
        </View>

        {/* Order Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Order Summary ({cartTotals.itemCount} items)
          </Text>
          {cart.map(ci => (
            <View key={ci.cartItemId} style={styles.summaryItem}>
              <Text style={styles.summaryName} numberOfLines={1}>
                {ci.quantity} × {ci.dish.name}
              </Text>
              <Text style={styles.summaryPrice}>
                ₹
                {(ci.dish.price +
                  ci.selectedCustomizations.reduce((s, o) => s + o.price, 0)) *
                  ci.quantity}
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.summaryItem}>
            <Text style={styles.mutedLine}>Delivery & Taxes</Text>
            <Text style={styles.mutedLine}>
              ₹{cartTotals.deliveryFee + cartTotals.taxes}
            </Text>
          </View>
          {cartTotals.discount > 0 && (
            <View style={styles.summaryItem}>
              <Text style={styles.discountLine}>Coupon Discount</Text>
              <Text style={styles.discountLine}>−₹{cartTotals.discount}</Text>
            </View>
          )}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Payable Total</Text>
            <Text style={styles.totalAmount}>₹{cartTotals.total}</Text>
          </View>
        </View>

        <ScalePressable
          onPress={handlePlaceOrder}
          disabled={placing}
          style={[styles.placeBtn, placing && styles.placeBtnDisabled]}>
          {placing ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={COLORS.white} size="small" />
              <Text style={styles.placeBtnText}>Confirming your order...</Text>
            </View>
          ) : (
            <Text style={styles.placeBtnText}>
              Place Order · ₹{cartTotals.total}
            </Text>
          )}
        </ScalePressable>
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
    paddingBottom: 64,
  },
  inner: {
    maxWidth: 760,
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
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.subtle,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontFamily: FONTS.display,
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  changeLink: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  addressBox: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: 14,
  },
  pinWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressBody: {
    flex: 1,
  },
  addrLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  addrLine: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
    marginTop: 2,
  },
  addrCity: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  fieldLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.mutedText,
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text,
  },
  textArea: {
    minHeight: 74,
    textAlignVertical: 'top',
  },
  simNote: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: -4,
    marginBottom: 12,
  },
  paymentList: {
    gap: 10,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.background,
    borderWidth: 1.2,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 14,
  },
  paymentCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.8,
    borderColor: COLORS.mutedText,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: COLORS.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paymentTitle: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  paymentTag: {
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  paymentTagText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  paymentSub: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  upiBox: {
    marginTop: 10,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 10,
  },
  summaryName: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
  },
  summaryPrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceWarm,
    marginVertical: 10,
  },
  mutedLine: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.mutedText,
  },
  discountLine: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.veg,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: {
    fontFamily: FONTS.display,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalAmount: {
    fontFamily: FONTS.display,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
  },
  placeBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    ...SHADOWS.card,
  },
  placeBtnDisabled: {
    opacity: 0.8,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  placeBtnText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15.5,
    fontWeight: '700',
    color: COLORS.white,
  },
});
