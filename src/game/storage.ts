import AsyncStorage from '@react-native-async-storage/async-storage';

import type { GameState } from './state';

const KEY = 'step-buddies/game';

export async function loadGame(): Promise<GameState | null> {
  const saved = await AsyncStorage.getItem(KEY);
  if (!saved) return null;
  try {
    const state = JSON.parse(saved);
    return state?.version === 1 ? state : null;
  } catch {
    return null;
  }
}

export async function saveGame(state: GameState): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}
