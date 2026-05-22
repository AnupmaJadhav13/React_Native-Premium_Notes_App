import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import { BORDER_RADIUS, SPACING } from '../../constants';

/**
 * Shimmer skeleton loader for notes grid.
 */
const SkeletonBox = ({ width, height, borderRadius = BORDER_RADIUS.md, style }) => {
  const { colors } = useThemeStore();
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [shimmer]);

  const opacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.7] });

  return (
    <Animated.View
      style={[
        { width, height, borderRadius, backgroundColor: colors.border, opacity },
        style,
      ]}
    />
  );
};

export const NoteCardSkeleton = () => {
  const { colors } = useThemeStore();
  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <SkeletonBox width="60%" height={16} style={{ marginBottom: SPACING.sm }} />
      <SkeletonBox width="100%" height={10} style={{ marginBottom: SPACING.xs }} />
      <SkeletonBox width="80%" height={10} style={{ marginBottom: SPACING.lg }} />
      <SkeletonBox width={60} height={22} borderRadius={BORDER_RADIUS.full} />
    </View>
  );
};

export const SkeletonGrid = ({ count = 6 }) => (
  <View style={styles.grid}>
    {Array.from({ length: count }).map((_, i) => (
      <View key={i} style={styles.gridItem}>
        <NoteCardSkeleton />
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    minHeight: 120,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  gridItem: {
    width: '47%',
  },
});

export default SkeletonBox;
