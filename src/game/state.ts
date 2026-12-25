import type { SpeciesId } from '@/data/species';

import { gameConfig } from './config';
import type { Growth } from './pets';

export type StepMode = 'walk' | 'run';

/** Total steps the phone measured on each local day, keyed by YYYY-MM-DD. */
export type DailySteps = Record<string, number>;

export interface Pet {
  id: string;
  species: SpeciesId;
  growth: Growth;
}

export interface Hostage {
  id: string;
  species: SpeciesId;
  ownerName: string;
  ransom: number;
}

export interface GameState {
  version: 1;
  /** First local day that counts. Steps walked before this day earn nothing. */
  startedOn: string;
  balance: number;
  /** Steps already credited from the phone, per day. */
  measured: DailySteps;
  /** Steps added with the test button, per day. */
  test: DailySteps;
  pets: Pet[];
  mainPetId: string;
  hostages: Hostage[];
}

const { step_earning: earning, stealing_and_ransom: stealing } = gameConfig;

/** Steps walked with a hostage raise its ransom one for one, up to the cap. */
export function raiseRansom(ransom: number, steps: number): number {
  return Math.min(ransom + steps, stealing.ransom_cap_steps);
}

function creditSteps(state: GameState, steps: number, mode: StepMode): GameState {
  const multiplier =
    mode === 'run' ? earning.run_currency_multiplier : earning.walk_currency_multiplier;
  return {
    ...state,
    balance: state.balance + Math.floor(steps * multiplier),
    pets: state.pets.map((pet) =>
      pet.id === state.mainPetId
        ? {
            ...pet,
            growth: {
              totalSteps: pet.growth.totalSteps + steps,
              runningSteps: pet.growth.runningSteps + (mode === 'run' ? steps : 0),
            },
          }
        : pet,
    ),
    hostages: state.hostages.map((hostage) => ({
      ...hostage,
      ransom: raiseRansom(hostage.ransom, steps),
    })),
  };
}

/**
 * Credits only the steps that are new since the last reading. Readings are daily totals, so
 * applying the same one twice changes nothing.
 */
export function applyMeasuredSteps(state: GameState, readings: DailySteps): GameState {
  const measured = { ...state.measured };
  let newSteps = 0;
  for (const [day, total] of Object.entries(readings)) {
    const credited = measured[day] ?? 0;
    if (day < state.startedOn || total <= credited) continue;
    newSteps += total - credited;
    measured[day] = total;
  }
  return newSteps === 0 ? state : creditSteps({ ...state, measured }, newSteps, 'walk');
}

export function addTestSteps(
  state: GameState,
  day: string,
  steps: number,
  mode: StepMode = 'walk',
): GameState {
  const test = { ...state.test, [day]: (state.test[day] ?? 0) + steps };
  return creditSteps({ ...state, test }, steps, mode);
}

export function stepsOn(state: GameState, day: string): number {
  return (state.measured[day] ?? 0) + (state.test[day] ?? 0);
}
