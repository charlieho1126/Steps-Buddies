import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { Text } from './Text';
import { colors } from './theme';

/** A labelled text box. */
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.field}>
      <Text variant="label">{label}</Text>
      <TextInput
        {...props}
        aria-label={label}
        placeholderTextColor={colors.inkSoft}
        selectionColor={colors.teal}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 4 },
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.boxLid,
    backgroundColor: colors.panel,
    fontSize: 17,
    color: colors.ink,
  },
});
