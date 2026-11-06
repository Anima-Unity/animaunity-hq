const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 1. HANYA pantau folder source code. JANGAN masukkan node_modules atau root monorepo
config.watchFolders = [
  path.resolve(projectRoot, 'src'),
  path.resolve(monorepoRoot, 'packages'),
];

// 2. Jalur resolusi modul tetap mengarah ke node_modules
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

// 3. Blocklist folder luar
config.resolver.blockList = [
  new RegExp(`${escapeRegExp(path.resolve(monorepoRoot, 'apps/web-portal'))}/.*`),
  new RegExp(`${escapeRegExp(path.resolve(monorepoRoot, 'apps/backend-kotlin'))}/.*`),
  new RegExp(`${escapeRegExp(path.resolve(monorepoRoot, 'docs'))}/.*`),
  new RegExp(`${escapeRegExp(path.resolve(monorepoRoot, 'infra'))}/.*`),
];

// 4. Nonaktifkan Watchman (sering bermasalah di PRoot)
config.watcher = {
  ...config.watcher,
  watchman: false,
  healthCheck: { enabled: false },
};

config.resolver.unstable_enableSymlinks = true;
config.resolver.unstable_enablePackageExports = true;

module.exports = config;
