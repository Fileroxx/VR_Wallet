import React, { ReactElement } from 'react';
import { View, ViewProps } from 'react-native';
import { styles } from './Grid.styles';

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

  const spacedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;

    const element = child as ReactElement<{ style?: any }>;

    return React.cloneElement(element, {
      style: [
        { paddingHorizontal: gap / 2, paddingVertical: gap / 2 },
        element.props?.style,
      ],
    });
  });

  return (
    <View
      style={[
        styles.grid,
        {
          alignItems: align,
          justifyContent: justify,
          marginHorizontal: -gap / 2,
          marginVertical: -gap / 2,
        },
        style,
      ]}
      {...rest}
    >
      {spacedChildren}
    </View>
  );
};
