import { StyleSheet, View } from 'react-native';

import { Text } from './Text';
import { colors, radius } from './theme';

export function Tag({ label, tone = 'teal' }: { label: string; tone?: 'teal' | 'gold' }) {
  return (
    <View style={[styles.tag, { backgroundColor: tone === 'gold' ? colors.goldSoft : colors.tealSoft }]}>
      <Text variant="small" style={styles.text}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { alignSelf: 'flex-start', borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
  text: { color: colors.ink, fontWeight: '600' },
});
