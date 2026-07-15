module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          // Points at shared's source (not dist) so edits are picked up by
          // Metro fast refresh without a separate tsc -b step in dev. CI
          // typechecks against the built package instead (see tsconfig).
          '@ebalance/shared': '../../packages/shared/src',
        },
      },
    ],
    // react-native-reanimated's plugin must always be listed last.
    'react-native-reanimated/plugin',
  ],
};
