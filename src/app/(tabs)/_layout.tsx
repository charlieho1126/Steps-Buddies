import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { colors } from '@/ui/theme';

const icon = (name: ComponentProps<typeof Ionicons>['name']) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} color={color as string} size={size} />;
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.teal,
        tabBarInactiveTintColor: colors.inkSoft,
        tabBarStyle: { backgroundColor: colors.panel, borderTopWidth: 0 },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Walk', tabBarIcon: icon('footsteps') }} />
      <Tabs.Screen name="home" options={{ title: 'Home & Box', tabBarIcon: icon('cube') }} />
      <Tabs.Screen name="friends" options={{ title: 'Friends', tabBarIcon: icon('people') }} />
      <Tabs.Screen name="feed" options={{ title: 'Feed', tabBarIcon: icon('newspaper') }} />
    </Tabs>
  );
}
