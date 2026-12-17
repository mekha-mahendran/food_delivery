import React, { useState } from 'react';
import {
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
import { Address } from '../types';
import { LocationPinIcon } from './Icons';

export const LocationModal: React.FC = () => {
  const {
    locationModalOpen,
    closeLocationModal,
    addresses,
    selectedAddress,
    selectAddress,
    addAddress,
  } = useApp();

  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState<Address['label']>('Home');
  const [title, setTitle] = useState('');
  const [street, setStreet] = useState('');

  const handleSave = () => {
    if (!street.trim()) {
      return;
    }
    addAddress({
      label,
      title: title.trim() || `${label}, Tiruppur`,
      street: street.trim(),
      city: 'Tiruppur, Tamil Nadu',
      pincode: '641602',
      phone: '+91 98422 41209',
    });
    setTitle('');
    setStreet('');
    setAdding(false);
    closeLocationModal();
  };

  return (
    <Modal
      visible={locationModalOpen}
      transparent
      animationType="slide"
      onRequestClose={closeLocationModal}>
      <Pressable style={styles.backdrop} onPress={closeLocationModal}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View>
              <Text style={styles.kicker}>DELIVERING TO</Text>
              <Text style={styles.heading}>Choose location</Text>
            </View>
            <Pressable onPress={closeLocationModal} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {addresses.map(addr => {
              const active = addr.id === selectedAddress.id;
              return (
                <Pressable
                  key={addr.id}
                  onPress={() => selectAddress(addr.id)}
                  style={[styles.addrCard, active && styles.addrCardActive]}>
                  <View style={styles.pinCircle}>
                    <LocationPinIcon
                      size={16}
                      color={active ? COLORS.primary : COLORS.text}
                    />
                  </View>
                  <View style={styles.addrBody}>
                    <View style={styles.addrTitleRow}>
                      <Text style={styles.addrLabel}>{addr.label}</Text>
                      {active && (
                        <View style={styles.activeTag}>
                          <Text style={styles.activeTagText}>Selected</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.addrStreet}>{addr.street}</Text>
                    <Text style={styles.addrCity}>
                      {addr.city} – {addr.pincode}
                    </Text>
                  </View>
                </Pressable>
              );
            })}

            {!adding ? (
              <Pressable onPress={() => setAdding(true)} style={styles.addTrigger}>
                <Text style={styles.addTriggerText}>+ Add a new delivery address</Text>
              </Pressable>
            ) : (
              <View style={styles.formBox}>
                <Text style={styles.formHeading}>New address</Text>
                <View style={styles.labelRow}>
                  {(['Home', 'Work', 'Other'] as const).map(item => (
                    <Pressable
                      key={item}
                      onPress={() => setLabel(item)}
                      style={[
                        styles.labelPill,
                        label === item && styles.labelPillActive,
                      ]}>
                      <Text
                        style={[
                          styles.labelPillText,
                          label === item && styles.labelPillTextActive,
                        ]}>
                        {item}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Area name (e.g. Kumaran Nagar)"
                  placeholderTextColor={COLORS.mutedText}
                  style={styles.input}
                />
                <TextInput
                  value={street}
                  onChangeText={setStreet}
                  placeholder="House no., street & landmark"
                  placeholderTextColor={COLORS.mutedText}
                  style={styles.input}
                />
                <View style={styles.formActions}>
                  <Pressable
                    onPress={() => setAdding(false)}
                    style={styles.cancelBtn}>
                    <Text style={styles.cancelText}>Cancel</Text>
                  </Pressable>
                  <Pressable onPress={handleSave} style={styles.saveBtn}>
                    <Text style={styles.saveText}>Save Address</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </ScrollView>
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
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxl,
    maxHeight: '82%',
    ...SHADOWS.floating,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.accent,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  kicker: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.mutedText,
    letterSpacing: 1.2,
  },
  heading: {
    fontFamily: FONTS.display,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surfaceWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '600',
  },
  list: {
    maxHeight: 420,
  },
  addrCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1.2,
    borderColor: COLORS.border,
  },
  addrCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  pinCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addrBody: {
    flex: 1,
  },
  addrTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addrLabel: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  activeTag: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  activeTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.white,
  },
  addrStreet: {
    fontFamily: FONTS.body,
    fontSize: 13.5,
    color: COLORS.text,
    marginTop: 4,
  },
  addrCity: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: COLORS.mutedText,
    marginTop: 2,
  },
  addTrigger: {
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  addTriggerText: {
    fontFamily: FONTS.bodyMedium,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  formBox: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  formHeading: {
    fontFamily: FONTS.display,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  labelRow: {
    flexDirection: 'row',
    gap: 8,
  },
  labelPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceWarm,
  },
  labelPillActive: {
    backgroundColor: COLORS.dark,
  },
  labelPillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  labelPillTextActive: {
    color: COLORS.white,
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
  formActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 4,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceWarm,
  },
  cancelText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.text,
  },
  saveBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
  },
  saveText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.white,
  },
});
