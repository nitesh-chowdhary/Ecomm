module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['react-native-worklets/plugin'],
    [
      'module-resolver',
      {
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@assets': './src/components',
          '@components': './src/components',
          '@core': './src/components/core/index',
          '@ui': './src/components/ui/index',
          '@config': './src/config',
          '@constants': './src/constants',
          '@screens': './src/screens',
          '@hooks': './src/hooks/index',
          '@navigation': './src/navigation/index',
          '@providers': './src/providers/index',
          '@schema': './src/schema/index',
          '@services': './src/services/index',
          '@store': './src/store/index',
          '@styles': './src/styles/index',
          '@types': './src/types/index',
          '@utils': './src/utils/index',
        },
      },
    ],
  ],
};
