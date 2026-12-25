import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SPECIES } from '@/data/species';
import { useGame } from '@/game/GameProvider';
import { AccountPanel } from '@/ui/AccountPanel';
import { formatSteps } from '@/ui/format';
import { GrowthBar } from '@/ui/GrowthBar';
import { Hills } from '@/ui/Hills';
import { Panel } from '@/ui/Panel';
import { StepAccessCard } from '@/ui/StepAccessCard';
import { TestTools } from '@/ui/TestTools';
import { Text } from '@/ui/Text';
import { colors, fonts, radius } from '@/ui/theme';
import { WalkingSquad } from '@/ui/WalkingSquad';

export default function WalkScreen() {
  const { top } = useSafeAreaInsets();
  const { state, todaySteps } = useGame();
  const main = state.pets.find((pet) => pet.id === state.mainPetId);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={[styles.scene, { paddingTop: top + 12 }]}>
        <Hills />
        <View style={styles.header}>
          <View>
            <Text style={styles.count} maxFontSizeMultiplier={1.3}>
              {formatSteps(todaySteps)}
            </Text>
            <Text variant="label">steps today</Text>
          </View>
          <View style={styles.balance}>
            <Text variant="label">{formatSteps(state.balance)} to spend</Text>
          </View>
        </View>
        {main && <WalkingSquad main={main} hostages={state.hostages} steps={todaySteps} />}
      </View>

      <View style={styles.column}>
        {main && (
          <Panel>
            <Text variant="heading">{SPECIES[main.species].name} is leading the way</Text>
            <GrowthBar totalSteps={main.growth.totalSteps} />
            {state.hostages.map((hostage) => (
              <Text key={hostage.id}>
                You’re walking {hostage.ownerName}’s {SPECIES[hostage.species].name}. The ransom is{' '}
                {formatSteps(hostage.ransom)} steps and grows as you go.
              </Text>
            ))}
          </Panel>
        )}
        <StepAccessCard />
        <TestTools />
        <AccountPanel />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: colors.hillNear },
  content: { paddingBottom: 40, gap: 4 },
  scene: { alignItems: 'center', backgroundColor: colors.sky, paddingBottom: 48, gap: 20, overflow: 'hidden' },
  header: {
    width: '100%',
    maxWidth: 520,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  count: { fontFamily: fonts.display, fontSize: 72, lineHeight: 78, color: colors.ink },
  balance: {
    marginTop: 14,
    backgroundColor: colors.goldSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  column: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 20, gap: 16 },
});
