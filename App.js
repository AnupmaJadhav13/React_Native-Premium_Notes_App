import 'react-native-get-random-values';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import ToastContainer from './src/components/ui/Toast';
import useThemeStore from './src/store/useThemeStore';

// ─── Inner App (needs theme store) ────────────────────────────────────────────
const InnerApp = () => {
  const { isDark } = useThemeStore();

  return (
    <>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
      <ToastContainer />
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
};

// ─── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <InnerApp />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
