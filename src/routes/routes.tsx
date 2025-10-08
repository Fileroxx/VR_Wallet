import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { getModuleByName } from '../core/modules/moduleRegistry';
import { AppTheme } from '../core/theme/App.theme';

export default function AppNavigator() {
  const isUserAuthenticated = true;
  const currentModule = 'wallet'; // virá do Redux, Context, ou API

  const ActiveModule = getModuleByName(currentModule);
  const ActiveRoutes = ActiveModule.routes;
  const ActiveTheme = ActiveModule.theme || AppTheme;

  return (
    <NavigationContainer theme={ActiveTheme}>
      {isUserAuthenticated ? <ActiveRoutes /> : null}
    </NavigationContainer>
  );
}
