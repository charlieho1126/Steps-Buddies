import { gameConfig } from '@/game/config';
import { evolutionBranch, evolutionProgress, evolutionStage } from '@/game/pets';

const { stage_1_accessory: one, stage_2_awakened: two } =
  gameConfig.main_pet_and_evolution.evolution_thresholds_steps;
const ratio = gameConfig.main_pet_and_evolution.athletic_branch_min_run_ratio;

it('evolves exactly at each threshold', () => {
  expect([0, one - 1, one, two - 1, two].map(evolutionStage)).toEqual([0, 0, 1, 1, 2]);
});

it('measures progress within the current stage', () => {
  expect(evolutionProgress(one / 2)).toEqual({ ratio: 0.5, next: one });
  expect(evolutionProgress(one)).toEqual({ ratio: 0, next: two });
  expect(evolutionProgress(two + 1)).toEqual({ ratio: 1, next: null });
});

it('picks the athletic branch from the running share', () => {
  expect(evolutionBranch({ totalSteps: 1000, runningSteps: 1000 * ratio })).toBe('athletic');
  expect(evolutionBranch({ totalSteps: 1000, runningSteps: 1000 * ratio - 1 })).toBe('chill');
  expect(evolutionBranch({ totalSteps: 0, runningSteps: 0 })).toBe('chill');
});
