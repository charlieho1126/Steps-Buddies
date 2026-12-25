import { StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';

import { colors } from './theme';

const SCENE_WIDTH = 2800;

function Cloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${scale})`} fill={colors.cloud}>
      <Ellipse cx={40} cy={30} rx={40} ry={14} />
      <Circle cx={28} cy={20} r={16} />
      <Circle cx={50} cy={16} r={20} />
    </G>
  );
}

function Flower({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((turn) => (
        <Circle key={turn} cx={0} cy={-5} r={4} fill={colors.panel} transform={`rotate(${turn})`} />
      ))}
      <Circle r={3.2} fill={colors.gold} />
    </G>
  );
}

/** The meadow behind the pets on the Walk tab. Centered, and wide enough for any browser window. */
export function Hills() {
  return (
    <Svg
      width={SCENE_WIDTH}
      height={480}
      viewBox={`${195 - SCENE_WIDTH / 2} 0 ${SCENE_WIDTH} 480`}
      style={styles.meadow}
      aria-hidden>
      <Cloud x={262} y={150} scale={1} />
      <Cloud x={20} y={196} scale={0.7} />
      <Path
        d="M-1300 330 H-400 C-200 250 -80 300 40 286 C150 272 190 232 300 250 C400 266 520 300 800 250 H1700 V480 H-1300Z"
        fill={colors.hillFar}
      />
      <Path
        d="M-1300 370 H-400 C-200 330 -60 380 90 352 C220 328 320 336 420 362 C540 392 680 340 800 360 H1700 V480 H-1300Z"
        fill={colors.hillNear}
      />
      <Path
        d="M-1300 420 H-400 C-150 400 60 410 195 404 C330 398 560 410 800 400 H1700 V446 H800 C560 456 330 444 195 450 C60 456 -150 446 -400 462 H-1300Z"
        fill={colors.path}
      />
      <Flower x={34} y={382} />
      <Flower x={352} y={378} />
      <Flower x={196} y={368} />
      <Flower x={300} y={466} />
      <Flower x={70} y={470} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  meadow: { position: 'absolute', bottom: 0, left: '50%', marginLeft: -SCENE_WIDTH / 2 },
});
