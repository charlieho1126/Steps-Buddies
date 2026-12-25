import { StyleSheet, View, type ViewProps } from 'react-native';

import { colors, radius, shadow } from './theme';

export function Panel({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.panel, style]} />;
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.panel, borderRadius: radius.panel, padding: 18, gap: 12, ...shadow },
});
