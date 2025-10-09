import { useMemo } from 'react';
import { DimensionValue, ViewStyle } from 'react-native';

export const useGridItem = (col: number) => {
  const widthPercent = useMemo(() => `${(col / 12) * 100}%` as DimensionValue, [col]);

  const gridItemStyle = useMemo<ViewStyle>(
    () => ({
      width: widthPercent,
      flexGrow: 0,
      flexShrink: 0,
    }),
    [widthPercent]
  );

  return {
    widthPercent,
    gridItemStyle,
  };
};
