import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { newGame } from '@/data/sample';
import { stepSource } from '@/steps';
import type { StepAccess } from '@/steps/types';
import { LoadFailed } from '@/ui/LoadFailed';

import { dayKey } from './days';
import { addTestSteps, applyMeasuredSteps, stepsOn, type GameState } from './state';
import { useSavedGame } from './useSavedGame';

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
  /** Saves online straight away. Never throws; a failed save is retried later. */
  saveNow: () => Promise<void>;
}

const GameContext = createContext<Game | null>(null);

const REFRESH_MS = 30_000;

interface GameProviderProps {
  /** Null when playing without an account. Give each player their own `key`. */
  userId?: string | null;
  children: ReactNode;
}

export function GameProvider({ userId = null, children }: GameProviderProps) {
  const { state, setState, loadFailed, load, saveNow } = useSavedGame(userId);
  const [today, setToday] = useState(() => dayKey(new Date()));
  const [stepAccess, setStepAccess] = useState<StepAccess | null>(stepSource ? null : 'unavailable');
  const [syncFailed, setSyncFailed] = useState(false);
  const loaded = state !== null;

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
  }, [setState]);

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
  }, [setState]);

  const reset = useCallback(() => {
    setState(newGame(new Date()));
    sync();
  }, [setState, sync]);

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
        saveNow,
      },
    [state, today, stepAccess, syncFailed, requestStepAccess, addSteps, reset, saveNow],
  );

  if (loadFailed) return <LoadFailed onRetry={load} />;
  return game && <GameContext value={game}>{children}</GameContext>;
}

export function useGame(): Game {
  const game = use(GameContext);
  if (!game) throw new Error('useGame must be used inside GameProvider');
  return game;
}
