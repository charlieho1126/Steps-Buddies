import { Pedometer } from 'expo-sensors';

import { phonePedometer } from '@/steps/phonePedometer';

jest.mock('expo-sensors', () => ({
  Pedometer: { getStepCountAsync: jest.fn(async () => ({ steps: 10 })) },
}));

it('reads seven local days with no gaps or overlaps', async () => {
  const now = new Date(2026, 11, 25, 14, 30);
  const readings = await phonePedometer.readDailySteps(now);
  expect(Object.keys(readings).sort()).toEqual([
    '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25',
  ]);
  const ranges = jest.mocked(Pedometer.getStepCountAsync).mock.calls;
  expect(ranges[0]).toEqual([new Date(2026, 11, 25), now]);
  for (let i = 1; i < ranges.length; i++) expect(ranges[i][1]).toEqual(ranges[i - 1][0]);
});
