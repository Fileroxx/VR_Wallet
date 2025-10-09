import React from 'react';
import { View, ViewProps } from 'react-native';
import { styles } from './Container.styles';
import { useContainer } from './Container.hook';

interface ContainerProps extends ViewProps {
  children?: React.ReactNode;
  align?: 'center' | 'top' | 'bottom';
  spacing?: number;
  onMeasureWidth?: (width: number) => void;
}

export const Container = ({
  children,
  style,
  align = 'center',
  spacing = 24,
  onMeasureWidth,
  ...rest
}: ContainerProps) => {
  const { handleLayout, containerStyle } = useContainer(align, spacing, onMeasureWidth);

  return (
    <View
      onLayout={onMeasureWidth ? handleLayout : undefined}
      style={[styles.base, containerStyle, style]}
      {...rest}
    >
      {children}
    </View>
  );
};
