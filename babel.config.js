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
          '@utils': './src/utils',
          '@types': './src/types',
          // '@validates': './src/utils/validates',
          // '@apis': './src/utils/apis',
          // '@axios': './src/utils/axios',
        },
        extensions: ['.ios.js', '.android.js', '.js', '.json'],
      },
    ],
    'react-native-reanimated/plugin', // * Reanimated plugin has to be listed last.
  ],
};
