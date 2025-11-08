# SecureYou Mobile App - React Native Setup

## 🎯 Quick Start

This React Native mobile app is converted from the web version. Follow these steps to get started:

### Prerequisites

- Node.js 18+ installed
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac only) or Android Studio (for Android emulator)
- Expo Go app on your physical device (optional)

### Installation

1. **Install Dependencies**

```bash
# Use the Expo package.json
npm install --legacy-peer-deps
```

2. **Configure Environment Variables**

Edit `app.json` and add your Supabase credentials:

```json
{
  "expo": {
    "extra": {
      "supabaseUrl": "YOUR_SUPABASE_URL_HERE",
      "supabaseAnonKey": "YOUR_SUPABASE_ANON_KEY_HERE"
    }
  }
}
```

Or create an `app.config.js`:

```javascript
export default {
  expo: {
    name: "SecureYou",
    slug: "secure-you",
    // ... other config
    extra: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    },
  },
};
```

3. **Run the App**

```bash
# Start Expo dev server
npx expo start

# Or for specific platforms
npx expo start --ios      # iOS Simulator
npx expo start --android  # Android Emulator
npx expo start --web      # Web browser (limited support)
```

4. **Scan QR Code**

- Open Expo Go app on your phone
- Scan the QR code from the terminal
- App will load on your device

## 📁 Project Structure

```
src/
├── App-rn.tsx                    # Main React Native app with navigation
├── components/
│   └── ui/
│       ├── button-rn.tsx         # Button component
│       ├── input-rn.tsx          # Input component
│       └── card-rn.tsx           # Card components
├── contexts/
│   └── AuthContext-rn.tsx        # Auth context with AsyncStorage
├── i18n/
│   └── index-rn.tsx              # i18n with AsyncStorage
├── lib/
│   └── supabase-rn.ts            # Supabase client for RN
├── pages/
│   ├── Login-rn.tsx              # ✅ Converted
│   ├── Dashboard-rn.tsx          # ✅ Converted
│   ├── Splash-rn.tsx             # ✅ Converted
│   ├── Signup-rn.tsx             # 🚧 TODO
│   ├── Contacts-rn.tsx           # 🚧 TODO
│   └── ... (other pages)         # 🚧 TODO
└── services/
    └── api.ts                    # API service (shared with web)
```

## 🔄 Web vs Mobile Files

- **Web files**: `*.tsx` (e.g., `App.tsx`, `Login.tsx`)
- **Mobile files**: `*-rn.tsx` (e.g., `App-rn.tsx`, `Login-rn.tsx`)

## ✅ Completed Components

- ✅ App structure with React Navigation
- ✅ Bottom Tab Navigation
- ✅ Stack Navigation for auth flow
- ✅ Login page with form handling
- ✅ Dashboard with SOS button
- ✅ Splash screen
- ✅ Button component
- ✅ Input component
- ✅ Card component
- ✅ AuthContext with AsyncStorage
- ✅ i18n with AsyncStorage
- ✅ Supabase client for React Native

## 🚧 TODO: Pages to Convert

Follow the patterns in `Login-rn.tsx` and `Dashboard-rn.tsx`:

1. `Signup-rn.tsx` - Signup form
2. `Onboarding-rn.tsx` - Onboarding slides
3. `Setup-rn.tsx` - Profile setup
4. `Map-rn.tsx` - Map with user location
5. `Contacts-rn.tsx` - Emergency contacts list
6. `ContactsNew-rn.tsx` - Add new contact
7. `ContactsEdit-rn.tsx` - Edit contact
8. `Incidents-rn.tsx` - Incidents list
9. `IncidentDetail-rn.tsx` - Incident details
10. `Settings-rn.tsx` - App settings
11. `Silent-rn.tsx` - Silent mode
12. `Help-rn.tsx` - Help/FAQ

See `REACT_NATIVE_CONVERSION_GUIDE.md` for detailed conversion instructions.

## 🎨 Styling

- Uses StyleSheet API instead of Tailwind CSS
- All colors and styles defined in StyleSheet.create()
- Flexbox layout (default in React Native)

### Color Scheme

```typescript
const colors = {
  primary: '#0EA5E9',    // Blue
  danger: '#EF4444',     // Red
  warning: '#F59E0B',    // Orange
  success: '#10B981',    // Green
  text: '#1F2937',       // Dark gray
  textMuted: '#6B7280',  // Medium gray
  border: '#E5E7EB',     // Light gray
  background: '#F9FAFB', // Off-white
};
```

## 📦 Key Dependencies

- `expo` - Expo SDK
- `react-native` - React Native core
- `@react-navigation/native` - Navigation
- `@react-navigation/stack` - Stack navigator
- `@react-navigation/bottom-tabs` - Tab navigator
- `@react-native-async-storage/async-storage` - Local storage
- `@supabase/supabase-js` - Supabase client
- `@expo/vector-icons` - Icons (Ionicons)
- `expo-location` - Geolocation API
- `react-native-safe-area-context` - Safe area support

## 🔧 Common Commands

```bash
# Start development server
npx expo start

# Start with cache clear
npx expo start -c

# Run on iOS
npx expo start --ios

# Run on Android
npx expo start --android

# Build for production
eas build --platform ios
eas build --platform android

# Update over-the-air
eas update
```

## 🐛 Troubleshooting

### Issue: "Cannot find module 'react-native'"
**Solution:** Run `npm install` or `npx expo install`

### Issue: "Network error" when starting Expo
**Solution:** Make sure you're on the same WiFi network as your phone

### Issue: Styles not appearing
**Solution:** Make sure you're using `StyleSheet.create()` and not className

### Issue: AsyncStorage not working
**Solution:** Run `npx expo install @react-native-async-storage/async-storage`

### Issue: Navigation not working
**Solution:** Ensure all screen names match exactly in navigation calls

## 📱 Testing

### On Physical Device
1. Install Expo Go from App Store / Play Store
2. Run `npx expo start`
3. Scan QR code with Expo Go app

### On Simulator/Emulator
```bash
# iOS (Mac only)
npx expo start --ios

# Android
npx expo start --android
```

## 🚀 Building for Production

### Using EAS Build (Recommended)

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Configure EAS:
```bash
eas build:configure
```

3. Build:
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android

# Both
eas build --platform all
```

### Traditional Build

```bash
# iOS (requires Mac)
npx expo run:ios --configuration Release

# Android
npx expo run:android --variant release
```

## 📖 Additional Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Conversion Guide](./REACT_NATIVE_CONVERSION_GUIDE.md)

## 🤝 Contributing

When adding new pages:
1. Follow the naming convention: `PageName-rn.tsx`
2. Use TypeScript
3. Follow existing component patterns
4. Use StyleSheet for styling
5. Test on both iOS and Android

## 📄 License

Same as the web version of SecureYou app.
