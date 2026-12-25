import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from './Text';
import { colors } from './theme';

interface ScreenProps {
  title: string;
  background?: string;
  children: ReactNode;
}

export function Screen({ title, background = colors.sky, children }: ScreenProps) {
  const { top } = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: background }}
      contentContainerStyle={[styles.content, { paddingTop: top + 16 }]}>
      <Text variant="title" role="heading">
        {title}
      </Text>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
});
