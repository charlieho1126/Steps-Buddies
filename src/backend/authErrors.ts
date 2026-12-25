import { isAuthRetryableFetchError, type AuthError } from '@supabase/supabase-js';

const MESSAGES: Record<string, string> = {
  invalid_credentials: 'That email and password don’t match. Check them and try again.',
  email_not_confirmed: 'Open the link we emailed you, then sign in.',
  user_already_exists: 'That email already has an account. Sign in instead.',
  email_exists: 'That email already has an account. Sign in instead.',
  weak_password: 'That password is too easy to guess. Try a longer one.',
  email_address_invalid: 'That email doesn’t look right. Check it and try again.',
  validation_failed: 'That email doesn’t look right. Check it and try again.',
  email_address_not_authorized: 'We can’t send email to that address yet. Ask Yap or Charlie for help.',
  over_email_send_rate_limit: 'Too many sign-ups just now. Try again in an hour.',
  over_request_rate_limit: 'Too many tries. Wait a few minutes, then try again.',
};

/** What went wrong and what to do about it, in the app's own words. */
export function authMessage(error: AuthError): string {
  if (isAuthRetryableFetchError(error)) {
    return 'Can’t reach Step Buddies. Check your connection and try again.';
  }
  return MESSAGES[error.code ?? ''] ?? 'Something went wrong. Try again in a moment.';
}
