import React, { useEffect, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import useNotes from '../../hooks/useNotes';
import SearchBar from '../../components/notes/SearchBar';
import NoteCard from '../../components/notes/NoteCard';
import EmptyState from '../../components/ui/EmptyState';
import Text from '../../components/ui/Text';
import { SPACING } from '../../constants';

const SearchScreen = ({ navigation }) => {
  const { colors } = useThemeStore();
  const { notes, searchQuery, setSearchQuery, deleteNote, togglePin } = useNotes();
  const insets = useSafeAreaInsets();
  const inputRef = useRef(null);

  useEffect(() => {
    // Auto-focus search on mount
    const timer = setTimeout(() => inputRef.current?.focus?.(), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.sm, backgroundColor: colors.bg }]}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => { setSearchQuery(''); navigation.goBack(); }}
            style={[styles.backBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search notes, tags…"
            style={styles.searchBar}
          />
        </View>

        {searchQuery.length > 0 && (
          <Text variant="caption" color={colors.textMuted} style={styles.resultCount}>
            {notes.length} result{notes.length !== 1 ? 's' : ''} for "{searchQuery}"
          </Text>
        )}
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <NoteCard
              note={item}
              isGrid={false}
              onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
              onDelete={deleteNote}
              onPin={togglePin}
            />
          </View>
        )}
        contentContainerStyle={[
          styles.listContent,
          notes.length === 0 && styles.emptyContent,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          searchQuery ? (
            <EmptyState
              icon="search-outline"
              title="No results"
              subtitle={`No notes match "${searchQuery}"`}
            />
          ) : (
            <EmptyState
              icon="search-outline"
              title="Search your notes"
              subtitle="Type to search by title, content, or tags"
            />
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flex: 1,
  },
  resultCount: {
    marginLeft: SPACING.sm,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.massive,
  },
  emptyContent: { flexGrow: 1 },
  listItem: {},
});

export default SearchScreen;
