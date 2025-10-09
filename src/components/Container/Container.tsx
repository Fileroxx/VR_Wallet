import React from 'react';
import { LayoutChangeEvent, View, ViewProps, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './Container.styles';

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
  const insets = useSafeAreaInsets();

  const alignment: Record<'center' | 'top' | 'bottom', ViewStyle> = {
    center: { justifyContent: 'center', alignItems: 'stretch' },
    top: { justifyContent: 'flex-start', alignItems: 'stretch' },
    bottom: { justifyContent: 'flex-end', alignItems: 'stretch' },
  };

    const handleLayout = (e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    onMeasureWidth?.(width);
  };

  return (
    <View
      onLayout={onMeasureWidth ? handleLayout : undefined}
      style={[
        styles.base,
        alignment[align],
        {
          paddingTop: insets.top + spacing,
          paddingBottom: insets.bottom + spacing,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};
