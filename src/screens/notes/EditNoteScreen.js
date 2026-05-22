import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useThemeStore from '../../store/useThemeStore';
import useNotes from '../../hooks/useNotes';
import useForm from '../../hooks/useForm';
import { validateNote } from '../../utils/validators';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Text from '../../components/ui/Text';
import ColorPicker from '../../components/notes/ColorPicker';
import TagInput from '../../components/notes/TagInput';
import { SPACING, BORDER_RADIUS, CATEGORIES } from '../../constants';

const EditNoteScreen = ({ route, navigation }) => {
  const { noteId } = route.params;
  const { colors } = useThemeStore();
  const { getNoteById, updateNote } = useNotes();
  const insets = useSafeAreaInsets();

  const note = getNoteById(noteId);

  const [selectedColor, setSelectedColor] = useState(note?.color || colors.primary);
  const [selectedCategory, setSelectedCategory] = useState(note?.category || 'personal');
  const [tags, setTags] = useState(note?.tags || []);

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, setFieldValue } =
    useForm(
      { title: note?.title || '', content: note?.content || '' },
      validateNote
    );

  if (!note) {
    navigation.goBack();
    return null;
  }

  const onSubmit = async (vals) => {
    await updateNote(noteId, {
      title: vals.title,
      content: vals.content,
      category: selectedCategory,
      tags,
      color: selectedColor,
    });
    navigation.goBack();
  };

  const categoryOptions = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <LinearGradient
        colors={[selectedColor + '25', colors.bg]}
        style={[styles.header, { paddingTop: insets.top + SPACING.sm }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.backBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="close" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text variant="h3">Edit Note</Text>
          <Button
            title="Update"
            onPress={() => handleSubmit(onSubmit)}
            loading={isSubmitting}
            size="sm"
            variant="primary"
          />
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + SPACING.massive }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.accentLine, { backgroundColor: selectedColor }]} />

          <Input
            label="Note Title"
            value={values.title}
            onChangeText={(v) => handleChange('title', v)}
            onBlur={() => handleBlur('title')}
            error={touched.title && errors.title}
            autoCapitalize="sentences"
            autoCorrect
            returnKeyType="next"
            maxLength={100}
          />

          <Input
            label="Content"
            value={values.content}
            onChangeText={(v) => handleChange('content', v)}
            multiline
            numberOfLines={8}
            autoCapitalize="sentences"
            autoCorrect
            style={styles.contentInput}
          />

          <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
            Category
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {categoryOptions.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor:
                      selectedCategory === cat.id ? selectedColor + '25' : colors.surface,
                    borderColor:
                      selectedCategory === cat.id ? selectedColor : colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={cat.icon}
                  size={14}
                  color={selectedCategory === cat.id ? selectedColor : colors.textMuted}
                />
                <Text
                  variant="bodySmall"
                  color={selectedCategory === cat.id ? selectedColor : colors.textSecondary}
                  style={styles.categoryLabel}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ColorPicker selectedColor={selectedColor} onSelect={setSelectedColor} />
          <TagInput tags={tags} onChange={setTags} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  header: { paddingBottom: SPACING.md },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  backBtn: {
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
    marginBottom: SPACING.xl,
  },
  contentInput: { marginBottom: SPACING.xl },
  sectionLabel: { marginBottom: SPACING.sm },
  categoryRow: {
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
    paddingVertical: SPACING.xs,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    gap: 6,
  },
  categoryLabel: { fontWeight: '500' },
});

export default EditNoteScreen;
