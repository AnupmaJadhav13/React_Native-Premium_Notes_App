import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from '../ui/Text';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';

const ColorPicker = ({ selectedColor, onSelect }) => {
  const { colors } = useThemeStore();

  return (
    <View style={styles.container}>
      <Text variant="label" color={colors.textMuted} style={styles.label}>
        Note Color
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {COLORS.noteColors.map((color) => (
          <TouchableOpacity
            key={color}
            onPress={() => onSelect(color)}
            style={[
              styles.swatch,
              { backgroundColor: color },
              selectedColor === color && styles.selected,
            ]}
          >
            {selectedColor === color && (
              <Ionicons name="checkmark" size={16} color="#fff" />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  label: {
    marginBottom: SPACING.sm,
  },
  row: {
    gap: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    borderWidth: 3,
    borderColor: '#fff',
    transform: [{ scale: 1.15 }],
  },
});

export default ColorPicker;
