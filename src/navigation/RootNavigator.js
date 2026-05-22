import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import useAuthStore from '../store/useAuthStore';
import useThemeStore from '../store/useThemeStore';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import Text from '../components/ui/Text';

// ─── Splash Screen ─────────────────────────────────────────────────────────────
const SplashScreen = () => {
  const { colors } = useThemeStore();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient colors={colors.gradientBg || ['#1A1A2E', '#0F0F1A']} style={styles.splash}>
      <Animated.View style={[styles.splashIcon, { transform: [{ scale: pulseAnim }] }]}>
        <LinearGradient colors={colors.gradientPrimary} style={styles.splashGradient}>
          <Ionicons name="document-text" size={48} color={colors.white} />
        </LinearGradient>
      </Animated.View>
      <Text variant="h2" color={colors.white} style={styles.splashTitle}>
        NoteFlow
      </Text>
      <Text variant="body" color={colors.white + '80'}>
        Loading…
      </Text>
    </LinearGradient>
  );
};

// ─── Root Navigator ────────────────────────────────────────────────────────────
const RootNavigator = () => {
  const { isAuthenticated, restoreSession } = useAuthStore();
  const { loadTheme } = useThemeStore();
  const [isReady, setIsReady] = React.useState(false);

  useEffect(() => {
    const init = async () => {
      await Promise.all([restoreSession(), loadTheme()]);
      setIsReady(true);
    };
    init();
  }, []);

  if (!isReady) return <SplashScreen />;

  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
};

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  splashIcon: {
    marginBottom: 8,
  },
  splashGradient: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashTitle: {
    letterSpacing: -0.5,
  },
});

export default RootNavigator;
