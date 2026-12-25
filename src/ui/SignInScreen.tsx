import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '@/backend/AuthProvider';

import { Button } from './Button';
import { Field } from './Field';
import { Hills } from './Hills';
import { Panel } from './Panel';
import { PetPicture } from './PetPicture';
import { Text } from './Text';
import { colors, fonts, radius } from './theme';

const MIN_PASSWORD = 8;
const MAX_NAME = 20;

export function SignInScreen() {
  const { top, bottom } = useSafeAreaInsets();
  const { signIn, signUp } = useAuth();
  const [joining, setJoining] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const problem = () => {
    if (joining && !name.trim()) return 'Add a name so your friends know it’s you.';
    if (!email.includes('@')) return 'Add your email address.';
    if (!password) return 'Add your password.';
    if (joining && password.length < MIN_PASSWORD) {
      return `Use at least ${MIN_PASSWORD} characters for your password.`;
    }
    return null;
  };

  const submit = async () => {
    if (busy) return;
    const found = problem();
    setMessage(found);
    if (found) return;

    setBusy(true);
    const result = joining
      ? await signUp(name.trim(), email.trim(), password)
      : await signIn(email.trim(), password);
    setBusy(false);
    if (result.needsConfirmation) {
      setJoining(false);
      setPassword('');
      setMessage(`Open the link we sent to ${email.trim()}, then sign in here.`);
    } else {
      setMessage(result.error);
    }
  };

  const switchMode = () => {
    setJoining(!joining);
    setMessage(null);
  };

  const action = joining ? 'Create account' : 'Sign in';

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={{ paddingBottom: bottom + 32 }}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled">
      <View style={[styles.scene, { paddingTop: top + 20 }]}>
        <Hills />
        <Text role="heading" style={styles.title} maxFontSizeMultiplier={1.3}>
          Step Buddies
        </Text>
        <View style={styles.pets}>
          <PetPicture species="corgi" size={156} />
          <PetPicture species="red-panda" size={128} />
        </View>
      </View>

      <Panel style={styles.form}>
        <Text variant="heading">{joining ? 'Join the walk' : 'Welcome back'}</Text>
        {joining && (
          <Field
            label="Name"
            value={name}
            onChangeText={setName}
            maxLength={MAX_NAME}
            autoComplete="nickname"
            textContentType="nickname"
          />
        )}
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          inputMode="email"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="username"
        />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoComplete={joining ? 'new-password' : 'current-password'}
          textContentType={joining ? 'newPassword' : 'password'}
          onSubmitEditing={submit}
        />
        {message && (
          <View role="alert" style={styles.message}>
            <Text>{message}</Text>
          </View>
        )}
        <Button label={busy ? 'One moment…' : action} onPress={submit} disabled={busy} />
        <Button
          quiet
          label={joining ? 'I already have an account' : 'I’m new here'}
          onPress={switchMode}
          disabled={busy}
        />
      </Panel>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: colors.hillNear },
  scene: { alignItems: 'center', overflow: 'hidden', backgroundColor: colors.sky, paddingBottom: 44 },
  title: { fontFamily: fonts.display, fontSize: 44, lineHeight: 54, color: colors.ink },
  pets: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 28 },
  form: { width: '90%', maxWidth: 480, alignSelf: 'center' },
  message: { backgroundColor: colors.goldSoft, borderRadius: radius.panel / 2, padding: 12 },
});
