import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useThemeStore from '../store/useThemeStore';

// Screens
import HomeScreen from '../screens/notes/HomeScreen';
import SearchScreen from '../screens/notes/SearchScreen';
import CreateNoteScreen from '../screens/notes/CreateNoteScreen';
import EditNoteScreen from '../screens/notes/EditNoteScreen';
import NoteDetailScreen from '../screens/notes/NoteDetailScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';

import { SPACING, BORDER_RADIUS } from '../constants';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ─── Custom Tab Bar ────────────────────────────────────────────────────────────
const CustomTabBar = ({ state, descriptors, navigation }) => {
  const { colors, isDark } = useThemeStore();
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'Home', icon: 'home', activeIcon: 'home' },
    { name: 'Search', icon: 'search-outline', activeIcon: 'search' },
    { name: 'Profile', icon: 'person-outline', activeIcon: 'person' },
  ];

  return (
    <View
      style={[
        styles.tabBar,
        {
          backgroundColor: isDark ? 'rgba(26,26,46,0.95)' : 'rgba(255,255,255,0.95)',
          borderTopColor: colors.border,
          paddingBottom: insets.bottom || SPACING.md,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = tabs[index];

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
            style={styles.tabItem}
          >
            <View
              style={[
                styles.tabIconWrapper,
                isFocused && { backgroundColor: colors.primary + '20' },
              ]}
            >
              <Ionicons
                name={isFocused ? tab.activeIcon : tab.icon}
                size={22}
                color={isFocused ? colors.primary : colors.textMuted}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

// ─── Tab Navigator ─────────────────────────────────────────────────────────────
const TabNavigator = () => (
  <Tab.Navigator
    tabBar={(props) => <CustomTabBar {...props} />}
    screenOptions={{ headerShown: false }}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Search" component={SearchScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

// ─── Root Stack ────────────────────────────────────────────────────────────────
const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Tabs" component={TabNavigator} />
    <Stack.Screen
      name="NoteDetail"
      component={NoteDetailScreen}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="CreateNote"
      component={CreateNoteScreen}
      options={{ animation: 'slide_from_bottom' }}
    />
    <Stack.Screen
      name="EditNote"
      component={EditNoteScreen}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="Settings"
      component={SettingsScreen}
      options={{ animation: 'slide_from_right' }}
    />
  </Stack.Navigator>
);

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: SPACING.sm,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xs,
  },
  tabIconWrapper: {
    width: 48,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AppNavigator;
