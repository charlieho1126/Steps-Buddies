import { Pedometer } from 'expo-sensors';

import { dayKey, startOfDay } from '@/game/days';
import type { DailySteps } from '@/game/state';

import type { StepAccess, StepSource } from './types';

// iOS keeps seven days of step history.
const HISTORY_DAYS = 7;

function toAccess(permission: { granted: boolean; canAskAgain: boolean }): StepAccess {
  if (permission.granted) return 'granted';
  return permission.canAskAgain ? 'ask' : 'blocked';
}

/** The step counter built into the iPhone. It works in Expo Go and doesn't need Apple Health. */
export const phonePedometer: StepSource = {
  async getAccess() {
    if (!(await Pedometer.isAvailableAsync())) return 'unavailable';
    return toAccess(await Pedometer.getPermissionsAsync());
  },

  async requestAccess() {
    return toAccess(await Pedometer.requestPermissionsAsync());
  },

  async readDailySteps(now) {
    const readings = await Promise.all(
      Array.from({ length: HISTORY_DAYS }, async (_, daysAgo) => {
        const start = startOfDay(now, -daysAgo);
        const end = daysAgo === 0 ? now : startOfDay(now, 1 - daysAgo);
        const { steps } = await Pedometer.getStepCountAsync(start, end);
        return [dayKey(start), steps] as const;
      }),
    );
    return Object.fromEntries(readings) as DailySteps;
  },

  watch(onSteps) {
    const subscription = Pedometer.watchStepCount(onSteps);
    return () => subscription.remove();
  },
};
