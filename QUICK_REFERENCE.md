# Quick Reference: Web to React Native

## 🔄 Element Conversions

```tsx
// WEB                          REACT NATIVE
<div>                    →      <View>
<span>, <p>, <h1-h6>     →      <Text>
<button>                 →      <TouchableOpacity> + <Text>
<input>                  →      <TextInput>
<img>                    →      <Image>
<a href>                 →      <TouchableOpacity> + navigation
<ul>, <ol>               →      <FlatList> or <ScrollView>
<section>                →      <View>
<header>                 →      <View>
```

## 🎨 Style Conversions

```tsx
// WEB (Tailwind)
<div className="bg-blue-500 text-white p-4 rounded-lg">

// REACT NATIVE
<View style={styles.container}>
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0EA5E9',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
  },
});
```

### Common CSS Properties
```tsx
// Flexbox (same in RN!)
flex: 1
flexDirection: 'row' | 'column'
justifyContent: 'center' | 'flex-start' | 'flex-end' | 'space-between'
alignItems: 'center' | 'flex-start' | 'flex-end' | 'stretch'

// Spacing
padding: 16
paddingHorizontal: 16
paddingVertical: 16
margin: 16
marginBottom: 16

// Borders
borderRadius: 12
borderWidth: 1
borderColor: '#E5E7EB'

// Shadows (iOS)
shadowColor: '#000'
shadowOffset: { width: 0, height: 2 }
shadowOpacity: 0.1
shadowRadius: 4

// Shadows (Android)
elevation: 3
```

## 🧭 Navigation

```tsx
// WEB (React Router)
import { useNavigate, Link } from 'react-router-dom';
const navigate = useNavigate();
navigate('/dashboard');
<Link to="/profile">Profile</Link>

// REACT NATIVE (React Navigation)
import { useNavigation } from '@react-navigation/native';
const navigation = useNavigation();
navigation.navigate('Dashboard');
<TouchableOpacity onPress={() => navigation.navigate('Profile')}>
  <Text>Profile</Text>
</TouchableOpacity>
```

## 💾 Storage

```tsx
// WEB
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');
localStorage.removeItem('key');

// REACT NATIVE (AsyncStorage - async!)
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');
await AsyncStorage.removeItem('key');
```

## 📝 Forms

```tsx
// WEB
<input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Email"
/>

// REACT NATIVE
<TextInput
  value={email}
  onChangeText={setEmail}
  placeholder="Email"
  keyboardType="email-address"
  autoCapitalize="none"
  style={styles.input}
/>
```

### Keyboard Types
```tsx
keyboardType="default"           // Standard keyboard
keyboardType="email-address"     // Email keyboard
keyboardType="numeric"           // Number pad
keyboardType="phone-pad"         // Phone number pad
keyboardType="number-pad"        // Number pad (iOS)
keyboardType="decimal-pad"       // Decimal pad
```

### Auto-capitalize Options
```tsx
autoCapitalize="none"           // No auto-capitalization
autoCapitalize="sentences"      // First letter of sentences
autoCapitalize="words"          // First letter of words
autoCapitalize="characters"     // All characters
```

## 🖼️ Images

```tsx
// WEB
<img src="/logo.png" alt="Logo" />
<img src={imageUrl} alt="Profile" />

// REACT NATIVE
<Image source={require('./logo.png')} style={styles.logo} />
<Image source={{ uri: imageUrl }} style={styles.profile} />
```

## 🎯 Icons

```tsx
// WEB (Lucide React)
import { Home, User, Settings } from 'lucide-react';
<Home className="w-6 h-6" />

// REACT NATIVE (Expo Vector Icons)
import { Ionicons } from '@expo/vector-icons';
<Ionicons name="home" size={24} color="#000" />
<Ionicons name="person" size={24} color="#000" />
<Ionicons name="settings" size={24} color="#000" />
```

### Common Icon Names (Ionicons)
```tsx
home / home-outline
person / person-outline
settings / settings-outline
menu / menu-outline
search / search-outline
heart / heart-outline
star / star-outline
cart / cart-outline
add / add-circle
close / close-circle
checkmark / checkmark-circle
alert / alert-circle
location / location-outline
map / map-outline
mail / mail-outline
call / call-outline
time / time-outline
calendar / calendar-outline
camera / camera-outline
image / image-outline
```

## 📜 Lists

```tsx
// WEB
<div>
  {items.map(item => (
    <div key={item.id}>{item.name}</div>
  ))}
</div>

// REACT NATIVE (Short lists)
<ScrollView>
  {items.map(item => (
    <View key={item.id}>
      <Text>{item.name}</Text>
    </View>
  ))}
</ScrollView>

// REACT NATIVE (Long lists - virtualized)
<FlatList
  data={items}
  renderItem={({ item }) => (
    <View>
      <Text>{item.name}</Text>
    </View>
  )}
  keyExtractor={item => item.id}
/>
```

## ⌨️ Keyboard Handling

```tsx
import { KeyboardAvoidingView, Platform } from 'react-native';

<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
>
  <ScrollView keyboardShouldPersistTaps="handled">
    {/* Your form here */}
  </ScrollView>
</KeyboardAvoidingView>
```

## 🔔 Alerts/Toasts

```tsx
// WEB (Custom toast library)
toast({
  title: "Success",
  description: "Action completed"
});

// REACT NATIVE (Built-in Alert)
import { Alert } from 'react-native';

Alert.alert("Success", "Action completed");

Alert.alert(
  "Confirm",
  "Are you sure?",
  [
    { text: "Cancel", style: "cancel" },
    { text: "OK", onPress: () => console.log("OK") }
  ]
);
```

## 🎨 Platform-Specific Code

```tsx
import { Platform, StyleSheet } from 'react-native';

// Check platform
if (Platform.OS === 'ios') {
  // iOS specific code
}

// Platform-specific styles
const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        paddingTop: 20,
      },
      android: {
        paddingTop: 0,
      },
    }),
  },
});

// Platform-specific values
const fontSize = Platform.OS === 'ios' ? 16 : 14;
```

## 📏 Dimensions

```tsx
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;
```

## 🔒 Safe Area

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView style={{ flex: 1 }}>
  {/* Content */}
</SafeAreaView>

// Or specific edges
<SafeAreaView edges={['top', 'left', 'right']}>
  {/* Content */}
</SafeAreaView>
```

## 🎯 TouchableOpacity vs Button

```tsx
// Basic Button
import { Button } from 'react-native';
<Button title="Click Me" onPress={() => {}} />

// Custom Styled Button (Recommended)
import { TouchableOpacity, Text } from 'react-native';
<TouchableOpacity 
  style={styles.button}
  onPress={() => {}}
  activeOpacity={0.7}
>
  <Text style={styles.buttonText}>Click Me</Text>
</TouchableOpacity>
```

## 🔄 Loading States

```tsx
import { ActivityIndicator } from 'react-native';

<ActivityIndicator size="large" color="#0EA5E9" />

// With conditional rendering
{loading ? (
  <ActivityIndicator size="large" color="#0EA5E9" />
) : (
  <View>{/* Your content */}</View>
)}
```

## 📱 Status Bar

```tsx
import { StatusBar } from 'expo-status-bar';

// In your component
<StatusBar style="auto" />  // Auto based on theme
<StatusBar style="light" /> // White text
<StatusBar style="dark" />  // Black text
```

## 🎨 Gradients

```tsx
// Install: npx expo install expo-linear-gradient
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#0EA5E9', '#3B82F6']}
  style={styles.gradient}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
>
  <Text style={styles.text}>Gradient Background</Text>
</LinearGradient>
```

## 🚀 Quick Tips

1. **Always use StyleSheet.create()** for performance
2. **Use flex: 1** to make components fill available space
3. **Test on both iOS and Android** - they can look different
4. **Use SafeAreaView** to avoid notches and status bars
5. **Wrap forms in KeyboardAvoidingView** for better UX
6. **Use FlatList for long lists** (virtualized, better performance)
7. **All storage is async** - use await with AsyncStorage
8. **Navigation is imperative** - use navigation.navigate()
9. **No className** - only style prop with objects
10. **Text must be in <Text>** - can't put text directly in <View>

## ⚡ Performance Tips

```tsx
// Use memo for expensive renders
const MemoizedComponent = React.memo(MyComponent);

// Use callback to prevent recreating functions
const handlePress = useCallback(() => {
  // handler code
}, [dependencies]);

// Use useMemo for expensive calculations
const expensiveValue = useMemo(() => {
  return calculateExpensiveValue(data);
}, [data]);

// Use FlatList instead of ScrollView for long lists
<FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={item => item.id}
  initialNumToRender={10}
  maxToRenderPerBatch={10}
  windowSize={10}
/>
```

This is your quick reference! Keep it handy while converting components. 🚀
