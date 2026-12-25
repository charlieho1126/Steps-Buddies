import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook, waitFor } from '@testing-library/react-native';

import { downloadGame, uploadGame } from '@/backend/cloudSave';
import { newGame } from '@/data/sample';
import { addTestSteps } from '@/game/state';
import { useSavedGame } from '@/game/useSavedGame';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('@/backend/cloudSave', () => ({ downloadGame: jest.fn(), uploadGame: jest.fn() }));

const download = jest.mocked(downloadGame);
const upload = jest.mocked(uploadGame);
const DAY = '2026-12-25';
const gameWith = (steps: number) => addTestSteps(newGame(new Date(2026, 11, 25)), DAY, steps);
const read = async (key: string) => JSON.parse((await AsyncStorage.getItem(key)) ?? 'null');

beforeEach(async () => {
  await AsyncStorage.clear();
  download.mockReset().mockResolvedValue(null);
  upload.mockReset().mockResolvedValue();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

it('brings an online game to a new phone without uploading it again', async () => {
  download.mockResolvedValue(gameWith(4000));
  const { result } = await renderHook(() => useSavedGame('ann'));
  await waitFor(() => expect(result.current.state?.balance).toBe(4000));
  await act(() => result.current.saveNow());
  expect(upload).not.toHaveBeenCalled();
});

it('uploads new steps and marks them as saved', async () => {
  const { result } = await renderHook(() => useSavedGame('ann'));
  await waitFor(() => expect(result.current.state).not.toBeNull());
  await act(async () => result.current.setState(gameWith(1000)));
  await act(() => result.current.saveNow());
  expect(upload).toHaveBeenLastCalledWith('ann', gameWith(1000));
  expect((await read('step-buddies/game/ann')).synced).toBe(true);
});

it('keeps steps walked offline instead of the older online game', async () => {
  upload.mockRejectedValue(new Error('offline'));
  const first = await renderHook(() => useSavedGame('ann'));
  await waitFor(() => expect(first.result.current.state).not.toBeNull());
  await act(async () => first.result.current.setState(gameWith(7000)));
  await act(() => first.result.current.saveNow());
  await first.unmount();

  download.mockResolvedValue(gameWith(1000));
  const second = await renderHook(() => useSavedGame('ann'));
  await waitFor(() => expect(second.result.current.state?.balance).toBe(7000));
});

it('never starts a new game when the online one can’t be reached', async () => {
  download.mockRejectedValue(new Error('offline'));
  const { result } = await renderHook(() => useSavedGame('ann'));
  await waitFor(() => expect(result.current.loadFailed).toBe(true));
  expect(result.current.state).toBeNull();
  await act(() => result.current.saveNow());
  expect(upload).not.toHaveBeenCalled();

  download.mockResolvedValue(gameWith(3000));
  await act(() => result.current.load());
  expect(result.current.state?.balance).toBe(3000);
});

it('gives the game played before accounts to the first player only', async () => {
  await AsyncStorage.setItem('step-buddies/game', JSON.stringify(gameWith(2000)));
  const ann = await renderHook(() => useSavedGame('ann'));
  await waitFor(() => expect(ann.result.current.state?.balance).toBe(2000));
  const ben = await renderHook(() => useSavedGame('ben'));
  await waitFor(() => expect(ben.result.current.state?.balance).toBe(0));
});
