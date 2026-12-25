import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from './theme';

/** A wooden shelf with things standing on it. */
export function Shelf({ children }: { children: ReactNode }) {
  return (
    <View>
      <View style={styles.things}>{children}</View>
      <View style={styles.board} />
    </View>
  );
}

const styles = StyleSheet.create({
  things: { flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'flex-end' },
  board: {
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.wood,
    borderBottomWidth: 5,
    borderBottomColor: colors.woodDark,
    boxShadow: '0 8px 12px rgba(67, 32, 58, 0.14)',
  },
});
