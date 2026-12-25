import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import type { Database } from './database.types';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Null when .env has no Supabase values. The app then runs without accounts, on this device only. */
export const supabase =
  url && key
    ? createClient<Database>(url, key, {
        auth: {
          storage: AsyncStorage,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
        },
      })
    : null;

// Phones pause timers in the background, so only refresh the sign-in while the app is open.
if (supabase && Platform.OS !== 'web') {
  const { auth } = supabase;
  AppState.addEventListener('change', (next) => {
    if (next === 'active') auth.startAutoRefresh();
    else auth.stopAutoRefresh();
  });
}
