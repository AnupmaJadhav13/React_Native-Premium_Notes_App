import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useThemeStore from '../../store/useThemeStore';
import useAuthStore from '../../store/useAuthStore';
import useNotes from '../../hooks/useNotes';
import Avatar from '../../components/ui/Avatar';
import Text from '../../components/ui/Text';
import Card from '../../components/ui/Card';
import Divider from '../../components/ui/Divider';
import { SPACING, BORDER_RADIUS, CATEGORIES } from '../../constants';
import { formatDate } from '../../utils/formatters';

const StatCard = ({ label, value, icon, color }) => {
  const { colors } = useThemeStore();
  return (
    <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text variant="h2" style={styles.statValue}>{value}</Text>
      <Text variant="caption" color={colors.textMuted}>{label}</Text>
    </View>
  );
};

const ProfileScreen = ({ navigation }) => {
  const { colors } = useThemeStore();
  const { user, logout } = useAuthStore();
  const { allNotes, stats } = useNotes();
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: logout },
      ]
    );
  };

  // Category breakdown
  const categoryBreakdown = CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
    ...cat,
    count: allNotes.filter((n) => n.category === cat.id).length,
  })).filter((c) => c.count > 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* Header */}
      <LinearGradient
        colors={colors.gradientPrimary}
        style={[styles.header, { paddingTop: insets.top + SPACING.sm }]}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={22} color={colors.white} />
          </TouchableOpacity>
          <Text variant="h3" color={colors.white}>Profile</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={styles.settingsBtn}
          >
            <Ionicons name="settings-outline" size={22} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Avatar section */}
        <View style={styles.avatarSection}>
          <Avatar name={user?.name} size={80} />
          <Text variant="h2" color={colors.white} style={styles.userName}>
            {user?.name}
          </Text>
          <Text variant="body" color={colors.white + 'CC'}>
            {user?.email}
          </Text>
          <Text variant="caption" color={colors.white + '99'} style={styles.joinDate}>
            Member since {formatDate(user?.createdAt)}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + SPACING.massive }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats */}
        <View style={styles.statsGrid}>
          <StatCard label="Total Notes" value={stats.total} icon="document-text" color={colors.primary} />
          <StatCard label="Pinned" value={stats.pinned} icon="pin" color={colors.secondary} />
          <StatCard label="Categories" value={stats.categories} icon="folder" color={colors.accent} />
          <StatCard
            label="This Week"
            value={allNotes.filter((n) => {
              const d = new Date(n.createdAt);
              const now = new Date();
              return (now - d) / (1000 * 60 * 60 * 24) <= 7;
            }).length}
            icon="calendar"
            color={colors.success}
          />
        </View>

        {/* Category breakdown */}
        {categoryBreakdown.length > 0 && (
          <Card style={styles.section}>
            <Text variant="h3" style={styles.sectionTitle}>Notes by Category</Text>
            {categoryBreakdown.map((cat, i) => (
              <View key={cat.id}>
                <View style={styles.categoryRow}>
                  <View style={[styles.catIcon, { backgroundColor: colors.primary + '20' }]}>
                    <Ionicons name={cat.icon} size={16} color={colors.primary} />
                  </View>
                  <Text variant="body" style={styles.catLabel}>{cat.label}</Text>
                  <View style={styles.catBar}>
                    <View
                      style={[
                        styles.catBarFill,
                        {
                          backgroundColor: colors.primary,
                          width: `${Math.min((cat.count / stats.total) * 100, 100)}%`,
                        },
                      ]}
                    />
                  </View>
                  <Text variant="bodySmall" color={colors.textMuted} style={styles.catCount}>
                    {cat.count}
                  </Text>
                </View>
                {i < categoryBreakdown.length - 1 && <Divider spacing={SPACING.sm} />}
              </View>
            ))}
          </Card>
        )}

        {/* Account actions */}
        <Card style={styles.section}>
          <Text variant="h3" style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Settings')}
          >
            <View style={[styles.menuIcon, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="settings-outline" size={18} color={colors.primary} />
            </View>
            <Text variant="body" style={styles.menuLabel}>Settings</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>

          <Divider spacing={SPACING.sm} />

          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <View style={[styles.menuIcon, { backgroundColor: colors.error + '20' }]}>
              <Ionicons name="log-out-outline" size={18} color={colors.error} />
            </View>
            <Text variant="body" color={colors.error} style={styles.menuLabel}>
              Sign Out
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingBottom: SPACING.xxxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  avatarSection: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  userName: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  joinDate: {
    marginTop: SPACING.xs,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  statCard: {
    width: '47%',
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  statValue: {
    marginBottom: 2,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    marginBottom: SPACING.lg,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  catIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  catLabel: {
    width: 80,
  },
  catBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(124,111,247,0.15)',
    borderRadius: 3,
    marginHorizontal: SPACING.md,
    overflow: 'hidden',
  },
  catBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  catCount: {
    width: 24,
    textAlign: 'right',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  menuLabel: {
    flex: 1,
  },
});

export default ProfileScreen;
