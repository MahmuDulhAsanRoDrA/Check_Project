import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Button } from '@/components/ui/button-rn';
import { Input } from '@/components/ui/input-rn';
import { useI18n } from '@/i18n/index-rn';
import { useAuth } from '@/contexts/AuthContext-rn';

type NavigationProp = StackNavigationProp<any>;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const { t } = useI18n();
  const { signIn } = useAuth();

  const handleLogin = async () => {
    // Trim whitespace
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    // Validate required fields
    if (!trimmedEmail || !trimmedPassword) {
      Alert.alert(
        t('login.errors.fillFields') || 'Error',
        'Please fill in all fields'
      );
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const { error } = await signIn(trimmedEmail, trimmedPassword);

      if (error) {
        Alert.alert('Login Failed', error.message || 'Invalid email or password');
        return;
      }

      Alert.alert(
        t('login.errors.welcomeBackTitle') || 'Welcome back!',
        t('login.errors.welcomeBackMsg') || "You've successfully logged in"
      );
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="shield-checkmark" size={64} color="#0EA5E9" />
          </View>
          <Text style={styles.title}>{t('login.title') || 'Welcome Back'}</Text>
          <Text style={styles.subtitle}>
            {t('login.subtitle') || 'Sign in to continue'}
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label={t('login.email') || 'Email'}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label={t('login.password') || 'Password'}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            autoCapitalize="none"
          />

          <Button
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.loginButton}
          >
            {t('login.signIn') || 'Sign In'}
          </Button>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {t('login.noAccount') || "Don't have an account? "}
            </Text>
            <Button
              variant="link"
              onPress={() => navigation.navigate('Signup')}
              style={styles.signupLink}
            >
              {t('login.signUp') || 'Sign Up'}
            </Button>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  form: {
    width: '100%',
  },
  loginButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
  },
  signupLink: {
    padding: 0,
  },
});

export default Login;
