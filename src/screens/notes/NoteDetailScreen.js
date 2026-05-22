import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useThemeStore from '../../store/useThemeStore';
import useNotes from '../../hooks/useNotes';
import Text from '../../components/ui/Text';
import Badge from '../../components/ui/Badge';
import Divider from '../../components/ui/Divider';
import { SPACING, BORDER_RADIUS } from '../../constants';
import { formatDate, wordCount, readingTime } from '../../utils/formatters';

const NoteDetailScreen = ({ route, navigation }) => {
  const { noteId } = route.params;
  const { colors } = useThemeStore();
  const { getNoteById, deleteNote, togglePin } = useNotes();
  const insets = useSafeAreaInsets();

  const note = getNoteById(noteId);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 12, useNativeDriver: true }),
    ]).start();
  }, []);

  if (!note) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bg }]}>
        <Text variant="body" color={colors.textMuted} align="center">
          Note not found
        </Text>
      </View>
    );
  }

  const accentColor = note.color || colors.primary;

  const handleDelete = () => {
    Alert.alert(
      'Delete Note',
      'This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteNote(note.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <LinearGradient
        colors={[accentColor + '30', colors.bg]}
        style={[styles.header, { paddingTop: insets.top + SPACING.sm }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.backBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => togglePin(note.id)}
              style={[styles.actionBtn, { backgroundColor: colors.surface }]}
            >
              <Ionicons
                name={note.isPinned ? 'pin' : 'pin-outline'}
                size={20}
                color={note.isPinned ? accentColor : colors.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('EditNote', { noteId: note.id })}
              style={[styles.actionBtn, { backgroundColor: colors.primary + '20' }]}
            >
              <Ionicons name="pencil" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleDelete}
              style={[styles.actionBtn, { backgroundColor: colors.error + '20' }]}
            >
              <Ionicons name="trash-outline" size={20} color={colors.error} />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <Animated.ScrollView
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + SPACING.massive }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Color accent */}
        <View style={[styles.accentLine, { backgroundColor: accentColor }]} />

        {/* Title */}
        <Text variant="h1" style={styles.title}>
          {note.title || 'Untitled'}
        </Text>

        {/* Meta row */}
        <View style={styles.metaRow}>
          <Badge
            label={note.category}
            color={accentColor + '20'}
            textColor={accentColor}
          />
          {note.isPinned && (
            <View style={[styles.pinnedBadge, { backgroundColor: accentColor + '20' }]}>
              <Ionicons name="pin" size={12} color={accentColor} />
              <Text variant="caption" color={accentColor} style={styles.pinnedText}>
                Pinned
              </Text>
            </View>
          )}
        </View>

        {/* Stats */}
        <View style={[styles.statsRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.stat}>
            <Ionicons name="time-outline" size={14} color={colors.textMuted} />
            <Text variant="caption" color={colors.textMuted} style={styles.statText}>
              {readingTime(note.content)}
            </Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.stat}>
            <Ionicons name="text-outline" size={14} color={colors.textMuted} />
            <Text variant="caption" color={colors.textMuted} style={styles.statText}>
              {wordCount(note.content)} words
            </Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.stat}>
            <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
            <Text variant="caption" color={colors.textMuted} style={styles.statText}>
              {formatDate(note.updatedAt)}
            </Text>
          </View>
        </View>

        <Divider />

        {/* Content */}
        <Text
          variant="body"
          color={colors.textSecondary}
          style={styles.noteContent}
        >
          {note.content || 'No content'}
        </Text>

        {/* Tags */}
        {note.tags?.length > 0 && (
          <>
            <Divider />
            <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
              Tags
            </Text>
            <View style={styles.tags}>
              {note.tags.map((tag) => (
                <Badge
                  key={tag}
                  label={`#${tag}`}
                  color={accentColor + '20'}
                  textColor={accentColor}
                />
              ))}
            </View>
          </>
        )}

        {/* Timestamps */}
        <Divider />
        <View style={styles.timestamps}>
          <Text variant="caption" color={colors.textMuted}>
            Created {formatDate(note.createdAt)}
          </Text>
          <Text variant="caption" color={colors.textMuted}>
            Modified {formatDate(note.updatedAt)}
          </Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
  },
  accentLine: {
    height: 4,
    width: 48,
    borderRadius: 2,
    marginBottom: SPACING.lg,
  },
  title: {
    marginBottom: SPACING.md,
    lineHeight: 38,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  pinnedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.full,
    gap: 4,
  },
  pinnedText: {
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  stat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  statText: {
    marginLeft: 2,
  },
  statDivider: {
    width: 1,
    height: 16,
  },
  noteContent: {
    lineHeight: 26,
    marginVertical: SPACING.lg,
  },
  sectionLabel: {
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  timestamps: {
    gap: SPACING.xs,
    marginTop: SPACING.sm,
  },
});

export default NoteDetailScreen;
