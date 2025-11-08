# React to React Native Conversion Guide for SecureYou App

## 📋 Overview

This guide details the conversion of the SecureYou React web app to a React Native mobile app using Expo. The conversion maintains all business logic, state management, and functionality while adapting the UI for mobile platforms.

## ✅ Completed Work

### 1. **Project Structure Setup**
- ✅ Created `package-expo.json` with React Native and Expo dependencies
- ✅ Created `app.json` with Expo configuration
- ✅ Updated `babel.config.js` for Expo
- ✅ Created `index.js` as the entry point for Expo

### 2. **Core Infrastructure**
- ✅ Converted `App.tsx` to use React Navigation instead of React Router
- ✅ Implemented Stack Navigator for auth flows
- ✅ Implemented Bottom Tab Navigator for main app screens
- ✅ Set up proper navigation structure with authenticated and unauthenticated routes

### 3. **Storage & State Management**
- ✅ Converted `i18n/index.tsx` to use AsyncStorage instead of localStorage
- ✅ Converted `lib/supabase.ts` to use AsyncStorage for session persistence
- ✅ Updated `AuthContext.tsx` to work with React Native (removed window references)

### 4. **UI Components**
- ✅ Created `button-rn.tsx` - React Native Button component with variants
- ✅ Created `input-rn.tsx` - React Native TextInput with label and error support
- ✅ Created `card-rn.tsx` - React Native Card components
- ✅ All components use StyleSheet instead of Tailwind CSS

### 5. **Page Components**
- ✅ Converted `Login.tsx` to React Native with proper keyboard handling
- ✅ Converted `Dashboard.tsx` with native UI elements
- ✅ Created `Splash-rn.tsx` for loading screen
- ✅ Created stubs for all other pages (Signup, Contacts, Map, etc.)

### 6. **Icons**
- ✅ Replaced Lucide React icons with `@expo/vector-icons` (Ionicons)

## 📝 Key Conversion Patterns

### HTML to React Native Element Mapping

```
HTML Element          →  React Native Component
--------------------     -----------------------
<div>                 →  <View>
<span>, <p>, <h1-h6>  →  <Text>
<button>              →  <TouchableOpacity>
<input>               →  <TextInput>
<img>                 →  <Image>
<a>                   →  <TouchableOpacity> + navigation
<ul>, <ol>            →  <FlatList> or <ScrollView>
```

### CSS to StyleSheet Conversion

**Before (Web - Tailwind):**
```tsx
<div className="bg-primary text-white p-4 rounded-lg shadow-md">
  <h2 className="text-2xl font-bold">Title</h2>
</div>
```

**After (React Native):**
```tsx
<View style={styles.container}>
  <Text style={styles.title}>Title</Text>
</View>

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0EA5E9',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Android shadow
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
```

### Navigation Conversion

**Before (React Router):**
```tsx
import { useNavigate, useLocation } from 'react-router-dom';

const Component = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  return <button onClick={() => navigate('/dashboard')}>Go</button>;
};
```

**After (React Navigation):**
```tsx
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity, Text } from 'react-native';

const Component = () => {
  const navigation = useNavigation();
  
  return (
    <TouchableOpacity onPress={() => navigation.navigate('Dashboard')}>
      <Text>Go</Text>
    </TouchableOpacity>
  );
};
```

### Storage Conversion

**Before (Web):**
```tsx
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');
```

**After (React Native):**
```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';

await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');
```

### Form Handling

**Before (Web):**
```tsx
<input
  type="email"
  className="border p-2 rounded"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

**After (React Native):**
```tsx
<TextInput
  style={styles.input}
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  autoCapitalize="none"
  autoCorrect={false}
/>
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
# Install all Expo dependencies
npm install --legacy-peer-deps
```

### 2. Configure Environment Variables

Update `app.json` to include your Supabase credentials:

```json
{
  "expo": {
    "extra": {
      "supabaseUrl": "YOUR_SUPABASE_URL",
      "supabaseAnonKey": "YOUR_SUPABASE_ANON_KEY"
    }
  }
}
```

### 3. Run the App

```bash
# Start Expo development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

## 📱 Component Conversion Checklist

For each remaining page component, follow these steps:

### Step 1: Replace Imports
```tsx
// Remove
import { useNavigate } from 'react-router-dom';

// Add
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
```

### Step 2: Convert HTML Elements
- Replace all `<div>` with `<View>`
- Replace all text elements with `<Text>`
- Replace `<button>` or clickable elements with `<TouchableOpacity>`
- Wrap scrollable content in `<ScrollView>`

### Step 3: Convert Styling
- Remove all `className` props
- Create StyleSheet at the bottom of the file
- Apply styles using `style` prop
- Use flexbox (default in React Native)

### Step 4: Update Navigation
- Change `navigate('/path')` to `navigation.navigate('ScreenName')`
- Use route params instead of URL params: `navigation.navigate('Screen', { id: 123 })`

### Step 5: Handle Forms
- Use `<TextInput>` for inputs
- Wrap forms in `<KeyboardAvoidingView>` for iOS
- Add `keyboardShouldPersistTaps="handled"` to ScrollView

### Step 6: Replace Icons
```tsx
// Before
import { Home, User, Settings } from 'lucide-react';
<Home className="w-6 h-6" />

// After
import { Ionicons } from '@expo/vector-icons';
<Ionicons name="home" size={24} color="#000" />
```

## 📄 Remaining Pages to Convert

Each of these needs full conversion following the patterns above:

1. **Signup-rn.tsx** - Follow `Login-rn.tsx` pattern
2. **Setup-rn.tsx** - Form with profile setup
3. **Map-rn.tsx** - Use `expo-location` and `react-native-maps`
4. **Contacts-rn.tsx** - List with FlatList
5. **ContactsNew-rn.tsx** - Form component
6. **ContactsEdit-rn.tsx** - Form with pre-filled data
7. **Incidents-rn.tsx** - List of incidents
8. **IncidentDetail-rn.tsx** - Detail view
9. **Settings-rn.tsx** - Settings list
10. **Silent-rn.tsx** - Toggle and info
11. **Help-rn.tsx** - Information screen

## 🎨 Common Styling Patterns

### Colors Used
```tsx
const colors = {
  primary: '#0EA5E9',
  secondary: '#F3F4F6',
  danger: '#EF4444',
  warning: '#F59E0B',
  success: '#10B981',
  text: '#1F2937',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  background: '#F9FAFB',
};
```

### Common Style Patterns
```tsx
const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: '#0EA5E9',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
```

## ⚠️ Important Notes

### 1. No Web APIs
- ❌ Don't use `document`, `window`, or `localStorage`
- ✅ Use AsyncStorage, Expo APIs, or React Native libraries

### 2. Styling Differences
- ❌ No CSS classes or Tailwind
- ✅ Use StyleSheet or inline styles
- All layouts use Flexbox by default
- Use `elevation` for Android shadows, `shadow*` props for iOS

### 3. Navigation
- Routes become screen names
- Pass data via route params, not URL
- Use navigation hooks, not `<Link>` components

### 4. Forms
- Handle keyboard behavior explicitly
- Use appropriate `keyboardType` for inputs
- Add proper `autoCapitalize` and `autoCorrect` settings

### 5. Lists
- Use `FlatList` for long lists (virtualized)
- Use `ScrollView` for short lists

### 6. Images
- Use `<Image>` component from React Native
- Use `require()` for local images
- Use `uri` prop for remote images

## 🔧 Troubleshooting

### Issue: AsyncStorage not working
**Solution:** Make sure it's installed:
```bash
npx expo install @react-native-async-storage/async-storage
```

### Issue: Navigation not working
**Solution:** Ensure NavigationContainer wraps your app in App.tsx

### Issue: Icons not showing
**Solution:** Use Ionicons from @expo/vector-icons (included with Expo)

### Issue: Styles not applying
**Solution:** Check that StyleSheet.create() is used and styles are objects, not strings

## 📚 Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [React Native Elements](https://reactnativeelements.com/)

## ✨ Next Steps

1. Install all dependencies using the package-expo.json
2. Convert remaining page components one by one
3. Test navigation flow
4. Add proper error handling
5. Implement platform-specific code where needed
6. Test on both iOS and Android
7. Add proper TypeScript types for navigation
8. Optimize performance with useMemo/useCallback where needed

## 📞 Example: Converting Contacts Page

See `src/pages/Contacts.tsx` (web) and create `src/pages/Contacts-rn.tsx` following this pattern:

```tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Contacts = () => {
  const navigation = useNavigation();
  const [contacts, setContacts] = useState([]);

  const renderContact = ({ item }) => (
    <TouchableOpacity
      style={styles.contactCard}
      onPress={() => navigation.navigate('ContactsEdit', { contact: item })}
    >
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{item.name}</Text>
        <Text style={styles.contactPhone}>{item.phone}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Emergency Contacts</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('ContactsNew')}
        >
          <Ionicons name="add-circle" size={32} color="#0EA5E9" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={contacts}
        renderItem={renderContact}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  list: {
    padding: 20,
  },
  contactCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: '#6B7280',
  },
});

export default Contacts;
```

This guide should help you complete the conversion of all remaining pages! 🎉
