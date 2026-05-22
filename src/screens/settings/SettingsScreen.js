import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useThemeStore from '../../store/useThemeStore';
import useNotesStore from '../../store/useNotesStore';
import useToastStore from '../../store/useToastStore';
import Text from '../../components/ui/Text';
import Card from '../../components/ui/Card';
import Divider from '../../components/ui/Divider';
import { SPACING, BORDER_RADIUS, STORAGE_KEYS } from '../../constants';

const SettingRow = ({ icon, iconColor, label, subtitle, right, onPress, danger }) => {
  const { colors } = useThemeStore();
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
      style={styles.settingRow}
    >
      <View style={[styles.settingIcon, { backgroundColor: (iconColor || colors.primary) + '20' }]}>
        <Ionicons name={icon} size={18} color={danger ? colors.error : (iconColor || colors.primary)} />
      </View>
      <View style={styles.settingText}>
        <Text variant="body" color={danger ? colors.error : colors.textPrimary}>
          {label}
        </Text>
        {subtitle && (
          <Text variant="caption" color={colors.textMuted}>
            {subtitle}
          </Text>
        )}
      </View>
      {right || (onPress && !right && (
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      ))}
    </TouchableOpacity>
  );
};

const SettingsScreen = ({ navigation }) => {
  const { colors, isDark, toggleTheme } = useThemeStore();
  const { notes, loadNotes } = useNotesStore();
  const toast = useToastStore();
  const insets = useSafeAreaInsets();

  const handleClearNotes = () => {
    Alert.alert(
      'Clear All Notes',
      `This will permanently delete all ${notes.length} notes. This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem(STORAGE_KEYS.NOTES);
            await loadNotes();
            toast.success('All notes deleted');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <LinearGradient
        colors={colors.gradientBg}
        style={[styles.header, { paddingTop: insets.top + SPACING.sm }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.backBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text variant="h3">Settings</Text>
          <View style={{ width: 44 }} />
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + SPACING.massive }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Appearance */}
        <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
          Appearance
        </Text>
        <Card style={styles.card}>
          <SettingRow
            icon={isDark ? 'moon' : 'sunny'}
            iconColor={isDark ? colors.primary : colors.warning}
            label="Dark Mode"
            subtitle={isDark ? 'Currently dark' : 'Currently light'}
            right={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary + '80' }}
                thumbColor={isDark ? colors.primary : colors.textMuted}
              />
            }
          />
        </Card>

        {/* Notes */}
        <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
          Notes
        </Text>
        <Card style={styles.card}>
          <SettingRow
            icon="document-text-outline"
            label="Total Notes"
            subtitle={`${notes.length} notes stored locally`}
          />
          <Divider spacing={SPACING.sm} />
          <SettingRow
            icon="cloud-download-outline"
            iconColor={colors.success}
            label="Export Notes"
            subtitle="Coming soon"
          />
        </Card>

        {/* Storage */}
        <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
          Storage
        </Text>
        <Card style={styles.card}>
          <SettingRow
            icon="server-outline"
            iconColor={colors.info}
            label="Local Storage"
            subtitle="Notes are stored on your device"
          />
          <Divider spacing={SPACING.sm} />
          <SettingRow
            icon="trash-outline"
            label="Clear All Notes"
            subtitle="Permanently delete all notes"
            onPress={handleClearNotes}
            danger
          />
        </Card>

        {/* About */}
        <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
          About
        </Text>
        <Card style={styles.card}>
          <SettingRow
            icon="information-circle-outline"
            iconColor={colors.info}
            label="Version"
            subtitle="NoteFlow v1.0.0"
          />
          <Divider spacing={SPACING.sm} />
          <SettingRow
            icon="heart-outline"
            iconColor={colors.error}
            label="Built with"
            subtitle="React Native + Expo + Zustand"
          />
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingBottom: SPACING.md },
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
  content: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  sectionLabel: {
    marginBottom: SPACING.sm,
    marginTop: SPACING.lg,
    marginLeft: SPACING.xs,
  },
  card: {
    marginBottom: SPACING.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  settingText: {
    flex: 1,
  },
});

export default SettingsScreen;
