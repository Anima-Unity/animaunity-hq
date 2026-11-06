const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

// Abaikan pnpm virtual store & nested node_modules dari file watcher agar tidak ENOSPC di PRoot
config.resolver.blockList = [
  /node_modules\/\.pnpm\/.*/,
  /node_modules\/.*\/node_modules\/.*/,
];

config.watcher = {
  ...config.watcher,
  healthCheck: { enabled: false },
};

module.exports = config;
