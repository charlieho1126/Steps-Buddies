import type { GameState } from '@/game/state';

import type { Json } from './database.types';
import { supabase } from './supabase';

/** The player's saved game as stored online, or null if they don't have one yet. */
export async function downloadGame(userId: string): Promise<unknown> {
  if (!supabase) throw new Error('Supabase is not set up');
  const { data, error } = await supabase
    .from('game_saves')
    .select('state')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data?.state ?? null;
}

export async function uploadGame(userId: string, state: GameState): Promise<void> {
  if (!supabase) throw new Error('Supabase is not set up');
  const { error } = await supabase
    .from('game_saves')
    .upsert({ user_id: userId, state: state as unknown as Json });
  if (error) throw error;
}
