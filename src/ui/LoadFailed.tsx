import { StyleSheet, View } from 'react-native';

import { useAuth } from '@/backend/AuthProvider';

import { Button } from './Button';
import { Panel } from './Panel';
import { Text } from './Text';
import { colors } from './theme';

/** Shown when a player's saved game can't be reached, so a new one never replaces it. */
export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  const { signOut } = useAuth();
  return (
    <View style={styles.page}>
      <Panel style={styles.panel}>
        <Text variant="heading">Couldn’t fetch your pets</Text>
        <Text>They’re safe. Check your connection and try again.</Text>
        <Button label="Try again" onPress={onRetry} />
        <Button quiet label="Sign out" onPress={signOut} />
      </Panel>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: colors.sky },
  panel: { width: '100%', maxWidth: 480, alignSelf: 'center' },
});
