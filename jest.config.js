module.exports = {
  preset: 'react-native',

  setupFilesAfterEnv: [
    '@testing-library/jest-native/extend-expect',
    '<rootDir>/jest/setup.js',
  ],

  transformIgnorePatterns: [
    'node_modules/(?!(react-native'
      + '|@react-native(-community)?'
      + '|react-clone-referenced-element'
      + '|@react-navigation'
      + '|react-navigation'
      + '|react-native-reanimated'
      + '|react-native-vector-icons'
      + '|react-native-worklets'
      + '|react-redux'
      + '|@reduxjs/toolkit'
      + '|immer'
      + '|react-native-svg'
      + '|react-native-safe-area-context'
      + ')/)',
  ],

  moduleNameMapper: {
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
    '^react-native-reanimated$': '<rootDir>/__mocks__/react-native-reanimated.js',
    '^react-native-vector-icons$': '<rootDir>/__mocks__/react-native-vector-icons.js',
    '^@react-navigation/native-stack$': '<rootDir>/__mocks__/@react-navigation/native-stack.js',
    '^@react-navigation/native$': '<rootDir>/__mocks__/@react-navigation/native.js',
  },

  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],

  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/index.ts',
    '!src/**/*.styles.ts',
    '!src/**/*.d.ts',
  ],
  coverageDirectory: 'coverage',

  globals: {
    __reanimatedWorkletInit: () => {},
  },

  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
};
