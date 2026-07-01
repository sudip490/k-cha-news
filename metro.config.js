// Learn more: https://docs.expo.dev/guides/customizing-metro/
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Defensive: keep the React 19 *beta* copy that ships inside @expo/cli's static
// canary templates out of the app's module graph. If it ever shadows the
// project's React 18 it surfaces as:
//   "Cannot read properties of undefined (reading 'ReactCurrentDispatcher')"
// Pinning to a single React avoids that whole class of mismatch.
const blockReactCanary = /node_modules[\\/]@expo[\\/]cli[\\/]static[\\/].*/;
config.resolver.blockList = config.resolver.blockList
  ? [].concat(config.resolver.blockList, blockReactCanary)
  : blockReactCanary;

module.exports = config;
