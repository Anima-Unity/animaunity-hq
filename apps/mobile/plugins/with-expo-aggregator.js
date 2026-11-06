const {
  withAppBuildGradle,
  createRunOncePlugin,
} = require('@expo/config-plugins');

const withExpoAggregator = (config) => {
  return withAppBuildGradle(config, (config) => {
    if (config.modResults.language !== 'groovy') {
      throw new Error(
        '[with-expo-aggregator] Expected Groovy app/build.gradle'
      );
    }

    const contents = config.modResults.contents;
    const dependency = "implementation project(':expo')";

    if (contents.includes(dependency)) {
      return config;
    }

    const dependencyBlock = /^dependencies\s*\{/m;

    if (!dependencyBlock.test(contents)) {
      throw new Error(
        '[with-expo-aggregator] Could not find dependencies block'
      );
    }

    config.modResults.contents = contents.replace(
      dependencyBlock,
      (match) => `${match}\n    ${dependency}`
    );

    return config;
  });
};

module.exports = createRunOncePlugin(
  withExpoAggregator,
  'with-expo-aggregator',
  '1.0.0'
);
