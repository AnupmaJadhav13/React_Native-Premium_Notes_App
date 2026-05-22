import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from './Text';
import { BORDER_RADIUS, SPACING, SHADOWS, FONT_SIZES, FONT_WEIGHTS } from '../../constants';

/**
 * Button component.
 * Variants: primary | secondary | outline | ghost | danger
 */
const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const { colors } = useThemeStore();

  const isDisabled = disabled || loading;

  const sizeStyles = {
    sm: { paddingVertical: SPACING.sm, paddingHorizontal: SPACING.lg, borderRadius: BORDER_RADIUS.md },
    md: { paddingVertical: SPACING.md + 2, paddingHorizontal: SPACING.xl, borderRadius: BORDER_RADIUS.lg },
    lg: { paddingVertical: SPACING.lg, paddingHorizontal: SPACING.xxl, borderRadius: BORDER_RADIUS.xl },
  };

  const textSizes = { sm: FONT_SIZES.sm, md: FONT_SIZES.md, lg: FONT_SIZES.lg };

  const renderContent = (textColor) => (
    <View style={styles.content}>
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons name={icon} size={textSizes[size] + 2} color={textColor} style={styles.iconLeft} />
          )}
          {title && (
            <Text
              style={[
                { fontSize: textSizes[size], fontWeight: FONT_WEIGHTS.semibold, color: textColor },
                textStyle,
              ]}
            >
              {title}
            </Text>
          )}
          {icon && iconPosition === 'right' && (
            <Ionicons name={icon} size={textSizes[size] + 2} color={textColor} style={styles.iconRight} />
          )}
        </>
      )}
    </View>
  );

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.85}
        style={[fullWidth && styles.fullWidth, style]}
      >
        <LinearGradient
          colors={isDisabled ? ['#555', '#444'] : colors.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[sizeStyles[size], styles.gradient, SHADOWS.md]}
        >
          {renderContent(colors.white)}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const variantMap = {
    secondary: {
      bg: colors.surface,
      border: colors.border,
      text: colors.textPrimary,
      borderWidth: 1,
    },
    outline: {
      bg: colors.transparent,
      border: colors.primary,
      text: colors.primary,
      borderWidth: 1.5,
    },
    ghost: {
      bg: colors.transparent,
      border: colors.transparent,
      text: colors.primary,
      borderWidth: 0,
    },
    danger: {
      bg: colors.error + '20',
      border: colors.error,
      text: colors.error,
      borderWidth: 1,
    },
  };

  const v = variantMap[variant] || variantMap.secondary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[
        sizeStyles[size],
        {
          backgroundColor: isDisabled ? colors.border : v.bg,
          borderColor: v.border,
          borderWidth: v.borderWidth,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {renderContent(isDisabled ? colors.textMuted : v.text)}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradient: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeft: { marginRight: SPACING.sm },
  iconRight: { marginLeft: SPACING.sm },
  fullWidth: { width: '100%' },
});

export default Button;
