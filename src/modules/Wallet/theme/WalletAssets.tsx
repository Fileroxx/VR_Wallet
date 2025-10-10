import { useCallback } from 'react';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useThemeColors } from '../../../core/theme/useThemeColors';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface AssetProps {
  animated?: boolean;
}

export const WalletAssetTop = ({ animated = false }: AssetProps) => {
  const colors = useThemeColors();
  const top = useSharedValue(-200);
  const left = useSharedValue(-100);
  const opacity = useSharedValue(0.2);

  useFocusEffect(
    useCallback(() => {
      if (animated) {
        top.value = -300;
        left.value = -200;
        opacity.value = 0.2;

        top.value = withTiming(-120, { duration: 600, easing: Easing.out(Easing.quad) });
        left.value = withTiming(-100, { duration: 600, easing: Easing.out(Easing.quad) });
        opacity.value = withTiming(0.2, { duration: 600, easing: Easing.out(Easing.quad) });
      }
     
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [animated])
  );

  const animatedStyle = useAnimatedStyle(() => ({
    width: 360,
    height: 500,
    top: top.value,
    left: left.value,
    opacity: opacity.value,
    transform: [{ rotate: '57deg' }],
  }));

  const Component = animated ? Animated.View : View;

  return (
    <Component
      style={[
        {
          position: 'absolute',
          top: -200,
          left: -100,
          width: 350,
          height: 350,
          backgroundColor: colors.greyLight,
          opacity: 0.2,
          borderRadius: 50,
          transform: [{ rotate: '57deg' }],
        },
        animated && animatedStyle,
      ]}
    />
  );
};


export const WalletAssetBottom = ({ animated = false }: AssetProps) => {
  const colors = useThemeColors();
  const bottom = useSharedValue(-150);
  const right = useSharedValue(-180);
  const opacity = useSharedValue(0.2);

  useFocusEffect(
    useCallback(() => {
      if (animated) {
     
        bottom.value = -150;
        right.value = -180;
        opacity.value = 0.2;

        bottom.value = withTiming(-100, { duration: 600, easing: Easing.out(Easing.quad) });
        right.value = withTiming(-130, { duration: 600, easing: Easing.out(Easing.quad) });
        opacity.value = withTiming(0.2, { duration: 600, easing: Easing.out(Easing.quad) });
      }
    }, [animated])
  );

  const animatedStyle = useAnimatedStyle(() => ({
    width: 360,
    height: 460,
    bottom: bottom.value,
    right: right.value,
    opacity: opacity.value,
    transform: [{ rotate: '49.93deg' }],
  }));

  const Component = animated ? Animated.View : View;

  return (
    <Component
      style={[
        {
          position: 'absolute',
          bottom: -150,
          right: -180,
          width: 350,
          height: 345,
          backgroundColor: colors.greyLight,
          opacity: 0.2,
          borderRadius: 50,
          transform: [{ rotate: '39.93deg' }],
        },
        animated && animatedStyle,
      ]}
    />
  );
};