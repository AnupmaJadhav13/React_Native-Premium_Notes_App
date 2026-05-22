import React, { useRef } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  View,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from '../ui/Text';
import { CATEGORIES, BORDER_RADIUS, SPACING, FONT_SIZES, FONT_WEIGHTS } from '../../constants';

const CategoryChip = ({ category, isActive, onPress }) => {
  const { colors } = useThemeStore();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
    onPress(category.id);
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.85}
        style={[
          styles.chip,
          {
            backgroundColor: isActive ? colors.primary : colors.surface,
            borderColor: isActive ? colors.primary : colors.border,
          },
        ]}
      >
        <Ionicons
          name={category.icon}
          size={14}
          color={isActive ? colors.white : colors.textSecondary}
          style={styles.chipIcon}
        />
        <Text
          style={[
            styles.chipText,
            {
              color: isActive ? colors.white : colors.textSecondary,
              fontWeight: isActive ? FONT_WEIGHTS.semibold : FONT_WEIGHTS.regular,
            },
          ]}
        >
          {category.label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const CategoryFilter = ({ activeCategory, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {CATEGORIES.map((cat) => (
        <CategoryChip
          key={cat.id}
          category={cat}
          isActive={activeCategory === cat.id}
          onPress={onSelect}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  chipIcon: {
    marginRight: SPACING.xs,
  },
  chipText: {
    fontSize: FONT_SIZES.sm,
  },
});

export default CategoryFilter;
