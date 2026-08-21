import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, Platform } from 'react-native';
import { createPortal } from 'react-dom';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, fontSize, fontWeight, radius } from '@/constants';

interface RegionSelectFieldProps {
  label: string;
  placeholder: string;
  value: string | null;
  options: string[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function RegionSelectField({
  label,
  placeholder,
  value,
  options,
  onChange,
  disabled,
}: RegionSelectFieldProps) {
  const [visible, setVisible] = useState(false);

  const sheetContent = (
    <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={() => setVisible(false)}>
      <View style={styles.sheet}>
        <Text style={styles.sheetTitle}>{label} 선택</Text>
        <FlatList
          data={options}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.option}
              onPress={() => {
                onChange(item);
                setVisible(false);
              }}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          )}
          style={styles.optionList}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={[styles.field, disabled && styles.fieldDisabled]}
        onPress={() => setVisible(true)}
        activeOpacity={0.7}
        disabled={disabled}
      >
        <Text style={value ? styles.valueText : styles.placeholderText}>
          {value ?? placeholder}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.text.secondary} />
      </TouchableOpacity>

      {visible &&
        (Platform.OS === 'web'
          ? // 웹에서는 RN Modal이 document.body로 포털되어 앱 폭 컨테이너를 벗어나므로,
            // app/_layout.tsx가 마련해둔 web-modal-root(앱 폭 컨테이너 내부)로 직접 포털한다.
            (() => {
              const portalTarget = document.getElementById('web-modal-root');
              return portalTarget ? createPortal(sheetContent, portalTarget) : null;
            })()
          : (
              <Modal visible={visible} transparent animationType="slide">
                {sheetContent}
              </Modal>
            ))}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border.muted,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  fieldDisabled: {
    backgroundColor: colors.bg.muted,
  },
  valueText: {
    fontSize: fontSize.md,
    color: colors.text.primary,
  },
  placeholderText: {
    fontSize: fontSize.md,
    color: colors.text.disabled,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.bg.base,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    maxHeight: '70%',
  },
  sheetTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  optionList: {
    marginBottom: spacing.lg,
  },
  option: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  optionText: {
    fontSize: fontSize.md,
    color: colors.text.primary,
  },
});
