import { newGame } from '@/data/sample';
import { gameConfig } from '@/game/config';
import { addTestSteps, applyMeasuredSteps, raiseRansom, stepsOn } from '@/game/state';

const DAY1 = '2026-12-25';
const DAY2 = '2026-12-26';
const game = () => newGame(new Date(2026, 11, 25, 9));
const { step_earning: earning, stealing_and_ransom: stealing } = gameConfig;

describe('measured steps', () => {
  it('credits balance, main pet growth and hostage ransom', () => {
    const before = game();
    const after = applyMeasuredSteps(before, { [DAY1]: 1200 });
    expect(after.balance).toBe(1200 * earning.walk_currency_multiplier);
    expect(stepsOn(after, DAY1)).toBe(1200);
    expect(after.pets[0].growth.totalSteps).toBe(before.pets[0].growth.totalSteps + 1200);
    expect(after.pets[1]).toEqual(before.pets[1]);
    expect(after.hostages[0].ransom).toBe(before.hostages[0].ransom + 1200);
  });

  it('never credits the same steps twice', () => {
    const once = applyMeasuredSteps(game(), { [DAY1]: 1200 });
    expect(applyMeasuredSteps(once, { [DAY1]: 1200 })).toBe(once);
    expect(applyMeasuredSteps(once, { [DAY1]: 1500 }).balance).toBe(1500);
  });

  it('ignores a reading lower than one already credited', () => {
    const once = applyMeasuredSteps(game(), { [DAY1]: 1200 });
    expect(applyMeasuredSteps(once, { [DAY1]: 300 })).toBe(once);
  });

  it('ignores days before the player started', () => {
    expect(applyMeasuredSteps(game(), { '2026-12-24': 9000 }).balance).toBe(0);
  });

  it('catches up on days when the app was not opened', () => {
    const once = applyMeasuredSteps(game(), { [DAY1]: 1000 });
    const later = applyMeasuredSteps(once, { [DAY1]: 4000, [DAY2]: 500 });
    expect(later.balance).toBe(4500);
    expect(stepsOn(later, DAY2)).toBe(500);
  });
});

describe('test steps', () => {
  it('are kept apart from measured steps', () => {
    const tested = addTestSteps(game(), DAY1, 1000);
    const after = applyMeasuredSteps(tested, { [DAY1]: 700 });
    expect(after.balance).toBe(1700);
    expect(stepsOn(after, DAY1)).toBe(1700);
  });

  it('pay the running bonus and count as running growth', () => {
    const after = addTestSteps(game(), DAY1, 1001, 'run');
    expect(after.balance).toBe(Math.floor(1001 * earning.run_currency_multiplier));
    expect(after.pets[0].growth.runningSteps).toBe(1001);
  });
});

it('caps the ransom', () => {
  expect(raiseRansom(stealing.ransom_cap_steps - 10, 500)).toBe(stealing.ransom_cap_steps);
});
