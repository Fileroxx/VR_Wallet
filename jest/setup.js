import '@testing-library/jest-native/extend-expect';

global.__reanimatedWorkletInit = () => {};

jest.mock('react-native/Libraries/LayoutAnimation/LayoutAnimation', () => ({
  ...jest.requireActual('react-native/Libraries/LayoutAnimation/LayoutAnimation'),
  configureNext: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  }),
  SafeAreaProvider: ({ children }) => children,
}));

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useTheme: () => ({
    colors: {
      background: '#000000',
      primary: '#1FF240',
      text: '#FFFFFF',
      card: '#121212',
      border: '#222222',
      notification: '#FF0000',
    },
  }),
}));