import React from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';
import { Card } from '../Card/Card';
import { Typography } from '../../../../components/Typography/Typography';
import { useThemeColors } from '../../../../core/theme/useThemeColors';
import { Grid } from '../../../../components/Grid/Grid';
import { styles } from './ChooseCard.styles';
import { GridItem } from '../../../../components/Grid/GridItem/GridItem';
import { Button } from '../../../../components/Button/Button';
import { useChooseCard } from './ChooseCard.hook';

export interface ChooseCardProps {
  cards: {
    id: string;
    type: 'green' | 'black';
    title: string;
    name: string;
    number: string;
    validity: string;
  }[];
  onSelect?: (id: string) => void;
}

export const ChooseCard = React.memo(({ cards, onSelect }: ChooseCardProps) => {
  const colors = useThemeColors();
  const {
    CardState,
    cardState,
    selectedCard,
    otherCards,
    handleSelect,
    handleBackToStack,
    bounce,
    scale,
    opacityOthers,
    bottomTranslateY,
  } = useChooseCard(cards, onSelect);

  const renderStacked = () => (
    <View style={styles.stackArea}>
      {cards.map((card, index) => (
        <Animated.View
          key={card.id}
          style={[
            styles.cardWrapper,
            {
              transform: [{ translateY: index * -15 }],
              zIndex: cards.length - index,
              marginTop: index === 0 ? 0 : -80,
            },
          ]}
        >
          <TouchableOpacity activeOpacity={0.9} onPress={() => handleSelect(card.id)}>
            <Card {...card} />
          </TouchableOpacity>
        </Animated.View>
      ))}
      <Typography variant="p" color={colors.white}>
        usar esse cartão
      </Typography>
    </View>
  );

  const renderFocused = () => (
    <>
      <Animated.View
        style={[
          styles.focusCard,
          { transform: [{ translateY: bounce }, { scale }] },
        ]}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
          <Grid align="center" justify="center">
            <GridItem col={12}>
              {selectedCard && <Card {...selectedCard} />}
            </GridItem>

            <GridItem style={{ marginTop: 200 }}>
              <Button
                onPress={() => console.log('Pagar com:', selectedCard?.id)}
                title="pagar com este cartão"
              />
            </GridItem>

            {cards.length > 2 && (
              <GridItem style={{ marginTop: 20 }}>
                <Button
                  onPress={handleBackToStack}
                  variant="link"
                  title="voltar para lista"
                />
              </GridItem>
            )}
          </Grid>
        </View>
      </Animated.View>

      {cards.length <= 2 && (
        <Animated.View
          style={[
            styles.bottomList,
            { opacity: opacityOthers, transform: [{ translateY: bottomTranslateY }] },
          ]}
        >
          {otherCards.map((card, index) => (
            <Animated.View
              key={card.id}
              style={{
                transform: [{ translateY: index * -15 }],
                zIndex: otherCards.length - index,
                marginTop: index === 0 ? 0 : -80,
              }}
            >
              <TouchableOpacity onPress={handleBackToStack}>
                <Card {...card} disabled />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </Animated.View>
      )}
    </>
  );

  return (
    <View style={styles.container}>
      {cardState.state === CardState.STACKED ? renderStacked() : renderFocused()}
    </View>
  );
});
