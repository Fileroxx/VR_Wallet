import { AppTheme } from '../../../core/theme/App.theme';
import { colors } from '../../../core/theme/colors';
import { Theme } from '@react-navigation/native';

export const WalletTheme: Theme = {
  ...AppTheme,
  colors: {
    ...AppTheme.colors,
    primary: colors.blueLight,
    background: colors.blueDark,
    card: colors.white,
    text: colors.white,
    border: colors.greyLight,
    notification: colors.red,
  },
};
