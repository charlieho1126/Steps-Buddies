import AsyncStorage from '@react-native-async-storage/async-storage';

import { downloadGame } from '@/backend/cloudSave';

import type { GameState } from './state';

/** Where the game was kept before accounts, and still is when the app runs without them. */
const GUEST_KEY = 'step-buddies/game';
const playerKey = (userId: string) => `${GUEST_KEY}/${userId}`;

export interface SavedGame {
  state: GameState;
  /** True when this exact game is also saved online. */
  synced: boolean;
}

function asGame(value: unknown): GameState | null {
  const state = value as GameState | null;
  return state?.version === 2 ? state : null;
}

async function readJson(key: string): Promise<unknown> {
  const saved = await AsyncStorage.getItem(key);
  if (!saved) return null;
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

async function readPlayerCache(userId: string): Promise<SavedGame | null> {
  const cached = (await readJson(playerKey(userId))) as SavedGame | null;
  const state = asGame(cached?.state);
  return state && { state, synced: cached?.synced === true };
}

/** Hands the game played before signing in to the first account used on this device. */
async function claimGuestGame(userId: string): Promise<SavedGame | null> {
  const state = asGame(await readJson(GUEST_KEY));
  if (!state) return null;
  await cacheGame(userId, state, false);
  await AsyncStorage.removeItem(GUEST_KEY);
  return { state, synced: false };
}

/**
 * Null means a new player. Throws when that can't be known, because starting a new game then
 * would overwrite the one saved online.
 */
export async function loadGame(userId: string | null): Promise<SavedGame | null> {
  if (userId === null) {
    const state = asGame(await readJson(GUEST_KEY));
    return state && { state, synced: false };
  }

  const cached = await readPlayerCache(userId);
  // Progress that never reached the server is newer than the online copy.
  if (cached && !cached.synced) return cached;

  let online: unknown;
  try {
    online = await downloadGame(userId);
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
  if (online !== null) {
    const state = asGame(online);
    if (!state) throw new Error('The online game was saved by a different version of the app');
    return { state, synced: true };
  }
  return cached ? { ...cached, synced: false } : claimGuestGame(userId);
}

export async function cacheGame(
  userId: string | null,
  state: GameState,
  synced: boolean,
): Promise<void> {
  if (userId === null) await AsyncStorage.setItem(GUEST_KEY, JSON.stringify(state));
  else await AsyncStorage.setItem(playerKey(userId), JSON.stringify({ state, synced }));
}
