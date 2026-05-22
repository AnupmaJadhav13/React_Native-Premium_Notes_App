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
import { validateRegister } from '../../utils/validators';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Text from '../../components/ui/Text';
import { SPACING, BORDER_RADIUS } from '../../constants';

const RegisterScreen = ({ navigation }) => {
  const { colors } = useThemeStore();
  const { register, isLoading, error, clearError } = useAuthStore();
  const toast = useToastStore();
  const insets = useSafeAreaInsets();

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
    useForm(
      { name: '', email: '', password: '', confirmPassword: '' },
      validateRegister
    );

  const onSubmit = async (vals) => {
    const result = await register(vals);
    if (result.success) {
      toast.success('Account created! Welcome to NoteFlow.');
    } else {
      toast.error('Registration failed. Please try again.');
    }
  };

  return (
    <LinearGradient colors={colors.gradientBg} style={styles.gradient}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={[styles.container, { paddingTop: insets.top + SPACING.lg }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
          >
            {/* Back button */}
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={[styles.backBtn, { backgroundColor: colors.surface }]}
            >
              <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
            </TouchableOpacity>

            {/* Header */}
            <View style={styles.header}>
              <Text variant="display" style={styles.title}>
                Create{'\n'}Account
              </Text>
              <Text variant="body" color={colors.textSecondary}>
                Join NoteFlow and start organizing your thoughts
              </Text>
            </View>

            {/* Form Card */}
            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Input
                label="Full Name"
                icon="person-outline"
                value={values.name}
                onChangeText={(v) => handleChange('name', v)}
                onBlur={() => handleBlur('name')}
                autoCapitalize="words"
                error={touched.name && errors.name}
                returnKeyType="next"
              />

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
                returnKeyType="next"
              />

              <Input
                label="Confirm Password"
                icon="shield-checkmark-outline"
                value={values.confirmPassword}
                onChangeText={(v) => handleChange('confirmPassword', v)}
                onBlur={() => handleBlur('confirmPassword')}
                secureTextEntry
                error={touched.confirmPassword && errors.confirmPassword}
                returnKeyType="done"
                onSubmitEditing={() => handleSubmit(onSubmit)}
              />

              <Button
                title="Create Account"
                onPress={() => handleSubmit(onSubmit)}
                loading={isLoading || isSubmitting}
                fullWidth
                size="lg"
                style={styles.submitBtn}
              />
            </View>

            {/* Login link */}
            <View style={styles.footer}>
              <Text variant="body" color={colors.textSecondary}>
                Already have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text variant="body" color={colors.primary} weight="semibold">
                  Sign in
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
  content: { flex: 1 },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  header: {
    marginBottom: SPACING.xxl,
  },
  title: {
    marginBottom: SPACING.sm,
    lineHeight: 44,
  },
  card: {
    borderRadius: BORDER_RADIUS.xxl,
    padding: SPACING.xl,
    borderWidth: 1,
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

export default RegisterScreen;
