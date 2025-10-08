import React from 'react';
import { View } from 'react-native';
import { WalletAssetTop, WalletAssetBottom } from './WalletAssets';
import { styles } from './WalletBackground.styles';
import { useThemeColors } from '../../../core/theme/useThemeColors';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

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
  const anim = useSharedValue(0);

  React.useEffect(() => {
    if (animated) {
      anim.value = withRepeat(
        withSequence(withTiming(-10, { duration: 1500 }), withTiming(10, { duration: 1500 })),
        -1,
        true
      );
    }
  }, [animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: anim.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.blueDark }]}>
      {variant === 'default' && (
        <>
          {animated ? (
            <>
              <Animated.View style={[animatedStyle]}>
                <WalletAssetTop />
              </Animated.View>
              <Animated.View style={[animatedStyle]}>
                <WalletAssetBottom />
              </Animated.View>
            </>
          ) : (
            <>
              <WalletAssetTop />
              <WalletAssetBottom />
            </>
          )}
        </>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
};
