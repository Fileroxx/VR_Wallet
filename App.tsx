import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/core/providers/AppProvider';
import AppNavigator from './src/routes/routes';
import { Provider } from 'react-redux';
import { store } from './src/store/store';

export default function App() {
  const isDarkMode = useColorScheme() === 'light';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      <Provider store={store}>
        <AppProvider>
          <AppNavigator />
        </AppProvider>
      </Provider>

    </SafeAreaProvider>
  );
}
