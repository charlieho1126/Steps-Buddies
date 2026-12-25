import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SAMPLE_FRIENDS, type Friend } from '@/data/sample';
import { SPECIES } from '@/data/species';
import { gameConfig } from '@/game/config';
import { formatSteps } from '@/ui/format';
import { Panel } from '@/ui/Panel';
import { PetPicture } from '@/ui/PetPicture';
import { Screen } from '@/ui/Screen';
import { Tag } from '@/ui/Tag';
import { Text } from '@/ui/Text';
import { colors } from '@/ui/theme';

const stealCost = gameConfig.stealing_and_ransom.steal_prepay_cost_steps;

/** Pets at home can be stolen, and so can a main pet its owner forgot to lock. */
function stealablePets({ mainPet, homePets }: Friend) {
  return mainPet.locked ? homePets : [mainPet.species, ...homePets];
}

function FriendCard({ friend }: { friend: Friend }) {
  const [open, setOpen] = useState(false);
  const stealable = stealablePets(friend);

  return (
    <Panel>
      <Pressable
        role="button"
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={styles.row}>
        <PetPicture species={friend.mainPet.species} size={80} />
        <View style={styles.info}>
          <Text variant="heading">{friend.name}</Text>
          <Text variant="small">{formatSteps(friend.todaySteps)} steps today</Text>
          <View style={styles.tags}>
            <Tag label={stealable.length > 0 ? `${stealable.length} to steal` : 'All safe'} />
            {!friend.mainPet.locked && <Tag tone="gold" label="Main pet unlocked" />}
            {friend.homePets.some((species) => SPECIES[species].secret) && (
              <Tag tone="gold" label="Has a secret pet" />
            )}
          </View>
        </View>
      </Pressable>
      {open &&
        (stealable.length > 0 ? (
          <>
            <View style={styles.pets}>
              {stealable.map((species) => (
                <View key={species} style={styles.pet}>
                  <PetPicture species={species} size={84} />
                  <Text variant="small">{SPECIES[species].name}</Text>
                </View>
              ))}
            </View>
            <Text variant="small">
              Trying to steal a pet will cost {formatSteps(stealCost)} steps. Stealing arrives in stage 4.
            </Text>
          </>
        ) : (
          <Text variant="small">Nothing to steal. The main pet is locked and no other pets are home.</Text>
        ))}
    </Panel>
  );
}

export default function FriendsScreen() {
  return (
    <Screen title="Friends" background={colors.hillFar}>
      <Text>These are sample friends. You’ll invite your own with a code in stage 2.</Text>
      {SAMPLE_FRIENDS.map((friend) => (
        <FriendCard key={friend.id} friend={friend} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  info: { flex: 1, gap: 2 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  pets: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  pet: { alignItems: 'center' },
});
