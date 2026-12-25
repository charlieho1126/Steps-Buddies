import type { Session } from '@supabase/supabase-js';
import { createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react';

import { authMessage } from './authErrors';
import { supabase } from './supabase';

export interface Player {
  id: string;
  name: string;
  email: string;
}

/** Null `error` means it worked. */
export interface AuthResult {
  error: string | null;
  /** True when the player must open an emailed link before they can sign in. */
  needsConfirmation?: boolean;
}

interface Auth {
  /** False when the app runs without accounts. */
  enabled: boolean;
  /** False while a saved sign-in is still being checked. */
  ready: boolean;
  player: Player | null;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<AuthResult>;
}

const AuthContext = createContext<Auth | null>(null);

const NO_ACCOUNTS: AuthResult = { error: 'Accounts aren’t set up in this version.' };

async function signIn(email: string, password: string): Promise<AuthResult> {
  if (!supabase) return NO_ACCOUNTS;
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return { error: error && authMessage(error) };
}

async function signUp(name: string, email: string, password: string): Promise<AuthResult> {
  if (!supabase) return NO_ACCOUNTS;
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username: name } },
  });
  return { error: error && authMessage(error), needsConfirmation: !error && !data.session };
}

async function signOut(): Promise<AuthResult> {
  if (!supabase) return NO_ACCOUNTS;
  // Only this device. Other phones stay signed in.
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  return { error: error && authMessage(error) };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(supabase === null);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const id = session?.user.id;
  const email = session?.user.email ?? '';
  const name = String(session?.user.user_metadata.username || 'Walker');

  const auth = useMemo(
    () => ({
      enabled: supabase !== null,
      ready,
      player: id ? { id, name, email } : null,
      signIn,
      signUp,
      signOut,
    }),
    [ready, id, name, email],
  );

  return <AuthContext value={auth}>{children}</AuthContext>;
}

export function useAuth(): Auth {
  const auth = use(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}
