module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!(postprocessing|@react-native|react-native|@react-navigation|react-redux|@reduxjs|immer|redux|react-native-qrcode-svg|react-native-svg)/)',
  ],
};
