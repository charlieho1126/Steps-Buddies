import { Baloo2_600SemiBold, Baloo2_700Bold, useFonts } from '@expo-google-fonts/baloo-2';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AuthProvider, useAuth } from '@/backend/AuthProvider';
import { GameProvider } from '@/game/GameProvider';
import { SignInScreen } from '@/ui/SignInScreen';

SplashScreen.preventAutoHideAsync();

/** Shows sign-in until there's a player, or goes straight to the game when accounts are off. */
function Game() {
  const { enabled, ready, player } = useAuth();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  if (enabled && !player) return <SignInScreen />;

  const userId = player?.id ?? null;
  return (
    <GameProvider key={userId} userId={userId}>
      <Stack screenOptions={{ headerShown: false }} />
    </GameProvider>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ Baloo2_600SemiBold, Baloo2_700Bold });
  if (!loaded && !error) return null;

  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Game />
    </AuthProvider>
  );
}
