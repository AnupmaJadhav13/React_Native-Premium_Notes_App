import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import { BORDER_RADIUS, SHADOWS } from '../../constants';

/**
 * Circular icon button.
 */
const IconButton = ({
  name,
  size = 22,
  color,
  onPress,
  bg,
  style,
  shadow = false,
  disabled = false,
}) => {
  const { colors } = useThemeStore();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.btn,
        {
          backgroundColor: bg || colors.surface,
          width: size + 20,
          height: size + 20,
          borderRadius: (size + 20) / 2,
        },
        shadow && SHADOWS.sm,
        style,
      ]}
    >
      <Ionicons name={name} size={size} color={color || colors.textSecondary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default IconButton;
