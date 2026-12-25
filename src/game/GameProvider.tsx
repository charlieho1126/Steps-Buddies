import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { newGame } from '@/data/sample';
import { stepSource } from '@/steps';
import type { StepAccess } from '@/steps/types';

import { dayKey } from './days';
import { addTestSteps, applyMeasuredSteps, stepsOn, type GameState } from './state';
import { loadGame, saveGame } from './storage';

interface Game {
  state: GameState;
  todaySteps: number;
  /** Null while the phone is still being asked. */
  stepAccess: StepAccess | null;
  /** True when the last attempt to read the step counter failed. */
  syncFailed: boolean;
  requestStepAccess: () => Promise<void>;
  addSteps: (steps: number) => void;
  reset: () => void;
}

const GameContext = createContext<Game | null>(null);

const REFRESH_MS = 30_000;

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState | null>(null);
  const [today, setToday] = useState(() => dayKey(new Date()));
  const [stepAccess, setStepAccess] = useState<StepAccess | null>(stepSource ? null : 'unavailable');
  const [syncFailed, setSyncFailed] = useState(false);
  const loaded = state !== null;

  useEffect(() => {
    loadGame()
      .catch(() => null)
      .then((saved) => setState(saved ?? newGame(new Date())));
  }, []);

  useEffect(() => {
    if (state) saveGame(state).catch((error) => console.warn('Could not save the game', error));
  }, [state]);

  const sync = useCallback(async () => {
    const now = new Date();
    setToday(dayKey(now));
    if (!stepSource) return;
    try {
      const access = await stepSource.getAccess();
      setStepAccess(access);
      if (access !== 'granted') return;
      const readings = await stepSource.readDailySteps(now);
      setState((current) => current && applyMeasuredSteps(current, readings));
      setSyncFailed(false);
    } catch (error) {
      console.warn('Could not read steps', error);
      setSyncFailed(true);
    }
  }, []);

  // Read steps on open, on return to the app, and regularly while it stays open past midnight.
  useEffect(() => {
    if (!loaded) return;
    sync();
    const appState = AppState.addEventListener('change', (next) => {
      if (next === 'active') sync();
    });
    const timer = setInterval(sync, REFRESH_MS);
    return () => {
      appState.remove();
      clearInterval(timer);
    };
  }, [loaded, sync]);

  useEffect(() => {
    if (!loaded || stepAccess !== 'granted' || !stepSource) return;
    return stepSource.watch(sync);
  }, [loaded, stepAccess, sync]);

  const requestStepAccess = useCallback(async () => {
    if (!stepSource) return;
    setStepAccess(await stepSource.requestAccess());
    await sync();
  }, [sync]);

  const addSteps = useCallback((steps: number) => {
    const day = dayKey(new Date());
    setToday(day);
    setState((current) => current && addTestSteps(current, day, steps));
  }, []);

  const reset = useCallback(() => {
    setState(newGame(new Date()));
    sync();
  }, [sync]);

  const game = useMemo(
    () =>
      state && {
        state,
        todaySteps: stepsOn(state, today),
        stepAccess,
        syncFailed,
        requestStepAccess,
        addSteps,
        reset,
      },
    [state, today, stepAccess, syncFailed, requestStepAccess, addSteps, reset],
  );

  return game && <GameContext value={game}>{children}</GameContext>;
}

export function useGame(): Game {
  const game = use(GameContext);
  if (!game) throw new Error('useGame must be used inside GameProvider');
  return game;
}
