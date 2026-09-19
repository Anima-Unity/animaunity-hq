const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Batasi folder yang diawasi HANYA pada direktori source code JS/TS
// Mencegah FallbackWatcher memindai seluruh node_modules & folder apps lain
config.watchFolders = [
  projectRoot,
  path.resolve(monorepoRoot, 'packages'), // Sertakan ini jika punya internal shared package JS
];

// 2. Node modules resolution paths (tetap agar resolver bisa cari modul)
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

// 3. Blocklist komprehensif untuk Metro Resolver
const existingBlockList = Array.isArray(config.resolver.blockList)
  ? config.resolver.blockList
  : config.resolver.blockList
  ? [config.resolver.blockList]
  : [];

config.resolver.blockList = [
  ...existingBlockList,
  // Mengabaikan direktori apps/packages luar
  new RegExp(`${path.resolve(monorepoRoot, 'apps/web-portal')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'apps/backend-kotlin')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'docs')}/.*`),
  new RegExp(`${path.resolve(monorepoRoot, 'infra')}/.*`),
  
  // Mengabaikan file native/non-JS di node_modules
  /node_modules\/.*\/android\/.*/,
  /node_modules\/.*\/ios\/.*/,
  /node_modules\/@react-native\/gradle-plugin\/.*/,
  /node_modules\/react-native\/ReactAndroid\/.*/,
  /node_modules\/react-native\/ReactCommon\/.*/,
];

// 4. Pengaturan eksplisit untuk metro-file-map (watcher)
config.watcher = {
  ...config.watcher,
  healthCheck: {
    enabled: false,
  },
};

config.resolver.unstable_enablePackageExports = false;

module.exports = config;
