import React from 'react';
import { Text as RNText, StyleSheet } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import { FONT_SIZES, FONT_WEIGHTS, LINE_HEIGHTS } from '../../constants';

/**
 * Themed Text component with preset variants.
 * Variants: display | h1 | h2 | h3 | body | bodySmall | caption | label
 */
const Text = ({
  variant = 'body',
  color,
  align,
  weight,
  style,
  children,
  numberOfLines,
  ...props
}) => {
  const { colors } = useThemeStore();

  const variantStyle = styles[variant] || styles.body;
  const textColor = color || colors.textPrimary;

  return (
    <RNText
      style={[
        variantStyle,
        { color: textColor },
        align && { textAlign: align },
        weight && { fontWeight: FONT_WEIGHTS[weight] || weight },
        style,
      ]}
      numberOfLines={numberOfLines}
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  display: {
    fontSize: FONT_SIZES.display,
    fontWeight: FONT_WEIGHTS.extrabold,
    lineHeight: LINE_HEIGHTS.display,
    letterSpacing: -1,
  },
  h1: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: LINE_HEIGHTS.xxxl,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    lineHeight: LINE_HEIGHTS.xxl,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: LINE_HEIGHTS.xl,
  },
  body: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.md,
  },
  bodySmall: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.sm,
  },
  caption: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.xs,
    letterSpacing: 0.2,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.semibold,
    lineHeight: LINE_HEIGHTS.sm,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
});

export default Text;
