const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Folder native tidak dibutuhkan bundler JS → kurangi beban watcher (ENOSPC di proot)
// Hanya blok folder native yang langsung di root package (bukan build/android dsb.)
config.resolver.blockList = [
  ...[].concat(config.resolver.blockList ?? []),
  /node_modules\/(@[^/]+\/)?[^/]+\/(android|ios|windows|macos|ReactAndroid|ReactCommon|Pods)\/.*/,
];

config.watcher = {
  ...config.watcher,
  healthCheck: { enabled: false },
};

module.exports = config;
