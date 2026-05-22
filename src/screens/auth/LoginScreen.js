import React, { useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Animated,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useAuthStore from '../../store/useAuthStore';
import useThemeStore from '../../store/useThemeStore';
import useToastStore from '../../store/useToastStore';
import useForm from '../../hooks/useForm';
import { validateLogin } from '../../utils/validators';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Text from '../../components/ui/Text';
import { SPACING, BORDER_RADIUS } from '../../constants';

const LoginScreen = ({ navigation }) => {
  const { colors, isDark } = useThemeStore();
  const { login, isLoading, error, clearError } = useAuthStore();
  const toast = useToastStore();
  const insets = useSafeAreaInsets();

  // Entrance animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 10, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
      clearError();
    }
  }, [error]);

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm({ email: '', password: '' }, validateLogin);

  const onSubmit = async (vals) => {
    const result = await login(vals);
    if (!result.success) {
      toast.error('Login failed. Check your credentials.');
    }
  };

  return (
    <LinearGradient colors={colors.gradientBg} style={styles.gradient}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[styles.container, { paddingTop: insets.top + SPACING.xl }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
          >
            {/* Logo */}
            <View style={styles.logoSection}>
              <LinearGradient
                colors={colors.gradientPrimary}
                style={styles.logoIcon}
              >
                <Ionicons name="document-text" size={36} color={colors.white} />
              </LinearGradient>
              <Text variant="display" align="center" style={styles.appName}>
                NoteFlow
              </Text>
              <Text variant="body" color={colors.textSecondary} align="center">
                Your thoughts, beautifully organized
              </Text>
            </View>

            {/* Form Card */}
            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text variant="h2" style={styles.formTitle}>
                Welcome back
              </Text>
              <Text variant="body" color={colors.textSecondary} style={styles.formSubtitle}>
                Sign in to continue
              </Text>

              <Input
                label="Email"
                icon="mail-outline"
                value={values.email}
                onChangeText={(v) => handleChange('email', v)}
                onBlur={() => handleBlur('email')}
                keyboardType="email-address"
                error={touched.email && errors.email}
                returnKeyType="next"
              />

              <Input
                label="Password"
                icon="lock-closed-outline"
                value={values.password}
                onChangeText={(v) => handleChange('password', v)}
                onBlur={() => handleBlur('password')}
                secureTextEntry
                error={touched.password && errors.password}
                returnKeyType="done"
                onSubmitEditing={() => handleSubmit(onSubmit)}
              />

              <Button
                title="Sign In"
                onPress={() => handleSubmit(onSubmit)}
                loading={isLoading || isSubmitting}
                fullWidth
                size="lg"
                style={styles.submitBtn}
              />
            </View>

            {/* Register link */}
            <View style={styles.footer}>
              <Text variant="body" color={colors.textSecondary}>
                Don't have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text variant="body" color={colors.primary} weight="semibold">
                  Create one
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.massive,
  },
  content: {
    flex: 1,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: SPACING.xxxl,
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  appName: {
    marginBottom: SPACING.sm,
    letterSpacing: -1,
  },
  card: {
    borderRadius: BORDER_RADIUS.xxl,
    padding: SPACING.xl,
    borderWidth: 1,
    marginBottom: SPACING.xl,
  },
  formTitle: {
    marginBottom: SPACING.xs,
  },
  formSubtitle: {
    marginBottom: SPACING.xl,
  },
  submitBtn: {
    marginTop: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoginScreen;
