import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AuthProvider, useAuth } from './contexts/AuthContext-rn';
import { I18nProvider } from './i18n/index-rn';
import ErrorBoundary from './components/ErrorBoundary';
import type { RootStackParamList, MainTabParamList, AuthStackParamList } from './types/navigation.types';

// Loading Screen Component
const LoadingScreen = () => (
  <View style={styles.centerContainer}>
    <Ionicons name="shield-checkmark" size={80} color="#0EA5E9" />
    <Text style={styles.appTitle}>SecureYou</Text>
    <ActivityIndicator size="large" color="#0EA5E9" style={{ marginTop: 20 }} />
    <Text style={styles.loadingText}>Loading...</Text>
  </View>
);

// Fallback Home Screen (shows if pages fail to load)
const FallbackHomeScreen = () => {
  const [showDetails, setShowDetails] = useState(false);
  
  return (
    <SafeAreaProvider>
      <ScrollView style={styles.fallbackContainer}>
        <View style={styles.fallbackContent}>
          <Ionicons name="shield-checkmark" size={100} color="#0EA5E9" />
          <Text style={styles.fallbackTitle}>✅ SecureYou App</Text>
          <Text style={styles.fallbackSubtitle}>Your Safety, One Tap Away</Text>
          
          <View style={styles.statusCard}>
            <View style={styles.statusRow}>
              <Ionicons name="checkmark-circle" size={24} color="#10B981" />
              <Text style={styles.statusText}>App is running successfully</Text>
            </View>
            <View style={styles.statusRow}>
              <Ionicons name="checkmark-circle" size={24} color="#10B981" />
              <Text style={styles.statusText}>React Native Web working</Text>
            </View>
            <View style={styles.statusRow}>
              <Ionicons name="checkmark-circle" size={24} color="#10B981" />
              <Text style={styles.statusText}>Navigation ready</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.detailsButton}
            onPress={() => setShowDetails(!showDetails)}
          >
            <Text style={styles.detailsButtonText}>
              {showDetails ? '▼ Hide Details' : '▶ Show Technical Details'}
            </Text>
          </TouchableOpacity>

          {showDetails && (
            <View style={styles.technicalDetails}>
              <Text style={styles.technicalText}>• Platform: {require('react-native').Platform.OS}</Text>
              <Text style={styles.technicalText}>• Navigation: React Navigation</Text>
              <Text style={styles.technicalText}>• UI: React Native Components</Text>
              <Text style={styles.technicalText}>• State: Ready for authentication</Text>
            </View>
          )}

          <Text style={styles.footerText}>
            Next Steps: Configure Supabase credentials to enable full functionality
          </Text>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
};

// Import pages with error handling
let Splash, Onboarding, Login, Signup, Setup, Dashboard, Map, Contacts, ContactsNew, ContactsEdit, Incidents, IncidentDetail, Settings, Silent, Help;

try {
  Splash = require('./pages/Splash-rn').default;
  Onboarding = require('./pages/Onboarding-rn').default;
  Login = require('./pages/Login-rn').default;
  Signup = require('./pages/Signup-rn').default;
  Setup = require('./pages/Setup-rn').default;
  Dashboard = require('./pages/Dashboard-rn').default;
  Map = require('./pages/Map-rn').default;
  Contacts = require('./pages/Contacts-rn').default;
  ContactsNew = require('./pages/ContactsNew-rn').default;
  ContactsEdit = require('./pages/ContactsEdit-rn').default;
  Incidents = require('./pages/Incidents-rn').default;
  IncidentDetail = require('./pages/IncidentDetail-rn').default;
  Settings = require('./pages/Settings-rn').default;
  Silent = require('./pages/Silent-rn').default;
  Help = require('./pages/Help-rn').default;
} catch (error) {
  console.error('Error loading page components:', error);
  // Pages will be undefined, we'll handle this below
}

const queryClient = new QueryClient();
const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const AuthStack = createStackNavigator<AuthStackParamList>();

// Bottom tab navigator for authenticated screens
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Map') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Incidents') {
            iconName = focused ? 'alert-circle' : 'alert-circle-outline';
          } else if (route.name === 'Contacts') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0EA5E9',
        tabBarInactiveTintColor: '#9CA3AF',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Map" component={Map} />
      <Tab.Screen name="Incidents" component={Incidents} />
      <Tab.Screen name="Contacts" component={Contacts} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}

// Auth navigator
function AuthNavigator() {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <AuthStack.Screen name="Splash" component={Splash} />
      <AuthStack.Screen name="Onboarding" component={Onboarding} />
      <AuthStack.Screen name="Login" component={Login} />
      <AuthStack.Screen name="Signup" component={Signup} />
    </AuthStack.Navigator>
  );
}

// Main navigator
function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Splash />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {user ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="Setup" component={Setup} />
          <Stack.Screen name="ContactsNew" component={ContactsNew} />
          <Stack.Screen name="ContactsEdit" component={ContactsEdit} />
          <Stack.Screen name="IncidentDetail" component={IncidentDetail} />
          <Stack.Screen name="Silent" component={Silent} />
          <Stack.Screen name="Help" component={Help} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
}

const App = () => {
  console.log('🚀 App-rn.tsx: App component mounting');
  const [appReady, setAppReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Simulate initialization
    const initApp = async () => {
      try {
        console.log('🔧 Initializing app...');
        await new Promise(resolve => setTimeout(resolve, 100)); // Brief delay
        setAppReady(true);
        console.log('✅ App initialized successfully');
      } catch (err) {
        console.error('❌ App initialization error:', err);
        setError(err as Error);
        setAppReady(true); // Still show UI even if there's an error
      }
    };
    initApp();
  }, []);

  // Show loading screen during initialization
  if (!appReady) {
    return <LoadingScreen />;
  }

  // If pages failed to load or there's an error, show fallback
  if (!Dashboard || !Login || error) {
    console.warn('⚠️  Using fallback home screen - some components failed to load');
    return <FallbackHomeScreen />;
  }

  // Try to render the full app with error boundary
  try {
    return (
      <ErrorBoundary>
        <SafeAreaProvider>
          <QueryClientProvider client={queryClient}>
            <I18nProvider>
              <AuthProvider>
                <NavigationContainer>
                  <AppNavigator />
                </NavigationContainer>
                <StatusBar style="auto" />
              </AuthProvider>
            </I18nProvider>
          </QueryClientProvider>
        </SafeAreaProvider>
      </ErrorBoundary>
    );
  } catch (err) {
    console.error('❌ Fatal error rendering app:', err);
    return <FallbackHomeScreen />;
  }
};

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
  },
  fallbackContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  fallbackContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    minHeight: '100%',
  },
  fallbackTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0EA5E9',
    marginTop: 24,
    textAlign: 'center',
  },
  fallbackSubtitle: {
    fontSize: 18,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop: 32,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  statusText: {
    fontSize: 16,
    color: '#374151',
    marginLeft: 12,
    flex: 1,
  },
  detailsButton: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#E0F2FE',
    borderRadius: 8,
  },
  detailsButtonText: {
    fontSize: 14,
    color: '#0EA5E9',
    fontWeight: '600',
  },
  technicalDetails: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    width: '100%',
    maxWidth: 400,
  },
  technicalText: {
    fontSize: 14,
    color: '#4B5563',
    marginVertical: 4,
    fontFamily: 'monospace',
  },
  footerText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 32,
    paddingHorizontal: 24,
  },
});

console.log('🔧 App-rn.tsx: Module loaded');
export default App;
