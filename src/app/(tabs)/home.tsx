import { StyleSheet, View } from 'react-native';

import { SAMPLE_TRAY } from '@/data/sample';
import { SPECIES } from '@/data/species';
import { gameConfig } from '@/game/config';
import { useGame } from '@/game/GameProvider';
import { formatSteps } from '@/ui/format';
import { GrowthBar } from '@/ui/GrowthBar';
import { MysteryBox } from '@/ui/MysteryBox';
import { Panel } from '@/ui/Panel';
import { PetPicture } from '@/ui/PetPicture';
import { Screen } from '@/ui/Screen';
import { Shelf } from '@/ui/Shelf';
import { Tag } from '@/ui/Tag';
import { Text } from '@/ui/Text';

const { blind_box: box, storage_and_care: storage } = gameConfig;

const BOXES_PER_SHELF = 3;
const SHELF_STARTS = Array.from(
  { length: Math.ceil(box.series_regular_count / BOXES_PER_SHELF) },
  (_, shelf) => shelf * BOXES_PER_SHELF,
);

export default function HomeScreen() {
  const { state } = useGame();
  const emptySlots = Math.max(0, storage.initial_storage_slots - state.pets.length);

  return (
    <Screen title="Home & Box">
      <View style={styles.section}>
        {SHELF_STARTS.map((start) => (
          <Shelf key={start}>
            {Array.from({ length: BOXES_PER_SHELF }, (_, offset) => {
              const species = SAMPLE_TRAY[start + offset];
              return species ? (
                <PetPicture key={offset} species={species} size={96} />
              ) : (
                <MysteryBox key={offset} size={84} />
              );
            })}
          </Shelf>
        ))}
        <Text>
          A box costs {formatSteps(box.pull_cost_steps)} steps. Shake it first for{' '}
          {formatSteps(box.shake_eliminate_cost_steps)} to rule out a pet. This is a sample tray, and
          you can open boxes from stage 3.
        </Text>
      </View>

      <Panel>
        <Text variant="heading">Who’s home</Text>
        {state.pets.map((pet) => (
          <View key={pet.id} style={styles.pet}>
            <PetPicture species={pet.species} size={84} />
            <View style={styles.petInfo}>
              <View style={styles.nameRow}>
                <Text variant="label">{SPECIES[pet.species].name}</Text>
                {pet.id === state.mainPetId && <Tag label="Main pet" />}
              </View>
              <GrowthBar totalSteps={pet.growth.totalSteps} />
            </View>
          </View>
        ))}
        <Text variant="small">
          There’s room for {emptySlots} more. Another space will cost{' '}
          {formatSteps(storage.storage_expand_cost_per_slot)} steps.
        </Text>
      </Panel>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: 18, marginBottom: 12 },
  pet: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  petInfo: { flex: 1, gap: 6 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
