import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeStore from '../../store/useThemeStore';
import Text from '../ui/Text';
import Badge from '../ui/Badge';
import { SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants';

const TagInput = ({ tags = [], onChange }) => {
  const { colors } = useThemeStore();
  const [inputValue, setInputValue] = useState('');

  const addTag = () => {
    const tag = inputValue.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !tags.includes(tag) && tags.length < 5) {
      onChange([...tags, tag]);
      setInputValue('');
    }
  };

  const removeTag = (tag) => {
    onChange(tags.filter((t) => t !== tag));
  };

  return (
    <View style={styles.container}>
      <Text variant="label" color={colors.textMuted} style={styles.label}>
        Tags (max 5)
      </Text>

      {/* Tag chips */}
      {tags.length > 0 && (
        <View style={styles.tags}>
          {tags.map((tag) => (
            <TouchableOpacity
              key={tag}
              onPress={() => removeTag(tag)}
              style={[styles.tagChip, { backgroundColor: colors.primary + '20', borderColor: colors.primary + '40' }]}
            >
              <Text variant="caption" color={colors.primary} style={styles.tagText}>
                #{tag}
              </Text>
              <Ionicons name="close" size={12} color={colors.primary} style={styles.removeIcon} />
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Input row */}
      {tags.length < 5 && (
        <View style={[styles.inputRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TextInput
            value={inputValue}
            onChangeText={setInputValue}
            onSubmitEditing={addTag}
            placeholder="Add a tag…"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.textPrimary }]}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            blurOnSubmit={false}
          />
          <TouchableOpacity onPress={addTag} style={styles.addBtn} disabled={!inputValue.trim()}>
            <Ionicons
              name="add-circle"
              size={22}
              color={inputValue.trim() ? colors.primary : colors.textMuted}
            />
          </TouchableOpacity>
        </View>
      )}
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
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    gap: 4,
  },
  tagText: {
    fontWeight: '600',
  },
  removeIcon: {
    marginLeft: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    height: 44,
  },
  input: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    paddingVertical: 0,
  },
  addBtn: {
    marginLeft: SPACING.sm,
  },
});

export default TagInput;
