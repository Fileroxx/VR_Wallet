import React from 'react';
import { View } from 'react-native';
import { useThemeColors } from '../../../../core/theme/useThemeColors';
import { Typography } from '../../../../components/Typography/Typography';
import { styles } from './Card.styles';
import { maskCardNumber } from '../../../../utils/maskCardNumber';

type CardType = 'green' | 'black';
interface CardProps {
  type: CardType;
  title: string;
  name: string;
  number: string;
  validity: string;
  disabled?: boolean;
}

export const Card = ({
  type,
  title,
  name,
  number,
  validity,
  disabled = false,
}: CardProps) => {
  const colors = useThemeColors();

  const isGreen = type === 'green';
  const backgroundColor = isGreen ? colors.greenLight : colors.black;
  const textColor = isGreen ? colors.greyDark : colors.white;
  const opacity = disabled ? 0.75 : 1;

  return (
    <View style={[styles.container, { backgroundColor, opacity }]}>
      <Typography variant="h5" color={textColor} align="left">
        {title}
      </Typography>

      <View style={styles.infoArea}>
        <Typography variant="p" color={textColor} align="left">
          {name}
        </Typography>
        
       <Typography variant="p-small" color={textColor} align="left">
          {maskCardNumber(number)}
        </Typography>

        <Typography variant="p-small" color={textColor} align="left">
          Validade {validity}
        </Typography>
      </View>
    </View>
  );
};