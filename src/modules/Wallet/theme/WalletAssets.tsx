import React from 'react';
import { View } from 'react-native';
import { useThemeColors } from '../../../core/theme/useThemeColors';

export const WalletAssetTop = () => {
  const colors = useThemeColors();

  return (
    <View
      style={{
        position: 'absolute',
        top: -200,
        left: -100,
        width: 350,
        height: 350,
        backgroundColor: colors.greyLight,
        opacity: 0.2,
        borderRadius: 50,
        transform: [{ rotate: '57deg' }],
      }}
    />
  );
};

export const WalletAssetBottom = () => {
  const colors = useThemeColors();

  return (
    <View
      style={{
        position: 'absolute',
        bottom: -150,
        right: -180,
        width: 350,
        height: 345,
        backgroundColor: colors.greyLight,
        opacity: 0.2,
        borderRadius: 50,
        transform: [{ rotate: '39.93deg' }],
      }}
    />
  );
};
