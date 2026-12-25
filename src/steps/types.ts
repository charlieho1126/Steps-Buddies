import type { DailySteps } from '@/game/state';

export type StepAccess = 'granted' | 'ask' | 'blocked' | 'unavailable';

/**
 * Where real steps come from. The rest of the game only knows this interface, so Apple Health and
 * Health Connect can be added later as new sources.
 */
export interface StepSource {
  getAccess(): Promise<StepAccess>;
  requestAccess(): Promise<StepAccess>;
  /** Total steps for each recent local day, including today. */
  readDailySteps(now: Date): Promise<DailySteps>;
  /** Calls back whenever new steps are counted. Returns a function that stops watching. */
  watch(onSteps: () => void): () => void;
}
