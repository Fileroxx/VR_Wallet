import React from 'react';
import { View, ViewProps } from 'react-native';
import { useGridItem } from './GridItem.hook';

interface GridItemProps extends ViewProps {
  col?: number;
  children: React.ReactNode;
}

export const GridItem = ({ col = 12, style, children, ...rest }: GridItemProps) => {
  const { gridItemStyle } = useGridItem(col);

  return (
    <View style={[gridItemStyle, style]} {...rest}>
      {children}
    </View>
  );
};
