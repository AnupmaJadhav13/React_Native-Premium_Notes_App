import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import useThemeStore from '../../store/useThemeStore';
import useAuthStore from '../../store/useAuthStore';
import useNotes from '../../hooks/useNotes';
import NoteCard from '../../components/notes/NoteCard';
import CategoryFilter from '../../components/notes/CategoryFilter';
import SearchBar from '../../components/notes/SearchBar';
import FAB from '../../components/notes/FAB';
import EmptyState from '../../components/ui/EmptyState';
import Text from '../../components/ui/Text';
import Avatar from '../../components/ui/Avatar';
import { SkeletonGrid } from '../../components/ui/LoadingSkeleton';
import { SPACING, SORT_OPTIONS } from '../../constants';

const HomeScreen = ({ navigation }) => {
  const { colors } = useThemeStore();
  const { user } = useAuthStore();
  const {
    notes,
    isLoading,
    searchQuery,
    activeCategory,
    sortBy,
    viewMode,
    stats,
    loadNotes,
    deleteNote,
    togglePin,
    setSearchQuery,
    setActiveCategory,
    setSortBy,
    setViewMode,
  } = useNotes();

  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);

  useEffect(() => {
    loadNotes();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  }, []);

  const isGrid = viewMode === 'grid';

  const renderNote = useCallback(
    ({ item, index }) => (
      <View style={isGrid ? [styles.gridItem, index % 2 === 0 ? styles.gridLeft : styles.gridRight] : styles.listItem}>
        <NoteCard
          note={item}
          isGrid={isGrid}
          onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
          onDelete={deleteNote}
          onPin={togglePin}
        />
      </View>
    ),
    [isGrid, deleteNote, togglePin, navigation]
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <LinearGradient
        colors={colors.gradientBg}
        style={[styles.header, { paddingTop: insets.top + SPACING.sm }]}
      >
        {/* Top row */}
        <View style={styles.topRow}>
          <View style={styles.greetingSection}>
            <Text variant="caption" color={colors.textMuted}>
              {getGreeting()},
            </Text>
            <Text variant="h2" style={styles.userName}>
              {firstName} 👋
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => setViewMode(isGrid ? 'list' : 'grid')}
              style={[styles.headerBtn, { backgroundColor: colors.surface }]}
            >
              <Ionicons
                name={isGrid ? 'list-outline' : 'grid-outline'}
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Profile')}
              style={styles.avatarBtn}
            >
              <Avatar name={user?.name} size={40} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={[styles.statChip, { backgroundColor: colors.primary + '20' }]}>
            <Text variant="caption" color={colors.primary} weight="semibold">
              {stats.total} Notes
            </Text>
          </View>
          <View style={[styles.statChip, { backgroundColor: colors.secondary + '20' }]}>
            <Text variant="caption" color={colors.secondary} weight="semibold">
              {stats.pinned} Pinned
            </Text>
          </View>
          <View style={[styles.statChip, { backgroundColor: colors.accent + '20' }]}>
            <Text variant="caption" color={colors.accent} weight="semibold">
              {stats.categories} Categories
            </Text>
          </View>
        </View>

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchBar}
        />

        {/* Category filter */}
        <CategoryFilter activeCategory={activeCategory} onSelect={setActiveCategory} />

        {/* Sort row */}
        <View style={styles.sortRow}>
          <Text variant="bodySmall" color={colors.textMuted}>
            {notes.length} {notes.length === 1 ? 'note' : 'notes'}
          </Text>
          <TouchableOpacity
            onPress={() => setShowSortMenu(!showSortMenu)}
            style={styles.sortBtn}
          >
            <Ionicons name="funnel-outline" size={14} color={colors.textSecondary} />
            <Text variant="bodySmall" color={colors.textSecondary} style={styles.sortLabel}>
              {SORT_OPTIONS.find((s) => s.id === sortBy)?.label}
            </Text>
            <Ionicons
              name={showSortMenu ? 'chevron-up' : 'chevron-down'}
              size={12}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* Sort dropdown */}
        {showSortMenu && (
          <View style={[styles.sortMenu, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {SORT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                onPress={() => { setSortBy(opt.id); setShowSortMenu(false); }}
                style={[styles.sortOption, sortBy === opt.id && { backgroundColor: colors.primary + '15' }]}
              >
                <Text
                  variant="bodySmall"
                  color={sortBy === opt.id ? colors.primary : colors.textSecondary}
                  weight={sortBy === opt.id ? 'semibold' : 'regular'}
                >
                  {opt.label}
                </Text>
                {sortBy === opt.id && (
                  <Ionicons name="checkmark" size={14} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </LinearGradient>

      {/* Notes list */}
      {isLoading && !refreshing ? (
        <SkeletonGrid count={6} />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={renderNote}
          numColumns={isGrid ? 2 : 1}
          key={isGrid ? 'grid' : 'list'}
          contentContainerStyle={[
            styles.listContent,
            notes.length === 0 && styles.emptyContent,
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon={searchQuery ? 'search-outline' : 'document-text-outline'}
              title={searchQuery ? 'No results found' : 'No notes yet'}
              subtitle={
                searchQuery
                  ? `No notes match "${searchQuery}"`
                  : 'Tap the + button to create your first note'
              }
              actionLabel={!searchQuery ? 'Create Note' : undefined}
              onAction={!searchQuery ? () => navigation.navigate('CreateNote') : undefined}
            />
          }
        />
      )}

      {/* FAB */}
      <FAB onPress={() => navigation.navigate('CreateNote')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingBottom: SPACING.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  greetingSection: {},
  userName: {
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBtn: {},
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  statChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },
  searchBar: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortLabel: {
    marginHorizontal: 2,
  },
  sortMenu: {
    position: 'absolute',
    right: SPACING.lg,
    top: '100%',
    zIndex: 100,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    minWidth: 160,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: 120,
  },
  emptyContent: {
    flexGrow: 1,
  },
  gridItem: {
    flex: 1,
    padding: SPACING.xs,
  },
  gridLeft: {
    paddingRight: SPACING.xs,
  },
  gridRight: {
    paddingLeft: SPACING.xs,
  },
  listItem: {
    paddingHorizontal: SPACING.xs,
  },
});

export default HomeScreen;
