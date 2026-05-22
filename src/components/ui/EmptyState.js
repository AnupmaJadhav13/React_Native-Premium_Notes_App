import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from './Text';
import Button from './Button';
import { SPACING } from '../../constants';

/**
 * Empty state illustration with optional CTA.
 */
const EmptyState = ({
  icon = 'document-text-outline',
  title = 'Nothing here yet',
  subtitle,
  actionLabel,
  onAction,
}) => {
  const { colors } = useThemeStore();

  return (
    <View style={styles.container}>
      <View style={[styles.iconWrapper, { backgroundColor: colors.primary + '15' }]}>
        <Ionicons name={icon} size={52} color={colors.primary} />
      </View>
      <Text variant="h3" align="center" style={styles.title}>
        {title}
      </Text>
      {subtitle && (
        <Text variant="body" color={colors.textSecondary} align="center" style={styles.subtitle}>
          {subtitle}
        </Text>
      )}
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          variant="primary"
          size="md"
          style={styles.action}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxxl,
    paddingVertical: SPACING.massive,
  },
  iconWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    marginBottom: SPACING.sm,
  },
  subtitle: {
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  action: {
    marginTop: SPACING.sm,
  },
});

export default EmptyState;
