import React from 'react';
import { View } from 'react-native';
import { Typography } from '../../../../components/Typography/Typography';
import { styles } from './Card.styles';
import { useCard } from './Card.hook';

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
  const { backgroundColor, textColor, opacity, maskedNumber } = useCard(
    type,
    number,
    disabled
  );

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
          {maskedNumber}
        </Typography>

        <Typography variant="p-small" color={textColor} align="left">
          Validade {validity}
        </Typography>
      </View>
    </View>
  );
};
