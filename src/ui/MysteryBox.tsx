import Svg, { Path, Rect } from 'react-native-svg';

import { colors } from './theme';

const STAR =
  'M50 46 L54.5 55.5 L65 57 L57.5 64.2 L59.3 74.6 L50 69.6 L40.7 74.6 L42.5 64.2 L35 57 L45.5 55.5Z';

/** An unopened blind box. */
export function MysteryBox({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Unopened box">
      <Rect x={16} y={34} width={68} height={66} rx={8} fill={colors.box} />
      <Rect x={10} y={22} width={80} height={18} rx={7} fill={colors.boxLid} />
      <Path d={STAR} fill={colors.goldSoft} strokeLinejoin="round" stroke={colors.goldSoft} strokeWidth={3} />
    </Svg>
  );
}
