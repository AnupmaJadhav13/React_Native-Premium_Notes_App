import React from 'react';
import { View, StyleSheet } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import Text from './Text';
import { BORDER_RADIUS, SPACING } from '../../constants';

/**
 * Small badge/chip component for tags and categories.
 */
const Badge = ({ label, color, textColor, size = 'sm', style }) => {
  const { colors } = useThemeStore();

  const bg = color || colors.primary + '25';
  const fg = textColor || colors.primary;

  const sizeStyle = size === 'xs'
    ? { paddingHorizontal: SPACING.sm, paddingVertical: 2 }
    : { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs };

  return (
    <View style={[styles.badge, sizeStyle, { backgroundColor: bg }, style]}>
      <Text
        variant={size === 'xs' ? 'caption' : 'bodySmall'}
        color={fg}
        style={styles.text}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: BORDER_RADIUS.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
  },
});

export default Badge;
