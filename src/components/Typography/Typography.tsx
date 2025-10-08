import React from 'react';
import { Text, TextProps } from 'react-native';
import { getTypographyStyle } from './Typography.styles';

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'p'
  | 'p-small';

interface TypographyProps extends TextProps {
  children: React.ReactNode;
  variant?: TypographyVariant;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export const Typography = ({
  children,
  variant = 'p',
  color = '#FFFFFF',
  align = 'center',
  style,
  ...rest
}: TypographyProps) => {
  return (
    <Text style={[getTypographyStyle(variant), { color, textAlign: align }, style]} {...rest}>
      {children}
    </Text>
  );
};
