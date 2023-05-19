module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@animations': './src/assets/animations',
          '@icons': './src/assets/icons',
          '@images': './src/assets/images',
          '@components': './src/components',
          '@atoms': './src/components/atoms',
          '@molecules': './src/components/molecules',
          '@organisms': './src/components/organisms',
          '@templates': './src/components/templates',
          '@config': './src/config',
          '@constants': './src/constants',
          '@gql': './src/gql',
          '@hooks': './src/hooks',
          // '@i18n': './src/i18n',
          // '@locales': './src/locales',
          '@navigation': './src/navigation',
          '@routes': './src/navigation/routes.ts',
          '@screens': './src/screens',
          // '@styles': './src/styles',
          '@translations': './src/translations',
          '@types': './src/types',
          '@utils': './src/utils',
          // '@validates': './src/utils/validates',
          // '@apis': './src/utils/apis',
          // '@axios': './src/utils/axios',
        },
        extensions: ['.ios.js', '.android.js', '.js', '.json'],
      },
    ],
    [
      'module:react-native-dotenv',
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: '.env',
        // blocklist: null,
        // allowlist: null,
        // blacklist: null, // DEPRECATED
        // whitelist: null, // DEPRECATED
        // safe: false,
        // allowUndefined: true,
        // verbose: false,
      },
    ], // ! delete if uninstalling react-native-dotenv
    'react-native-reanimated/plugin', // * Reanimated plugin has to be listed last.
  ],
};
