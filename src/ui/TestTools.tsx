import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useGame } from '@/game/GameProvider';

import { Button } from './Button';
import { Panel } from './Panel';
import { formatSteps } from './format';
import { Text } from './Text';

const TEST_STEPS = 1000;

export function TestTools() {
  const { addSteps, reset } = useGame();
  const [confirming, setConfirming] = useState(false);

  if (process.env.EXPO_PUBLIC_TEST_TOOLS === 'off') return null;

  const pressReset = () => {
    if (confirming) reset();
    setConfirming(!confirming);
  };

  return (
    <Panel>
      <Text variant="heading">Test tools</Text>
      <View style={styles.buttons}>
        <Button label={`+${formatSteps(TEST_STEPS)} Steps`} onPress={() => addSteps(TEST_STEPS)} />
        <Button quiet label={confirming ? 'Tap again to reset' : 'Reset game'} onPress={pressReset} />
      </View>
    </Panel>
  );
}

const styles = StyleSheet.create({
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
