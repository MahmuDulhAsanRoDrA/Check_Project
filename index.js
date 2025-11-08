import { registerRootComponent } from 'expo';
import App from './src/App-rn';

console.log('📱 index.js: Loading app...');
console.log('📱 App component:', App);

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);

console.log('✅ index.js: App registered');
// timestamp: Sat, Nov  8, 2025  2:16:40 PM
