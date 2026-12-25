import { StyleSheet, View } from 'react-native';

import { evolutionProgress } from '@/game/pets';

import { formatSteps } from './format';
import { Text } from './Text';
import { colors, radius } from './theme';

export function GrowthBar({ totalSteps }: { totalSteps: number }) {
  const { ratio, next } = evolutionProgress(totalSteps);
  return (
    <View style={styles.group}>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
      </View>
      <Text variant="small">
        {next === null
          ? 'Fully evolved'
          : `${formatSteps(totalSteps)} of ${formatSteps(next)} steps to evolve`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 6 },
  track: { height: 10, borderRadius: radius.pill, backgroundColor: colors.tealSoft, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.teal },
});
