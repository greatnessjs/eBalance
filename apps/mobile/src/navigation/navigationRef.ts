import { createNavigationContainerRef } from '@react-navigation/native';
import type { RootStackParamList } from './types';

/**
 * Imperative escape hatch for code that navigates from outside any screen's
 * component tree (e.g. useSmsListener, mounted at the app root above
 * NavigationContainer) — useNavigation() only works for descendants of the
 * Navigator, which this code isn't.
 */
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate<RouteName extends keyof RootStackParamList>(
  ...args: undefined extends RootStackParamList[RouteName]
    ? [screen: RouteName] | [screen: RouteName, params: RootStackParamList[RouteName]]
    : [screen: RouteName, params: RootStackParamList[RouteName]]
) {
  if (navigationRef.isReady()) {
    // @ts-expect-error -- spread args match the overloaded navigate signature at runtime
    navigationRef.navigate(...args);
  }
}
