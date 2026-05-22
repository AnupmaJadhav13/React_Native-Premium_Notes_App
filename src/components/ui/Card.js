import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import { BORDER_RADIUS, SHADOWS, SPACING } from '../../constants';

/**
 * Reusable Card container with optional press handler.
 */
const Card = ({
  children,
  onPress,
  style,
  padding = SPACING.lg,
  shadow = 'md',
  borderColor,
  borderWidth = 0,
}) => {
  const { colors } = useThemeStore();

  const cardStyle = [
    styles.card,
    {
      backgroundColor: colors.card,
      padding,
      borderColor: borderColor || colors.border,
      borderWidth,
    },
    SHADOWS[shadow] || SHADOWS.md,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={cardStyle}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
  },
});

export default Card;
