import React from 'react';
import { View, ViewProps } from 'react-native';

interface GridItemProps extends ViewProps {
  col?: number;
  children: React.ReactNode;
}

export const GridItem = ({ col = 12, style, children, ...rest }: GridItemProps) => {
  const widthPercent = (col / 12) * 100;

  return (
    <View
      style={[{ width: `${widthPercent}%`, flexGrow: 0, flexShrink: 0 }, style]}
      {...rest}
    >
      {children}
    </View>
  );
};
