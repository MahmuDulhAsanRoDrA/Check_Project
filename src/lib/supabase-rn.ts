import { createClient } from '@supabase/supabase-js';
import { storage } from './storage';
import type { Database } from '@/types/database.types';

console.log('🔐 supabase-rn.ts: Loading...');

// Safely import expo-constants
let Constants: any = null;
try {
  Constants = require('expo-constants');
} catch (e) {
  console.log('expo-constants not available, using process.env');
}

// Get environment variables from Expo Constants or process.env (for web)
const supabaseUrl = 
  Constants?.default?.expoConfig?.extra?.supabaseUrl || 
  process.env.EXPO_PUBLIC_SUPABASE_URL ||
  process.env.VITE_SUPABASE_URL || 
  '';
const supabaseAnonKey = 
  Constants?.default?.expoConfig?.extra?.supabaseAnonKey || 
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY || 
  '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️  Missing Supabase environment variables!');
  console.warn('The app will work in demo mode without authentication');
  console.warn('To enable auth, add credentials to app.json extra field or .env file');
} else {
  console.log('✅ supabase-rn.ts: Credentials found');
}

// Create supabase client or dummy client if credentials are missing
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        storageKey: 'secureyou-auth',
        storage: storage as any,
      },
    })
  : createClient<Database>('https://placeholder.supabase.co', 'placeholder-anon-key', {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
        storageKey: 'secureyou-auth-demo',
        storage: storage as any,
      },
    });
