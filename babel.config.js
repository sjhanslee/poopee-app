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
          '@config': './src/config',
          '@constants': './src/constants',
          // '@i18n': './src/i18n',
          // '@locales': './src/locales',
          '@navigation': './src/navigation',
          '@routes': './src/navigation/routes.ts',
          '@screens': './src/screens',
          // '@styles': './src/styles',
          '@utils': './src/utils',
          // '@validates': './src/utils/validates',
          // '@apis': './src/utils/apis',
          // '@axios': './src/utils/axios',
        },
        extensions: ['.ios.js', '.android.js', '.js', '.json'],
      },
    ],
  ],
};
