// Sample content for stage 1. Real accounts, friends and events replace it from stage 2.
import { gameConfig } from '@/game/config';
import { dayKey } from '@/game/days';
import type { GameState } from '@/game/state';

import type { SpeciesId } from './species';

export function newGame(now: Date): GameState {
  return {
    version: 2,
    startedOn: dayKey(now),
    balance: 0,
    measured: {},
    test: {},
    pets: [
      { id: 'pet-1', species: 'corgi', growth: { totalSteps: 0, runningSteps: 0 } },
      { id: 'pet-2', species: 'british-shorthair', growth: { totalSteps: 6400, runningSteps: 0 } },
    ],
    mainPetId: 'pet-1',
    hostages: [
      {
        id: 'hostage-1',
        species: 'shiba',
        ownerName: 'Mia',
        ransom: gameConfig.stealing_and_ransom.base_ransom_regular_steps,
      },
    ],
  };
}

export const SAMPLE_TRAY: SpeciesId[] = ['corgi', 'british-shorthair', 'red-panda'];

export interface Friend {
  id: string;
  name: string;
  todaySteps: number;
  mainPet: { species: SpeciesId; locked: boolean };
  homePets: SpeciesId[];
}

export const SAMPLE_FRIENDS: Friend[] = [
  {
    id: 'mia',
    name: 'Mia',
    todaySteps: 8214,
    mainPet: { species: 'panda', locked: true },
    homePets: ['corgi', 'white-cat'],
  },
  {
    id: 'jonas',
    name: 'Jonas',
    todaySteps: 3067,
    mainPet: { species: 'red-panda', locked: false },
    homePets: ['golden-retriever'],
  },
  {
    id: 'priya',
    name: 'Priya',
    todaySteps: 11590,
    mainPet: { species: 'british-shorthair', locked: true },
    homePets: [],
  },
];

export interface FeedEvent {
  id: string;
  species: SpeciesId;
  text: string;
  when: string;
}

export const SAMPLE_FEED: FeedEvent[] = [
  { id: '1', species: 'shiba', text: 'You stole Shiba from Mia. The ransom is climbing.', when: '2 hours ago' },
  { id: '2', species: 'white-cat', text: 'Mia pulled the secret White Cat.', when: '5 hours ago' },
  { id: '3', species: 'red-panda', text: 'Jonas forgot to lock Red Panda last night.', when: 'This morning' },
  { id: '4', species: 'corgi', text: 'Corgi broke out of Jonas’s house and ran home to Priya.', when: 'Yesterday' },
];
