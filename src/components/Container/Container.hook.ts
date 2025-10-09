import { LayoutChangeEvent, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCallback, useMemo } from 'react';

export const useContainer = (
  align: 'center' | 'top' | 'bottom',
  spacing: number,
  onMeasureWidth?: (width: number) => void
) => {
  const insets = useSafeAreaInsets();

  const alignment = useMemo<Record<'center' | 'top' | 'bottom', ViewStyle>>(
    () => ({
      center: { justifyContent: 'center', alignItems: 'stretch' },
      top: { justifyContent: 'flex-start', alignItems: 'stretch' },
      bottom: { justifyContent: 'flex-end', alignItems: 'stretch' },
    }),
    []
  );

  const handleLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const { width } = e.nativeEvent.layout;
      onMeasureWidth?.(width);
    },
    [onMeasureWidth]
  );

  const containerStyle = useMemo(
    () => ({
      paddingTop: insets.top + spacing,
      paddingBottom: insets.bottom + spacing,
      ...alignment[align],
    }),
    [insets.top, insets.bottom, spacing, align, alignment]
  );

  return {
    insets,
    handleLayout,
    containerStyle,
  };
};
