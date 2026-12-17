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
import { BackArrowIcon } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { OFFERS } from '../data/demoData';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';

export const OffersScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const { goBack, applyCouponCode, openCart, cartTotals, showToast } = useApp();

  const handleUseOffer = (code: string) => {
    if (cartTotals.itemCount === 0) {
      showToast(`Code ${code} copied — add items to cart to apply!`);
      return;
    }
    const res = applyCouponCode(code);
    if (res.ok) {
      openCart();
    } else {
      showToast(res.message);
    }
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
        <View style={styles.topRow}>
          <Pressable onPress={goBack} style={styles.backBtn}>
            <BackArrowIcon size={18} color={COLORS.text} />
          </Pressable>
          <View>
            <Text style={styles.kicker}>EXCLUSIVE PRIVILEGES</Text>
            <Text style={styles.title}>Curated Offers</Text>
          </View>
        </View>

        <View style={isWide ? styles.gridWide : styles.gridStack}>
          {OFFERS.map(offer => (
            <ScalePressable
              key={offer.id}
              onPress={() => handleUseOffer(offer.code)}
              style={[styles.card, isWide && styles.cardWide]}>
              <Image
                source={{ uri: offer.image }}
                style={styles.image}
                resizeMode="cover"
              />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{offer.badge}</Text>
              </View>
              <View style={styles.body}>
                <Text style={styles.rest}>{offer.restaurantName}</Text>
                <Text style={styles.offerTitle}>{offer.title}</Text>
                <Text style={styles.subtitle}>{offer.subtitle}</Text>
                <View style={styles.footer}>
                  <View style={styles.codePill}>
                    <Text style={styles.codeText}>{offer.code}</Text>
                  </View>
                  <Text style={styles.valid}>{offer.validUntil}</Text>
                </View>
              </View>
            </ScalePressable>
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
    paddingBottom: 120,
  },
  inner: {
    maxWidth: 1080,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  topRow: {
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
  gridStack: {
    gap: 16,
  },
  gridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative',
    ...SHADOWS.card,
  },
  cardWide: {
    width: '48.5%',
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.surfaceWarm,
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: COLORS.dark,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  badgeText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.secondary,
    letterSpacing: 0.8,
  },
  body: {
    padding: SPACING.lg,
  },
  rest: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 11.5,
    color: COLORS.primary,
    fontWeight: '600',
  },
  offerTitle: {
    fontFamily: FONTS.display,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 3,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.mutedText,
    lineHeight: 18,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceWarm,
  },
  codePill: {
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
  },
  codeText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  valid: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
  },
});
