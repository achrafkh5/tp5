/**
 * @file src/screens/LoginScreen.js
 * @description Redesigned LOADOUT sign-in / create-account screen.
 * Centered brand header, segmented mode toggle, filled rounded fields, and a
 * clean card layout. Supports returnTo for Cart checkout and Orders.
 */

import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Logo } from '../art/Logo';
import { BackIcon } from '../art/Icons';
import { UnderlineInput } from '../components/UnderlineInput';
import { PressableScale } from '../components/PressableScale';
import { useAuth } from '../context/AuthContext';
import { validateAuthForm } from '../utils/validation';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { borders, layout, radii, spacing } from '../theme/spacing';

export function LoginScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const returnTo = route?.params?.returnTo || null;
  const { login, register, authError, setAuthError, loginPrompt, setLoginPrompt } = useAuth();

  const [mode, setMode] = useState(
    route?.params?.initialMode === 'register' ? 'register' : 'login'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFieldErrors({});
  }, [mode]);

  const switchMode = (nextMode) => {
    setAuthError(null);
    setMode(nextMode);
  };

  const handleBack = () => {
    setAuthError(null);
    setLoginPrompt(null);
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Products');
    }
  };

  const handleGuestBrowse = () => {
    setAuthError(null);
    setLoginPrompt(null);
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Products');
    }
  };

  const handleSubmit = async () => {
    setAuthError(null);
    const errors = validateAuthForm({ mode, name, email, password });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({ name, email, password });
      }
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      if (returnTo === 'Cart') {
        navigation.reset({
          index: 1,
          routes: [
            { name: 'Products' },
            { name: 'Cart', params: { resumeCheckout: true } },
          ],
        });
      } else if (returnTo === 'Orders') {
        navigation.reset({
          index: 1,
          routes: [{ name: 'Products' }, { name: 'Orders' }],
        });
      } else {
        navigation.navigate('Products');
      }
    } catch (err) {
      setAuthError(err?.message || 'Authentication failed.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topNav}>
          <PressableScale
            onPress={handleBack}
            accessibilityLabel="Go back"
            style={styles.backBtn}
          >
            <BackIcon size={20} color={colors.bone} />
          </PressableScale>
        </View>

        <View style={styles.brandBlock}>
          <Logo size="lg" showMark={true} />
          <Text style={styles.brandTag}>GAMING GEAR STORE</Text>
          <Text style={styles.headline}>
            {mode === 'login' ? 'Welcome back, player.' : 'Join the LOADOUT.'}
          </Text>
          <Text style={styles.subhead}>
            {mode === 'login'
              ? 'Sign in to sync your cart, wishlist, and orders.'
              : 'Create an account to save your gear and track orders.'}
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.segment}>
            <PressableScale
              onPress={() => switchMode('login')}
              accessibilityLabel="Sign in mode"
              style={[styles.segmentBtn, mode === 'login' && styles.segmentBtnActive]}
            >
              <Text
                style={[
                  styles.segmentText,
                  mode === 'login' ? styles.segmentTextActive : styles.segmentTextInactive,
                ]}
              >
                SIGN IN
              </Text>
            </PressableScale>
            <PressableScale
              onPress={() => switchMode('register')}
              accessibilityLabel="Create account mode"
              style={[styles.segmentBtn, mode === 'register' && styles.segmentBtnActive]}
            >
              <Text
                style={[
                  styles.segmentText,
                  mode === 'register' ? styles.segmentTextActive : styles.segmentTextInactive,
                ]}
              >
                CREATE ACCOUNT
              </Text>
            </PressableScale>
          </View>

          {loginPrompt ? (
            <View style={styles.promptBanner}>
              <Text style={styles.promptText}>{loginPrompt}</Text>
            </View>
          ) : null}

          {authError ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>{authError}</Text>
            </View>
          ) : null}

          {mode === 'register' ? (
            <UnderlineInput
              label="NAME"
              value={name}
              onChangeText={setName}
              placeholder="Alex Mercer"
              autoCapitalize="words"
              error={fieldErrors.name}
            />
          ) : null}

          <UnderlineInput
            label="EMAIL ADDRESS"
            value={email}
            onChangeText={setEmail}
            placeholder="demo@ensta.fr"
            keyboardType="email-address"
            error={fieldErrors.email}
          />

          <UnderlineInput
            label="PASSWORD"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimum 6 characters"
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
            error={fieldErrors.password}
          />

          <PressableScale
            onPress={handleSubmit}
            disabled={submitting}
            accessibilityLabel={mode === 'login' ? 'Sign in' : 'Create account'}
            style={[styles.primaryBtn, submitting && styles.primaryBtnDisabled]}
          >
            <Text style={styles.primaryBtnText}>
              {submitting
                ? 'PLEASE WAIT...'
                : mode === 'login'
                ? 'SIGN IN'
                : 'CREATE ACCOUNT'}
            </Text>
          </PressableScale>

          <PressableScale
            onPress={handleGuestBrowse}
            accessibilityLabel="Continue as guest"
            style={styles.guestBtn}
          >
            <Text style={styles.guestBtnText}>CONTINUE AS GUEST</Text>
          </PressableScale>

          {mode === 'login' ? (
            <View style={styles.demoBox}>
              <Text style={styles.demoLabel}>DEMO ACCOUNT</Text>
              <Text style={styles.demoValue}>demo@ensta.fr · password123</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
  },
  topNav: {
    marginBottom: spacing.sm,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandBlock: {
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.lg,
    marginTop: spacing.xs,
  },
  brandTag: {
    ...typography.monoMeta,
    color: colors.plasma,
    fontSize: 9,
    marginTop: spacing.xs,
  },
  headline: {
    ...typography.displayTitle,
    color: colors.bone,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  subhead: {
    ...typography.bodySmall,
    color: colors.fog,
    textAlign: 'center',
    marginTop: spacing.xs,
    maxWidth: 300,
  },
  card: {
    backgroundColor: colors.coal,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.xl,
    padding: spacing.md,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.ink,
    borderRadius: radii.pill,
    padding: 4,
    marginBottom: spacing.md,
  },
  segmentBtn: {
    flex: 1,
    minHeight: 40,
    borderRadius: radii.pill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: colors.plasma,
  },
  segmentText: {
    ...typography.monoLabel,
    fontSize: 10,
  },
  segmentTextActive: {
    color: colors.ink,
  },
  segmentTextInactive: {
    color: colors.fog,
  },
  promptBanner: {
    borderWidth: borders.hairline,
    borderColor: colors.plasma,
    backgroundColor: colors.ink,
    borderRadius: radii.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  promptText: {
    ...typography.monoMeta,
    color: colors.plasma,
  },
  errorBanner: {
    borderWidth: borders.hairline,
    borderColor: colors.ember,
    backgroundColor: colors.ink,
    borderRadius: radii.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  errorBannerText: {
    ...typography.monoMeta,
    color: colors.ember,
  },
  primaryBtn: {
    marginTop: spacing.xs,
    minHeight: layout.touchTarget + 4,
    backgroundColor: colors.plasma,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnDisabled: {
    opacity: 0.7,
  },
  primaryBtnText: {
    ...typography.monoLabel,
    fontSize: 13,
    color: colors.ink,
  },
  guestBtn: {
    marginTop: spacing.sm,
    minHeight: layout.touchTarget,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    borderRadius: radii.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guestBtnText: {
    ...typography.monoLabel,
    fontSize: 11,
    color: colors.bone,
  },
  demoBox: {
    marginTop: spacing.md,
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.ink,
    borderWidth: borders.hairline,
    borderColor: colors.steel,
    alignItems: 'center',
  },
  demoLabel: {
    ...typography.monoMeta,
    fontSize: 8,
    color: colors.fog,
  },
  demoValue: {
    ...typography.monoBody,
    color: colors.bone,
    marginTop: 2,
  },
});
