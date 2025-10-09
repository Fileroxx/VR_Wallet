import React from 'react';
import { View, ViewProps } from 'react-native';
import { styles } from './Grid.styles';
import { useGrid } from './Grid.hook';

interface GridProps extends ViewProps {
  gap?: number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  children: React.ReactNode;
}

export const Grid = ({
  gap = 8,
  align = 'flex-start',
  justify = 'flex-start',
  style,
  children,
  ...rest
}: GridProps) => {
  const { spacedChildren, gridStyle } = useGrid(children, gap, align, justify);

  return (
    <View
      style={[styles.grid, gridStyle, style]}
      {...rest}
    >
      {spacedChildren}
    </View>
  );
};