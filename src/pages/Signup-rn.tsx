import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Button } from '@/components/ui/button-rn';
import { Input } from '@/components/ui/input-rn';
import { useI18n } from '@/i18n/index-rn';
import { useAuth } from '@/contexts/AuthContext-rn';

type NavigationProp = StackNavigationProp<any>;

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreed: false,
  });
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const { t } = useI18n();
  const { signUp } = useAuth();

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSignup = async () => {
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPassword = formData.password.trim();
    const trimmedConfirmPassword = formData.confirmPassword.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPassword || !trimmedConfirmPassword) {
      Alert.alert(t('signup.errors.fillFields') || 'Error', 'Please fill in all fields');
      return;
    }

    if (trimmedName.length < 2) {
      Alert.alert('Invalid Name', 'Name must be at least 2 characters long');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address');
      return;
    }

    if (trimmedPassword.length < 6) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters long');
      return;
    }

    if (!/(?=.*[a-zA-Z])(?=.*[0-9])/.test(trimmedPassword)) {
      Alert.alert('Weak Password', 'Password should contain both letters and numbers');
      return;
    }

    if (trimmedPassword !== trimmedConfirmPassword) {
      Alert.alert("Passwords Don't Match", 'Please make sure both passwords are identical');
      return;
    }

    if (!formData.agreed) {
      Alert.alert('Terms Required', 'Please agree to the terms and conditions to continue');
      return;
    }

    setLoading(true);
    try {
      const { error } = await signUp(trimmedEmail, trimmedPassword, trimmedName);
      if (error) {
        Alert.alert('Signup Failed', error.message || 'Could not create account');
        return;
      }
      Alert.alert(
        t('signup.errors.accountCreatedTitle') || 'Account Created! 🎉',
        'Please check your email and verify your account. Then you can login.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    } catch (err) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="shield-checkmark" size={64} color="#0EA5E9" />
          </View>
          <Text style={styles.title}>{t('signup.title') || 'Create Account'}</Text>
          <Text style={styles.subtitle}>{t('signup.subtitle') || 'Sign up to get started'}</Text>
        </View>

        <View style={styles.form}>
          <Input label={t('signup.name') || 'Full Name'} value={formData.name} onChangeText={(v) => handleChange('name', v)} placeholder="Enter your full name" autoCapitalize="words" />
          <Input label={t('signup.email') || 'Email'} value={formData.email} onChangeText={(v) => handleChange('email', v)} placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" />
          <Input label={t('signup.password') || 'Password'} value={formData.password} onChangeText={(v) => handleChange('password', v)} placeholder="Create a password" secureTextEntry autoCapitalize="none" />
          <Input label={t('signup.confirmPassword') || 'Confirm Password'} value={formData.confirmPassword} onChangeText={(v) => handleChange('confirmPassword', v)} placeholder="Confirm your password" secureTextEntry autoCapitalize="none" />

          <TouchableOpacity style={styles.checkboxContainer} onPress={() => handleChange('agreed', !formData.agreed)}>
            <View style={[styles.checkbox, formData.agreed && styles.checkboxChecked]}>
              {formData.agreed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>{t('signup.agreeTerms') || 'I agree to the Terms and Conditions'}</Text>
          </TouchableOpacity>

          <Button onPress={handleSignup} loading={loading} disabled={loading} style={styles.signupButton}>{t('signup.signUp') || 'Sign Up'}</Button>

          <View style={styles.footer}>
            <Text style={styles.footerText}>{t('signup.haveAccount') || 'Already have an account? '}</Text>
            <Button variant="link" onPress={() => navigation.navigate('Login')} style={styles.loginLink}>{t('signup.signIn') || 'Sign In'}</Button>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 32 },
  iconContainer: { marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#6B7280' },
  form: { width: '100%' },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  checkboxChecked: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  checkboxLabel: { flex: 1, fontSize: 14, color: '#374151' },
  signupButton: { marginTop: 8, marginBottom: 24 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontSize: 14, color: '#6B7280' },
  loginLink: { padding: 0 },
});

export default Signup;
