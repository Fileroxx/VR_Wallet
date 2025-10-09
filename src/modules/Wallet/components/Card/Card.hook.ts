import { useMemo } from 'react';
import { useThemeColors } from '../../../../core/theme/useThemeColors';
import { maskCardNumber } from '../../../../utils/maskCardNumber';

type CardType = 'green' | 'black';

export const useCard = (
  type: CardType,
  number: string,
  disabled: boolean = false
) => {
  const colors = useThemeColors();

  const { backgroundColor, textColor } = useMemo(() => {
    const isGreen = type === 'green';
    return {
      backgroundColor: isGreen ? colors.greenLight : colors.black,
      textColor: isGreen ? colors.greyDark : colors.white,
    };
  }, [type, colors]);

  const opacity = useMemo(() => (disabled ? 0.75 : 1), [disabled]);

  const maskedNumber = useMemo(() => maskCardNumber(number), [number]);

  return {
    colors,
    backgroundColor,
    textColor,
    opacity,
    maskedNumber,
  };
};
