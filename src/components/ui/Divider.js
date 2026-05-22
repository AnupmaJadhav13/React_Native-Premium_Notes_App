import React from 'react';
import { View, StyleSheet } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import { SPACING } from '../../constants';

const Divider = ({ style, vertical = false, spacing = SPACING.lg }) => {
  const { colors } = useThemeStore();

  if (vertical) {
    return (
      <View
        style={[
          styles.vertical,
          { backgroundColor: colors.border, marginHorizontal: spacing / 2 },
          style,
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.horizontal,
        { backgroundColor: colors.border, marginVertical: spacing },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  horizontal: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
  vertical: {
    width: StyleSheet.hairlineWidth,
    height: '100%',
  },
});

export default Divider;
