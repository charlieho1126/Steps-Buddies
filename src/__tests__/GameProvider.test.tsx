import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Pedometer } from 'expo-sensors';

import WalkScreen from '@/app/(tabs)/index';
import { AuthProvider } from '@/backend/AuthProvider';
import { GameProvider } from '@/game/GameProvider';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
// Its animation library needs a real device to load.
jest.mock('@/ui/WalkingSquad', () => ({ WalkingSquad: () => null }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-sensors', () => ({
  Pedometer: {
    isAvailableAsync: jest.fn(async () => true),
    getPermissionsAsync: jest.fn(),
    requestPermissionsAsync: jest.fn(),
    getStepCountAsync: jest.fn(),
    watchStepCount: jest.fn(() => ({ remove: jest.fn() })),
  },
}));

const pedometer = jest.mocked(Pedometer);
const permission = (granted: boolean, canAskAgain = true) =>
  ({ granted, canAskAgain, status: granted ? 'granted' : 'undetermined', expires: 'never' }) as never;

const renderWalk = () =>
  render(
    <AuthProvider>
      <GameProvider>
        <WalkScreen />
      </GameProvider>
    </AuthProvider>,
  );

beforeEach(() => {
  pedometer.getStepCountAsync.mockResolvedValue({ steps: 2345 });
});

it('asks for access, then counts today’s real iPhone steps once', async () => {
  pedometer.getPermissionsAsync.mockResolvedValue(permission(false));
  pedometer.requestPermissionsAsync.mockResolvedValue(permission(true));
  await renderWalk();
  const allow = await screen.findByText('Allow step counting');

  pedometer.getPermissionsAsync.mockResolvedValue(permission(true));
  await fireEvent.press(allow);
  expect(await screen.findByText('2,345 to spend')).toBeTruthy();
  expect(screen.queryByText('Allow step counting')).toBeNull();

  const onSteps = pedometer.watchStepCount.mock.calls[0][0];
  await act(async () => onSteps({ steps: 5 }));
  expect(screen.getByText('2,345 to spend')).toBeTruthy();

  pedometer.getStepCountAsync.mockResolvedValue({ steps: 2400 });
  await act(async () => onSteps({ steps: 60 }));
  expect(await screen.findByText('2,400 to spend')).toBeTruthy();
});

it('points to Settings when access was refused', async () => {
  pedometer.getPermissionsAsync.mockResolvedValue(permission(false, false));
  await renderWalk();
  expect(await screen.findByText('Open Settings')).toBeTruthy();
});
