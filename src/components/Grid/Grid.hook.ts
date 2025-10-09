import React, { ReactElement, useMemo } from 'react';
import { ViewStyle } from 'react-native';

export const useGrid = (
  children: React.ReactNode,
  gap: number,
  align: 'flex-start' | 'center' | 'flex-end' | 'stretch',
  justify: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around'
) => {

  const spacedChildren = useMemo(() => {
    return React.Children.map(children, (child) => {
      if (!React.isValidElement(child)) return child;

      const element = child as ReactElement<{ style?: any }>;

      return React.cloneElement(element, {
        style: [
          { paddingHorizontal: gap / 2, paddingVertical: gap / 2 },
          element.props?.style,
        ],
      });
    });
  }, [children, gap]);

  const gridStyle = useMemo<ViewStyle>(
    () => ({
      alignItems: align,
      justifyContent: justify,
      marginHorizontal: -gap / 2,
      marginVertical: -gap / 2,
    }),
    [align, justify, gap]
  );

  return {
    spacedChildren,
    gridStyle,
  };
};