import React, { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../theme/theme';
import { CustomizationOption } from '../types';
import { ScalePressable } from './AnimatedUI';
import { HeartIcon, StarIcon, VegBadge } from './Icons';

export const DishDetailModal: React.FC = () => {
  const {
    selectedDish,
    closeDishModal,
    addToCart,
    isDishFavourite,
    toggleFavouriteDish,
  } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [instructions, setInstructions] = useState('');

  useEffect(() => {
    if (selectedDish) {
      setQuantity(1);
      setSelectedIds([]);
      setInstructions('');
    }
  }, [selectedDish]);

  if (!selectedDish) {
    return null;
  }

  const isFav = isDishFavourite(selectedDish.id);

  const toggleAddon = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id],
    );
  };

  const chosenOptions: CustomizationOption[] =
    selectedDish.customizations.filter(opt => selectedIds.includes(opt.id));
  const addonsSum = chosenOptions.reduce((sum, opt) => sum + opt.price, 0);
  const unitPrice = selectedDish.price + addonsSum;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    addToCart(selectedDish, quantity, chosenOptions, instructions);
    closeDishModal();
  };

  return (
    <Modal
      visible={Boolean(selectedDish)}
      transparent
      animationType="slide"
      onRequestClose={closeDishModal}>
      <Pressable style={styles.backdrop} onPress={closeDishModal}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Large Food Photo */}
            <View style={styles.imageWrap}>
              <Image
                source={{ uri: selectedDish.image }}
                style={styles.image}
                resizeMode="cover"
              />
              <View style={styles.imageActions}>
                <Pressable onPress={closeDishModal} style={styles.circleBtn}>
                  <Text style={styles.closeText}>✕</Text>
                </Pressable>
                <Pressable
                  onPress={() => toggleFavouriteDish(selectedDish.id)}
                  style={styles.circleBtn}>
                  <HeartIcon size={18} color={COLORS.primary} filled={isFav} />
                </Pressable>
              </View>
            </View>

            <View style={styles.body}>
              <View style={styles.metaRow}>
                <VegBadge isVeg={selectedDish.isVeg} size={14} />
                <Text style={styles.restaurant}>{selectedDish.restaurantName}</Text>
                <View style={styles.ratingPill}>
                  <StarIcon size={11} color={COLORS.secondary} />
                  <Text style={styles.ratingVal}>
                    {selectedDish.rating.toFixed(1)}
                  </Text>
                </View>
              </View>

              <Text style={styles.name}>{selectedDish.name}</Text>
              <Text style={styles.desc}>{selectedDish.description}</Text>

              <View style={styles.priceMeta}>
                <Text style={styles.basePrice}>₹{selectedDish.price}</Text>
                <Text style={styles.prepMeta}>
                  {selectedDish.prepTime}
                  {selectedDish.calories ? ` · ${selectedDish.calories}` : ''}
                </Text>
              </View>

              {/* Customization Options */}
              {selectedDish.customizations.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Customizations & Add-ons</Text>
                  <Text style={styles.sectionSub}>
                    Select any extras to elevate your dish
                  </Text>
                  <View style={styles.addonsList}>
                    {selectedDish.customizations.map(opt => {
                      const checked = selectedIds.includes(opt.id);
                      return (
                        <Pressable
                          key={opt.id}
                          onPress={() => toggleAddon(opt.id)}
                          style={[
                            styles.addonRow,
                            checked && styles.addonRowActive,
                          ]}>
                          <View style={styles.addonLeft}>
                            <View
                              style={[
                                styles.checkbox,
                                checked && styles.checkboxChecked,
                              ]}>
                              {checked && <Text style={styles.checkmark}>✓</Text>}
                            </View>
                            <Text style={styles.addonName}>{opt.name}</Text>
                          </View>
                          <Text style={styles.addonPrice}>+₹{opt.price}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              )}

              {/* Special Instructions */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Special Instructions</Text>
                <TextInput
                  value={instructions}
                  onChangeText={setInstructions}
                  placeholder="E.g. Less spicy, extra napkins, no onions..."
                  placeholderTextColor={COLORS.mutedText}
                  multiline
                  style={styles.notesInput}
                />
              </View>
            </View>
          </ScrollView>

          {/* Sticky Bottom CTA */}
          <View style={styles.footer}>
            <View style={styles.qtyControl}>
              <Pressable
                onPress={() => setQuantity(q => Math.max(1, q - 1))}
                style={styles.qtyBtn}>
                <Text style={styles.qtyBtnText}>−</Text>
              </Pressable>
              <Text style={styles.qtyVal}>{quantity}</Text>
              <Pressable
                onPress={() => setQuantity(q => q + 1)}
                style={styles.qtyBtn}>
                <Text style={styles.qtyBtnText}>+</Text>
              </Pressable>
            </View>

            <ScalePressable onPress={handleAdd} style={styles.addCta}>
              <Text style={styles.addCtaText}>Add to Cart · ₹{totalPrice}</Text>
            </ScalePressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    maxHeight: '90%',
    overflow: 'hidden',
    ...SHADOWS.floating,
  },
  imageWrap: {
    height: 235,
    width: '100%',
    position: 'relative',
    backgroundColor: COLORS.surfaceWarm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageActions: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.94)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.subtle,
  },
  closeText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  body: {
    padding: SPACING.xl,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  restaurant: {
    flex: 1,
    fontFamily: FONTS.bodyMedium,
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.secondarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  ratingVal: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  name: {
    fontFamily: FONTS.display,
    fontSize: 25,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 8,
  },
  desc: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.mutedText,
    lineHeight: 20,
    marginTop: 6,
  },
  priceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  basePrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  prepMeta: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.mutedText,
  },
  section: {
    marginTop: SPACING.lg,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  sectionSub: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
    marginBottom: 10,
  },
  addonsList: {
    gap: 8,
  },
  addonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  addonRowActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  addonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.mutedText,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  addonName: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  addonPrice: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  notesInput: {
    marginTop: 8,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 12,
    minHeight: 72,
    fontSize: 13.5,
    color: COLORS.text,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.xl,
    paddingVertical: 14,
    paddingBottom: 24,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceWarm,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 8,
    height: 48,
    gap: 12,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 20,
  },
  qtyVal: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    minWidth: 18,
    textAlign: 'center',
  },
  addCta: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.subtle,
  },
  addCtaText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.white,
  },
});
