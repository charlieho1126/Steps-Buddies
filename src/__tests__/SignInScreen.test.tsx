import { fireEvent, render, screen } from '@testing-library/react-native';

import { useAuth } from '@/backend/AuthProvider';
import { SignInScreen } from '@/ui/SignInScreen';

jest.mock('@/backend/AuthProvider', () => ({ useAuth: jest.fn() }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const signIn = jest.fn();
const signUp = jest.fn();

beforeEach(() => {
  signIn.mockReset().mockResolvedValue({ error: null });
  signUp.mockReset().mockResolvedValue({ error: null });
  jest.mocked(useAuth).mockReturnValue({ signIn, signUp } as never);
});

it('signs in with a trimmed email and shows what went wrong', async () => {
  signIn.mockResolvedValue({ error: 'That email and password don’t match.' });
  await render(<SignInScreen />);
  await fireEvent.changeText(screen.getByLabelText('Email'), ' ann@example.com ');
  await fireEvent.changeText(screen.getByLabelText('Password'), 'walkies123');
  await fireEvent.press(screen.getByText('Sign in'));
  expect(signIn).toHaveBeenCalledWith('ann@example.com', 'walkies123');
  expect(await screen.findByText('That email and password don’t match.')).toBeTruthy();
});

it('checks the form before creating an account, then asks for confirmation', async () => {
  signUp.mockResolvedValue({ error: null, needsConfirmation: true });
  await render(<SignInScreen />);
  await fireEvent.press(screen.getByText('I’m new here'));
  await fireEvent.changeText(screen.getByLabelText('Name'), 'Ann');
  await fireEvent.changeText(screen.getByLabelText('Email'), 'ann@example.com');
  await fireEvent.changeText(screen.getByLabelText('Password'), 'short');
  await fireEvent.press(screen.getByText('Create account'));
  expect(signUp).not.toHaveBeenCalled();

  await fireEvent.changeText(screen.getByLabelText('Password'), 'walkies123');
  await fireEvent.press(screen.getByText('Create account'));
  expect(signUp).toHaveBeenCalledWith('Ann', 'ann@example.com', 'walkies123');
  expect(await screen.findByText(/Open the link we sent to ann@example.com/)).toBeTruthy();
});
