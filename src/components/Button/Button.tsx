import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import { styles } from './Button.styles';
import { useThemeColors } from '../../core/theme/useThemeColors';
import { Typography } from '../Typography/Typography';

type ButtonVariant = 'default' | 'disabled' | 'secondary' | 'link';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export const Button = ({
  title,
  variant = 'default',
  fullWidth = true,
  style,
  ...rest
}: ButtonProps) => {
  const colors = useThemeColors();

  const getButtonStyle = () => {
    switch (variant) {
      case 'disabled':
        return {
          backgroundColor: colors.greyLight,
          textColor: colors.grey,
        };
      case 'secondary':
        return {
          backgroundColor: colors.greenLight,
          textColor: colors.blueDark,
        };
      case 'link':
        return {
          backgroundColor: colors.transparent,
          textColor: colors.white,
        }
      default:
        return {
          backgroundColor: colors.blueLight,
          textColor: colors.white,
        };
    }
  };

  const { backgroundColor, textColor } = getButtonStyle();

  const dynamicStyle: ViewStyle = {
    backgroundColor,
    width: fullWidth ? '100%' : undefined,
    alignSelf: fullWidth ? 'stretch' : 'center',
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      style={[styles.buttonBase, dynamicStyle, style]}
      activeOpacity={variant === 'disabled' ? 1 : 0.8}
      disabled={variant === 'disabled'}
      {...rest}
    >
      <Typography variant="h5" color={textColor}>
        {title}
      </Typography>
    </TouchableOpacity>
  );
};
