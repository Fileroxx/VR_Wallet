import { useTheme } from '@react-navigation/native';
import { colors as baseColors } from './colors';

export function useThemeColors() {
  const { colors } = useTheme();
  return {
    ...baseColors,
    ...colors,
  };
}
