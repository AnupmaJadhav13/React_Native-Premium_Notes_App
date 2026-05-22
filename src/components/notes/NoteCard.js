import React, { useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from '../ui/Text';
import Badge from '../ui/Badge';
import { BORDER_RADIUS, SPACING, SHADOWS, FONT_SIZES } from '../../constants';
import { formatDate, truncate } from '../../utils/formatters';

/**
 * Note card for grid and list views.
 * Props: note, onPress, onDelete, onPin, isGrid
 */
const NoteCard = ({ note, onPress, onDelete, onPin, isGrid = true }) => {
  const { colors } = useThemeStore();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      tension: 200,
      friction: 10,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 200,
      friction: 10,
    }).start();
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(note.id) },
      ]
    );
  };

  const accentColor = note.color || colors.primary;
  const contentPreview = truncate(note.content, isGrid ? 80 : 120);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={[
          styles.card,
          isGrid ? styles.gridCard : styles.listCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderTopColor: accentColor,
          },
          SHADOWS.md,
        ]}
      >
        {/* Top accent bar */}
        <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

        {/* Header row */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            {note.isPinned && (
              <Ionicons
                name="pin"
                size={13}
                color={accentColor}
                style={styles.pinIcon}
              />
            )}
            <Text
              variant="h3"
              numberOfLines={2}
              style={[styles.title, { fontSize: isGrid ? FONT_SIZES.md : FONT_SIZES.lg }]}
            >
              {note.title || 'Untitled'}
            </Text>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => onPin(note.id)} style={styles.actionBtn}>
              <Ionicons
                name={note.isPinned ? 'pin' : 'pin-outline'}
                size={16}
                color={note.isPinned ? accentColor : colors.textMuted}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDelete} style={styles.actionBtn}>
              <Ionicons name="trash-outline" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content preview */}
        {contentPreview ? (
          <Text
            variant="bodySmall"
            color={colors.textSecondary}
            numberOfLines={isGrid ? 3 : 2}
            style={styles.content}
          >
            {contentPreview}
          </Text>
        ) : (
          <Text variant="bodySmall" color={colors.textMuted} style={styles.content}>
            No content
          </Text>
        )}

        {/* Tags */}
        {note.tags?.length > 0 && (
          <View style={styles.tags}>
            {note.tags.slice(0, 2).map((tag) => (
              <Badge
                key={tag}
                label={`#${tag}`}
                color={accentColor + '20'}
                textColor={accentColor}
                size="xs"
                style={styles.tag}
              />
            ))}
            {note.tags.length > 2 && (
              <Text variant="caption" color={colors.textMuted}>
                +{note.tags.length - 2}
              </Text>
            )}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Badge
            label={note.category}
            color={accentColor + '15'}
            textColor={accentColor}
            size="xs"
          />
          <Text variant="caption" color={colors.textMuted}>
            {formatDate(note.updatedAt)}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  gridCard: {
    padding: SPACING.lg,
    minHeight: 140,
  },
  listCard: {
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  titleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pinIcon: {
    marginRight: 2,
    marginTop: 1,
  },
  title: {
    flex: 1,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginLeft: SPACING.sm,
  },
  actionBtn: {
    padding: 4,
  },
  content: {
    marginBottom: SPACING.md,
    lineHeight: 18,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
    alignItems: 'center',
  },
  tag: {
    marginRight: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
});

export default NoteCard;
