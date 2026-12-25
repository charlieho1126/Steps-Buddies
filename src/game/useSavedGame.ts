import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { uploadGame } from '@/backend/cloudSave';
import { newGame } from '@/data/sample';

import type { GameState } from './state';
import { cacheGame, loadGame } from './storage';

/** Steps arrive every few seconds on a walk, so wait for a pause before going online. */
const UPLOAD_DELAY_MS = 3_000;
const RETRY_MS = 30_000;

/** Keeps the game on this device and, for a signed-in player, online too. */
export function useSavedGame(userId: string | null) {
  const [state, setState] = useState<GameState | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const latest = useRef<GameState | null>(null);
  const online = useRef<GameState | null>(null);
  const uploads = useRef<Promise<void>>(Promise.resolve());

  const load = useCallback(async () => {
    setLoadFailed(false);
    try {
      const saved = await loadGame(userId);
      if (saved?.synced) online.current = saved.state;
      setState(saved?.state ?? newGame(new Date()));
    } catch (error) {
      console.warn('Could not load the game', error);
      setLoadFailed(true);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  /** Uploads one at a time, so an older game never lands on top of a newer one. */
  const saveNow = useCallback(() => {
    uploads.current = uploads.current.then(async () => {
      const current = latest.current;
      if (userId === null || !current || current === online.current) return;
      try {
        await uploadGame(userId, current);
        online.current = current;
        if (latest.current === current) await cacheGame(userId, current, true);
      } catch (error) {
        console.warn('Could not save the game online. Trying again soon.', error);
      }
    });
    return uploads.current;
  }, [userId]);

  useEffect(() => {
    if (!state) return;
    latest.current = state;
    const synced = state === online.current;
    cacheGame(userId, state, synced).catch((error) => console.warn('Could not save the game', error));
    if (synced) return;
    const timer = setTimeout(saveNow, UPLOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state, userId, saveNow]);

  useEffect(() => {
    const appState = AppState.addEventListener('change', saveNow);
    const timer = setInterval(saveNow, RETRY_MS);
    return () => {
      appState.remove();
      clearInterval(timer);
    };
  }, [saveNow]);

  return { state, setState, loadFailed, load, saveNow };
}
