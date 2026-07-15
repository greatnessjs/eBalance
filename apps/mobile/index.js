/**
 * @format
 */

import {AppRegistry} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import App from './App';
import {name as appName} from './app.json';

// Must be registered before AppRegistry.registerComponent so RNFirebase can
// deliver messages while the app is backgrounded or killed.
messaging().setBackgroundMessageHandler(async () => undefined);

AppRegistry.registerComponent(appName, () => App);
