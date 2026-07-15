import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

/**
 * React Navigation bubbles an unresolved `navigate()` call up to ancestor
 * navigators automatically, so calling this from deep inside a tab's own
 * stack still reaches root-level modal routes (AddTransaction, SmsReview,
 * SmsPaste, ComingSoon) — this hook just gives that call proper typing.
 */
export function useRootNavigation() {
  return useNavigation<NativeStackNavigationProp<RootStackParamList>>();
}
