const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);

// Force Metro to use the root's single copy of react and react-native and ignore
// any nested node_modules that could cause duplicate React copies (invalid hooks).
const config = {
  watchFolders: [path.resolve(__dirname, 'bitbybit-tech-triathlon')],
  resolver: {
    ...defaultConfig.resolver,
    disableHierarchicalLookup: true,
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
    extraNodeModules: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-native': path.resolve(__dirname, 'node_modules/react-native'),
    },
    blockList: exclusionList([
      // If the nested app has its own node_modules, exclude it from resolution
      new RegExp(
        `${path
          .resolve(__dirname, 'bitbybit-tech-triathlon', 'node_modules')
          .replace(/\\/g, '\\\\')}[\\/].*`
      ),
    ]),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
