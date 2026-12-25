import { StyleSheet, View } from 'react-native';

import { SAMPLE_FEED } from '@/data/sample';
import { Panel } from '@/ui/Panel';
import { PetPicture } from '@/ui/PetPicture';
import { Screen } from '@/ui/Screen';
import { Text } from '@/ui/Text';
import { colors } from '@/ui/theme';

export default function FeedScreen() {
  return (
    <Screen title="Feed" background={colors.path}>
      <Text>Sample stories for now. Real ones start in stage 4, when stealing arrives.</Text>
      {SAMPLE_FEED.map((event) => (
        <View key={event.id} style={styles.event}>
          <PetPicture species={event.species} size={76} />
          <Panel style={styles.bubble}>
            <Text>{event.text}</Text>
            <Text variant="small">{event.when}</Text>
          </Panel>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  event: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  // The square corner points the speech bubble at the pet.
  bubble: { flex: 1, gap: 4, paddingVertical: 14, borderBottomLeftRadius: 4 },
});
