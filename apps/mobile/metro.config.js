const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Watch root monorepo untuk resolve shared packages/assets

// 2. Node modules resolution paths
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

// 3. Blocklist direktori berat di luar mobile agar tidak menguras inotify watcher
const existingBlockList = Array.isArray(config.resolver.blockList)
  ? config.resolver.blockList
  : config.resolver.blockList
  ? [config.resolver.blockList]
  : [];

config.resolver.blockList = [
  ...existingBlockList,
  // Abaikan folder apps web-portal dan build artifact Next.js
  new RegExp(`${path.resolve(monorepoRoot, 'apps/web-portal')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'apps/web-portal/.next')}/.*`),
  
  // Abaikan backend Kotlin & Gradle artifacts
  new RegExp(`${path.resolve(monorepoRoot, 'apps/backend-kotlin')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'apps/backend-kotlin/build')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'apps/backend-kotlin/.gradle')}/.*`),

  // Abaikan build native Android di dalam mobile
  new RegExp(`${path.resolve(projectRoot, 'android/app/build')}/.*`),
  new RegExp(`${path.resolve(projectRoot, 'android/.gradle')}/.*`),
  
  // Abaikan dokumentasi & tools
  new RegExp(`${path.resolve(monorepoRoot, 'docs')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'infra')}/.*`),

// Abaikan source native Android/iOS di semua node_modules (gak dibutuhin buat JS bundling)
  /node_modules\/.*\/android\/.*/,
  /node_modules\/.*\/ios\/.*/,
  // Abaikan source native React Native sendiri (ribuan folder locale/resource)
  /node_modules\/react-native\/ReactAndroid\/.*/,
  /node_modules\/react-native\/ReactCommon\/.*/,
];

config.resolver.unstable_enablePackageExports = false;

module.exports = config;
