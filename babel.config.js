/**
 * @file babel.config.js
 * @description Babel configuration for LOADOUT.
 * react-native-reanimated/plugin MUST be listed last so UI-thread worklets
 * transform properly.
 */
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-reanimated/plugin'],
  };
};
