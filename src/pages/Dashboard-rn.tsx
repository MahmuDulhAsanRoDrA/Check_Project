import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useI18n } from '@/i18n/index-rn';
import useProfile from '@/hooks/use-profile';

type NavigationProp = StackNavigationProp<any>;

const Dashboard = () => {
  const [isSOS, setIsSOS] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const { t } = useI18n();
  const { profile } = useProfile();

  const initials = (profile?.name || '')
    .split(' ')
    .map((s) => s[0] || '')
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const frontName =
    (profile?.name || '').split(' ')[0] || profile?.name || '';

  const handleSOSPress = () => {
    if (!isSOS) {
      setIsSOS(true);
      Alert.alert(
        t('dashboard.sosSent') || 'SOS Alert Sent!',
        t('dashboard.sosSentDescription') ||
          'Emergency contacts have been notified'
      );

      // Auto reset after 10 seconds for demo
      setTimeout(() => setIsSOS(false), 10000);
    } else {
      setIsSOS(false);
      Alert.alert(
        t('dashboard.alertCancelledTitle') || 'Alert Cancelled',
        t('dashboard.alertCancelledMsg') || 'Emergency status cleared'
      );
    }
  };

  const quickActions = [
    {
      icon: 'people',
      label: t('dashboard.addEmergencyContact') || 'Add Emergency Contact',
      onPress: () => navigation.navigate('Contacts'),
      color: '#0EA5E9',
      bgColor: '#E0F2FE',
    },
    {
      icon: 'notifications-off',
      label: t('dashboard.enableSilentMode') || 'Enable Silent Mode',
      onPress: () => navigation.navigate('Silent'),
      color: '#F59E0B',
      bgColor: '#FEF3C7',
    },
    {
      icon: 'location',
      label: t('dashboard.liveLocation') || 'Live Location',
      onPress: () => navigation.navigate('Map'),
      color: '#10B981',
      bgColor: '#D1FAE5',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View>
              <Text style={styles.greeting}>{frontName}</Text>
              <Text style={styles.location}>
                {profile?.address?.split(',')[0] ?? 'Mirpur, Dhaka'}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: isSOS ? '#FEE2E2' : '#D1FAE5' },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: isSOS ? '#DC2626' : '#059669' },
              ]}
            >
              {isSOS ? 'SOS Active' : 'Safe'}
            </Text>
          </View>
        </View>

        {/* SOS Button */}
        <View style={styles.sosContainer}>
          <TouchableOpacity
            onPress={handleSOSPress}
            activeOpacity={0.8}
            style={[
              styles.sosButton,
              isSOS && styles.sosButtonActive,
            ]}
          >
            <Ionicons
              name={isSOS ? 'close-circle' : 'shield-checkmark'}
              size={48}
              color="#FFFFFF"
            />
            <Text style={styles.sosText}>
              {isSOS
                ? t('dashboard.cancelAlert') || 'Cancel Alert'
                : t('dashboard.emergencyHelp') || 'Emergency Help'}
            </Text>
            <Text style={styles.sosSubtext}>
              {isSOS
                ? t('dashboard.tapToCancelAlert') || 'Tap to cancel'
                : t('dashboard.tapForHelp') || 'Hold for 3 seconds'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('dashboard.quickActions') || 'Quick Actions'}
          </Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.actionCard, { backgroundColor: action.bgColor }]}
                onPress={action.onPress}
                activeOpacity={0.7}
              >
                <Ionicons name={action.icon as any} size={32} color={action.color} />
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('dashboard.safetyTips') || 'Safety Tips'}
          </Text>
          <View style={styles.tipsCard}>
            <Ionicons name="information-circle" size={24} color="#0EA5E9" />
            <Text style={styles.tipsText}>
              {t('dashboard.safetyTipsDescription') ||
                'Always share your location with trusted contacts when traveling alone'}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0EA5E9',
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  location: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sosContainer: {
    padding: 20,
    alignItems: 'center',
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#0EA5E9',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sosButtonActive: {
    backgroundColor: '#DC2626',
  },
  sosText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
    textAlign: 'center',
  },
  sosSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
    opacity: 0.9,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: '30%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
    textAlign: 'center',
  },
  tipsCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tipsText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    marginLeft: 12,
    lineHeight: 20,
  },
});

export default Dashboard;
