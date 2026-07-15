/**
 * react-native-reanimated@3.16.5 has one function (getViewProp's UI-thread
 * callback) that captures `this` implicitly via `[=]`, which newer NDKs
 * (27+, C++20) reject under -Werror=deprecated-this-capture. Later
 * reanimated releases fixed this upstream via a version-conditional macro;
 * we're pinned to 3.16.5 for RN 0.76 compatibility, so we patch it here
 * instead of hand-maintaining a diff (patch-package's yarn/npm workspace
 * detection misfires against npm workspaces' `workspaces` field).
 *
 * Idempotent: safe to run after every `npm install`.
 */
const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-native-reanimated',
  'Common/cpp/reanimated/NativeModules/NativeReanimatedModule.cpp'
);

if (!fs.existsSync(target)) {
  console.log('[patch-reanimated] target file not found, skipping (reanimated not installed?)');
  process.exit(0);
}

const original = fs.readFileSync(target, 'utf8');
const needle = 'uiScheduler_->scheduleOnUI([=]() {';
const replacement = 'uiScheduler_->scheduleOnUI([=, this]() {';

if (!original.includes(needle)) {
  console.log('[patch-reanimated] already patched or pattern not found, skipping');
  process.exit(0);
}

fs.writeFileSync(target, original.replace(needle, replacement));
console.log('[patch-reanimated] applied this-capture fix to NativeReanimatedModule.cpp');
