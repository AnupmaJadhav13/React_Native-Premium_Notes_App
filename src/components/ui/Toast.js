import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useToastStore from '../../store/useToastStore';
import useThemeStore from '../../store/useThemeStore';
import Text from './Text';
import { BORDER_RADIUS, SPACING, SHADOWS, COLORS } from '../../constants';

const TOAST_ICONS = {
  success: { name: 'checkmark-circle', color: COLORS.success },
  error: { name: 'close-circle', color: COLORS.error },
  warning: { name: 'warning', color: COLORS.warning },
  info: { name: 'information-circle', color: COLORS.info },
};

const ToastItem = ({ toast }) => {
  const { colors } = useThemeStore();
  const slideAnim = useRef(new Animated.Value(-100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const { removeToast } = useToastStore();

  const icon = TOAST_ICONS[toast.type] || TOAST_ICONS.info;

  useEffect(() => {
    // Slide in
    Animated.parallel([
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 80, friction: 10 }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();

    // Slide out before removal
    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: -100, duration: 250, useNativeDriver: true }),
        Animated.timing(opacityAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    }, toast.duration - 300);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          backgroundColor: colors.surface,
          borderLeftColor: icon.color,
          transform: [{ translateY: slideAnim }],
          opacity: opacityAnim,
        },
        SHADOWS.lg,
      ]}
    >
      <Ionicons name={icon.name} size={20} color={icon.color} />
      <Text variant="bodySmall" style={styles.message} color={colors.textPrimary}>
        {toast.message}
      </Text>
    </Animated.View>
  );
};

const ToastContainer = () => {
  const { toasts } = useToastStore();
  const insets = useSafeAreaInsets();

  if (toasts.length === 0) return null;

  return (
    <View style={[styles.container, { top: insets.top + SPACING.md }]} pointerEvents="none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: SPACING.lg,
    right: SPACING.lg,
    zIndex: 9999,
    gap: SPACING.sm,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    borderLeftWidth: 4,
    gap: SPACING.md,
  },
  message: {
    flex: 1,
    fontWeight: '500',
  },
});

export default ToastContainer;
