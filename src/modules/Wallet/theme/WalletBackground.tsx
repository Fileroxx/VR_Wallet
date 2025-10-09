import React from 'react';
import { View } from 'react-native';
import { WalletAssetTop, WalletAssetBottom } from './WalletAssets';
import { styles } from './WalletBackground.styles';
import { useThemeColors } from '../../../core/theme/useThemeColors';

interface WalletBackgroundProps {
  children: React.ReactNode;
  animated?: boolean;
  variant?: 'default' | 'clean';
}

export const Background = ({
  children,
  animated = false,
  variant = 'default',
}: WalletBackgroundProps) => {
  const colors = useThemeColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.blueDark }]}>
      {variant === 'default' && (
        <>
          <WalletAssetTop animated={animated} />
          <WalletAssetBottom animated={animated} />
        </>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
};
