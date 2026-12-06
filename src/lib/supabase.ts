import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// These come from the .env file (see .env.example). The publishable key is
// safe to ship in the app. NEVER put the secret / service_role key here.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

export const isSupabaseConfigured = supabaseUrl.startsWith('https://') && supabaseKey.length > 0;

export const supabase = createClient(supabaseUrl || 'https://placeholder.supabase.co', supabaseKey || 'missing-key', {
  auth: {
    ...(Platform.OS !== 'web' ? { storage: AsyncStorage } : {}),
    autoRefreshToken: true,
    persistSession: true, // stay logged in after closing the app
    detectSessionInUrl: false,
  },
});

// Only refresh the login session while the app is open on screen.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
