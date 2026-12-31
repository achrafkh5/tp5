/**
 * @file src/components/UnderlineInput.js
 * @description Rounded filled text field with tracked label above and inline
 * validation message in ember below.
 */

import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, layout, radii } from '../theme/spacing';

export function UnderlineInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  autoCorrect = false,
  rightSlot = null,
  leftSlot = null,
  returnKeyType = 'next',
  onSubmitEditing,
  containerStyle,
  accessibilityLabel,
}) {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? colors.ember
    : focused
    ? colors.plasma
    : colors.steel;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.inputRow, { borderColor }]}>
        {leftSlot ? <View style={styles.leftSlot}>{leftSlot}</View> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.fog}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          selectionColor={colors.plasma}
          accessibilityLabel={accessibilityLabel || label || placeholder}
          style={styles.input}
        />
        {rightSlot ? <View style={styles.rightSlot}>{rightSlot}</View> : null}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.monoLabel,
    color: colors.fog,
    marginBottom: spacing.xxs,
    marginLeft: spacing.xxs,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.touchTarget + 4,
    backgroundColor: colors.coal,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.sm,
  },
  leftSlot: {
    marginRight: spacing.xs,
  },
  rightSlot: {
    marginLeft: spacing.xs,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.bone,
    paddingVertical: spacing.xs,
  },
  errorText: {
    ...typography.monoMeta,
    color: colors.ember,
    marginTop: spacing.xxs,
    marginLeft: spacing.xxs,
  },
});
