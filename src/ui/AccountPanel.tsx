import { useState } from 'react';

import { useAuth } from '@/backend/AuthProvider';
import { useGame } from '@/game/GameProvider';

import { Button } from './Button';
import { Panel } from './Panel';
import { Text } from './Text';

/** Who is signed in. Hidden when the app runs without accounts. */
export function AccountPanel() {
  const { player, signOut } = useAuth();
  const { saveNow } = useGame();
  const [leaving, setLeaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!player) return null;

  const leave = async () => {
    setLeaving(true);
    await saveNow();
    const result = await signOut();
    setError(result.error);
    setLeaving(false);
  };

  return (
    <Panel>
      <Text variant="heading">Playing as {player.name}</Text>
      <Text>Your steps and pets are saved to {player.email}.</Text>
      {error && <Text role="alert">{error}</Text>}
      <Button quiet label={leaving ? 'Signing out…' : 'Sign out'} onPress={leave} disabled={leaving} />
    </Panel>
  );
}
