import React from 'react';
import { View, ViewProps, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './Container.styles';

interface ContainerProps extends ViewProps {
  children?: React.ReactNode;
  align?: 'center' | 'top' | 'bottom';
  spacing?: number; 
}

export const Container = ({
  children,
  style,
  align = 'center',
  spacing = 24,
  ...rest
}: ContainerProps) => {
  const insets = useSafeAreaInsets();

  const alignment: Record<'center' | 'top' | 'bottom', ViewStyle> = {
    center: { justifyContent: 'center', alignItems: 'center' },
    top: { justifyContent: 'flex-start', alignItems: 'center' },
    bottom: { justifyContent: 'flex-end', alignItems: 'center' },
  };

  return (
    <View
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
