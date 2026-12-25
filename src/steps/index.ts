import { Platform } from 'react-native';

import { phonePedometer } from './phonePedometer';
import type { StepSource } from './types';

/** Null where real steps aren't supported yet (web and Android). Those use the test button. */
export const stepSource: StepSource | null = Platform.OS === 'ios' ? phonePedometer : null;
