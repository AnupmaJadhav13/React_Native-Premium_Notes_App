import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import useThemeStore from '../../store/useThemeStore';
import Text from './Text';
import { getInitials } from '../../utils/formatters';
import { FONT_SIZES, FONT_WEIGHTS } from '../../constants';

const Avatar = ({ name = '', uri, size = 44, style }) => {
  const { colors } = useThemeStore();
  const initials = getInitials(name);

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[{ width: size, height: size, borderRadius: size / 2 }, style]}
      />
    );
  }

  return (
    <LinearGradient
      colors={colors.gradientPrimary}
      style={[{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' }, style]}
    >
      <Text
        style={{
          color: colors.white,
          fontSize: size * 0.38,
          fontWeight: FONT_WEIGHTS.bold,
        }}
      >
        {initials}
      </Text>
    </LinearGradient>
  );
};

export default Avatar;
