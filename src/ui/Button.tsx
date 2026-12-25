import { Pressable, StyleSheet } from 'react-native';

import { Text } from './Text';
import { colors, radius } from './theme';

interface ButtonProps {
  label: string;
  onPress: () => void;
  quiet?: boolean;
}

export function Button({ label, onPress, quiet = false }: ButtonProps) {
  return (
    <Pressable
      role="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, quiet && styles.quiet, pressed && styles.pressed]}>
      <Text variant="label" style={{ color: quiet ? colors.teal : colors.panel }}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quiet: { backgroundColor: colors.tealSoft },
  pressed: { transform: [{ scale: 0.96 }] },
});
