import { gameConfig } from './config';

export type EvolutionBranch = 'chill' | 'athletic';

export interface Growth {
  totalSteps: number;
  runningSteps: number;
}

const { evolution_thresholds_steps: thresholds, athletic_branch_min_run_ratio: athleticRatio } =
  gameConfig.main_pet_and_evolution;

const STAGE_STARTS = [0, thresholds.stage_1_accessory, thresholds.stage_2_awakened];

export function evolutionStage(totalSteps: number): number {
  return STAGE_STARTS.filter((start) => totalSteps >= start).length - 1;
}

export function evolutionBranch({ totalSteps, runningSteps }: Growth): EvolutionBranch {
  return totalSteps > 0 && runningSteps / totalSteps >= athleticRatio ? 'athletic' : 'chill';
}

/** Progress from the current stage to the next one. `next` is null once fully evolved. */
export function evolutionProgress(totalSteps: number): { ratio: number; next: number | null } {
  const stage = evolutionStage(totalSteps);
  const next = STAGE_STARTS[stage + 1];
  if (next === undefined) return { ratio: 1, next: null };
  const start = STAGE_STARTS[stage];
  return { ratio: (totalSteps - start) / (next - start), next };
}
