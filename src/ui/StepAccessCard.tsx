import { Linking } from 'react-native';

import { useGame } from '@/game/GameProvider';

import { Button } from './Button';
import { Panel } from './Panel';
import { Text } from './Text';

/** Explains why real steps aren't counting and how to fix it. Hidden when they are. */
export function StepAccessCard() {
  const { stepAccess, syncFailed, requestStepAccess } = useGame();

  if (stepAccess === 'ask') {
    return (
      <Panel>
        <Text variant="heading">Count your real steps</Text>
        <Text>Your iPhone already counts your steps. Allow access to start earning from them.</Text>
        <Button label="Allow step counting" onPress={requestStepAccess} />
      </Panel>
    );
  }
  if (stepAccess === 'blocked') {
    return (
      <Panel>
        <Text variant="heading">Step counting is off</Text>
        <Text>Turn on Motion & Fitness in Settings, then come back here.</Text>
        <Button label="Open Settings" onPress={() => Linking.openSettings()} />
      </Panel>
    );
  }
  if (stepAccess === 'unavailable') {
    return (
      <Panel>
        <Text variant="heading">No step counter here</Text>
        <Text>Real steps work on an iPhone for now. Use the test steps below to try the game.</Text>
      </Panel>
    );
  }
  if (syncFailed) {
    return (
      <Panel>
        <Text variant="heading">Couldn’t read your steps</Text>
        <Text>Your iPhone keeps counting. We’ll try again in a moment.</Text>
      </Panel>
    );
  }
  return null;
}
