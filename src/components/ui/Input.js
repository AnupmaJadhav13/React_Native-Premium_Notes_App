import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from './Text';
import { BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../../constants';

/**
 * Animated floating-label Input component.
 */
const Input = ({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  secureTextEntry,
  keyboardType,
  autoCapitalize = 'none',
  autoCorrect = false,
  multiline = false,
  numberOfLines,
  icon,
  error,
  style,
  inputStyle,
  editable = true,
  returnKeyType,
  onSubmitEditing,
  blurOnSubmit,
  maxLength,
}) => {
  const { colors } = useThemeStore();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const focusAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (!value) {
      Animated.timing(focusAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
    onBlur?.(e);
  };

  const borderColor = error
    ? colors.error
    : isFocused
    ? colors.primary
    : colors.border;

  const labelColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.textMuted, isFocused ? colors.primary : colors.textSecondary],
  });

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: colors.surface,
            borderColor,
            borderWidth: isFocused ? 1.5 : 1,
          },
          !error && isFocused && { ...SHADOWS.sm },
        ]}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={isFocused ? colors.primary : colors.textMuted}
            style={styles.leftIcon}
          />
        )}

        <View style={styles.inputContainer}>
          {label && (
            <Animated.Text
              style={[
                styles.label,
                {
                  color: labelColor,
                  fontSize: focusAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [FONT_SIZES.md, FONT_SIZES.xs],
                  }),
                  top: focusAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [multiline ? 14 : 14, 6],
                  }),
                },
              ]}
            >
              {label}
            </Animated.Text>
          )}
          <TextInput
            value={value}
            onChangeText={onChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={!label ? placeholder : undefined}
            placeholderTextColor={colors.textMuted}
            secureTextEntry={secureTextEntry && !showPassword}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoCorrect={autoCorrect}
            multiline={multiline}
            numberOfLines={numberOfLines}
            editable={editable}
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
            blurOnSubmit={blurOnSubmit}
            maxLength={maxLength}
            style={[
              styles.input,
              {
                color: colors.textPrimary,
                paddingTop: label ? 20 : 0,
                height: multiline ? undefined : 52,
                minHeight: multiline ? 100 : undefined,
                textAlignVertical: multiline ? 'top' : 'center',
              },
              inputStyle,
            ]}
          />
        </View>

        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.rightIcon}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>

      {error && (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={13} color={colors.error} />
          <Text variant="caption" color={colors.error} style={styles.errorText}>
            {error}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  leftIcon: {
    paddingLeft: SPACING.lg,
  },
  inputContainer: {
    flex: 1,
    position: 'relative',
    paddingHorizontal: SPACING.lg,
  },
  label: {
    position: 'absolute',
    left: SPACING.lg,
    fontWeight: '500',
  },
  input: {
    fontSize: FONT_SIZES.md,
    paddingVertical: 0,
  },
  rightIcon: {
    paddingRight: SPACING.lg,
    paddingLeft: SPACING.sm,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    marginLeft: SPACING.sm,
    gap: 4,
  },
  errorText: {
    marginLeft: 2,
  },
});

export default Input;
