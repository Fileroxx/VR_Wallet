import { DefaultTheme as NavigationDefaultTheme, Theme } from '@react-navigation/native';
import { colors } from './colors';

export const AppTheme: Theme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: colors.blueLight,
    background: colors.blueDark,
    card: colors.white,
    text: colors.white,
    border: colors.greyLight,
    notification: colors.red,
  },
};
