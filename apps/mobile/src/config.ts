import { Platform } from 'react-native';

/**
 * Android emulators reach the host machine's localhost via 10.0.2.2, not
 * 127.0.0.1/localhost — iOS simulators can use localhost directly. Override
 * with a real deployed URL for staging/production builds.
 */
const DEV_API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:4000/api/v1' : 'http://localhost:4000/api/v1';

export const API_BASE_URL = __DEV__ ? DEV_API_BASE_URL : 'https://api.ebalance.app/api/v1';
