import { StyleSheet, Text as NativeText, type TextProps } from 'react-native';

import { colors, fonts } from './theme';

type Variant = 'title' | 'heading' | 'label' | 'body' | 'small';

export function Text({ variant = 'body', style, ...props }: TextProps & { variant?: Variant }) {
  return <NativeText {...props} style={[styles[variant], style]} />;
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.display, fontSize: 30, lineHeight: 38, color: colors.ink },
  heading: { fontFamily: fonts.display, fontSize: 20, lineHeight: 28, color: colors.ink },
  label: { fontFamily: fonts.label, fontSize: 16, lineHeight: 22, color: colors.ink },
  body: { fontSize: 16, lineHeight: 23, color: colors.ink },
  small: { fontSize: 14, lineHeight: 20, color: colors.inkSoft },
});
