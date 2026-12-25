import { useEffect, useRef } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import type { Hostage, Pet } from '@/game/state';

import { formatSteps } from './format';
import { PetPicture } from './PetPicture';
import { Tag } from './Tag';
import { colors } from './theme';

// Sizes on a normal phone. Everything shrinks together on a narrow one.
const WIDTH = 350;
const HEIGHT = 230;
const MAIN_SIZE = 196;
const SIDE_MARGIN = 20;

function hostageSize(count: number) {
  if (count <= 1) return 122;
  return count === 2 ? 98 : 72;
}

interface WalkingSquadProps {
  main: Pet;
  hostages: Hostage[];
  /** The pets hop along whenever this goes up. */
  steps: number;
}

/** The main pet leading its hostages on a ribbon, with each hostage's ransom above it. */
export function WalkingSquad({ main, hostages, steps }: WalkingSquadProps) {
  const reduceMotion = useReducedMotion();
  const hop = useSharedValue(0);
  const lastSteps = useRef(steps);

  useEffect(() => {
    if (steps > lastSteps.current && !reduceMotion) {
      const up = { duration: 150, easing: Easing.out(Easing.exp) };
      const down = { duration: 170, easing: Easing.in(Easing.quad) };
      hop.value = withSequence(
        withTiming(-16, up),
        withTiming(0, down),
        withTiming(-9, up),
        withTiming(0, down),
      );
    }
    lastSteps.current = steps;
  }, [steps, reduceMotion, hop]);

  const hopStyle = useAnimatedStyle(() => ({ transform: [{ translateY: hop.value }] }));

  const scale = Math.min(1, (useWindowDimensions().width - SIDE_MARGIN * 2) / WIDTH);
  const width = WIDTH * scale;
  const height = HEIGHT * scale;
  const mainSize = MAIN_SIZE * scale;
  const size = hostageSize(hostages.length) * scale;
  const mainLeft = hostages.length > 0 ? width - mainSize + 8 : (width - mainSize) / 2;
  const gap = hostages.length > 1 ? (mainLeft + 24 * scale - size) / (hostages.length - 1) : 0;
  const left = (index: number) => index * gap;

  // The ribbon runs from the main pet's paw back through each hostage's paws, sagging in between.
  const paws = [
    ...hostages.map((_, index) => ({ x: left(index) + size * 0.62, y: height - size * 0.42 })),
    { x: mainLeft + mainSize * 0.2, y: height - mainSize * 0.44 },
  ];
  const ribbon = paws.reduce((path, paw, index) => {
    if (index === 0) return `M${paw.x} ${paw.y}`;
    const from = paws[index - 1];
    return `${path} Q${(from.x + paw.x) / 2} ${Math.max(from.y, paw.y) + 22} ${paw.x} ${paw.y}`;
  }, '');

  return (
    <Animated.View style={[{ width, height }, hopStyle]}>
      {hostages.map((hostage, index) => (
        <View key={hostage.id} style={[styles.pet, { left: left(index) }]}>
          <Tag tone="gold" label={formatSteps(hostage.ransom)} />
          <PetPicture species={hostage.species} size={size} />
        </View>
      ))}
      <View style={[styles.pet, { left: mainLeft }]}>
        <PetPicture species={main.species} size={mainSize} />
      </View>
      {hostages.length > 0 && (
        <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
          <Path d={ribbon} stroke={colors.ribbon} strokeWidth={5} strokeLinecap="round" fill="none" />
        </Svg>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pet: { position: 'absolute', bottom: 0, alignItems: 'center', gap: 4 },
});
