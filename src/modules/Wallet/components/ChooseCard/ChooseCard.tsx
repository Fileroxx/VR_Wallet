import React, { useReducer, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Animated,
  Platform,
  UIManager,
  Dimensions,
} from 'react-native';
import { Card } from '../Card/Card';
import { Typography } from '../../../../components/Typography/Typography';
import { useThemeColors } from '../../../../core/theme/useThemeColors';
import { Grid } from '../../../../components/Grid/Grid';
import { styles } from './ChooseCard.styles';
import { GridItem } from '../../../../components/Grid/GridItem';
import { Button } from '../../../../components/Button/Button';

/* ========================================================
 *  🔹 CONFIGURAÇÃO BASE
 * ======================================================== */
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

/* ========================================================
 *  🔹 ENUM DE ESTADOS
 * ======================================================== */
export enum CardState {
  STACKED = 'STACKED',
  FOCUSED = 'FOCUSED',
}

/* ========================================================
 *  🔹 ACTIONS E REDUCER
 * ======================================================== */
type CardAction =
  | { type: 'SELECT_CARD'; id: string }
  | { type: 'RESET' };

interface CardStateModel {
  state: CardState;
  selectedId: string | null;
}

const initialState: CardStateModel = {
  state: CardState.STACKED,
  selectedId: null,
};

function cardReducer(state: CardStateModel, action: CardAction): CardStateModel {
  switch (action.type) {
    case 'SELECT_CARD':
      return { ...state, state: CardState.FOCUSED, selectedId: action.id };
    case 'RESET':
      return { ...state, state: CardState.STACKED, selectedId: null };
    default:
      return state;
  }
}

/* ========================================================
 *  🔹 COMPONENTE PRINCIPAL
 * ======================================================== */
interface ChooseCardProps {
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

export const ChooseCard = ({ cards, onSelect }: ChooseCardProps) => {
  const colors = useThemeColors();
  const [cardState, dispatch] = useReducer(cardReducer, initialState);

  const transition = useRef(new Animated.Value(0)).current;
  const bounce = useRef(new Animated.Value(0)).current;

  const selectedCard = cards.find(c => c.id === cardState.selectedId);
  const otherCards = cards.filter(c => c.id !== cardState.selectedId);

  /* ========================================================
   *  🔹 ANIMAÇÕES CENTRALIZADAS
   * ======================================================== */
  const triggerBounce = () => {
    bounce.setValue(0);
    Animated.sequence([
      Animated.timing(bounce, {
        toValue: -18,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.spring(bounce, {
        toValue: 0,
        friction: 3,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateTo = (toValue: number, after?: () => void) => {
    Animated.spring(transition, {
      toValue,
      useNativeDriver: true,
      friction: 7,
      tension: 60,
    }).start(() => {
      if (toValue === 1) triggerBounce();
      after?.();
    });
  };

  /* ========================================================
   *  🔹 HANDLERS DE FLUXO
   * ======================================================== */
  const handleSelect = (id: string) => {
    dispatch({ type: 'SELECT_CARD', id });
    onSelect?.(id);
    animateTo(1);
  };

  const handleBackToStack = () => {
    animateTo(0, () => dispatch({ type: 'RESET' }));
  };

  /* ========================================================
   *  🔹 INTERPOLADORES
   * ======================================================== */
  const translateY = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -(SCREEN_HEIGHT / 4)],
  });

  const scale = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05],
  });

  const opacityOthers = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.75],
  });

  const bottomTranslateY = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 0],
  });

  /* ========================================================
   *  🔹 VIEWS POR ESTADO
   * ======================================================== */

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
            <Card
              type={card.type}
              title={card.title}
              name={card.name}
              number={card.number}
              validity={card.validity}
            />
          </TouchableOpacity>
        </Animated.View>
      ))}
    </View>
  );

  const renderFocused = () => (
    <>
      <Animated.View
        style={[
          styles.focusCard,
          { transform: [{ translateY: Animated.add(translateY, bounce) }, { scale }] },
        ]}
      >
        <Grid align="center" justify="center">
          <GridItem col={12}>
            <Card
              type={selectedCard!.type}
              title={selectedCard!.title}
              name={selectedCard!.name}
              number={selectedCard!.number}
              validity={selectedCard!.validity}
            />
          </GridItem>

          <GridItem style={{marginTop: 24}}>
            <Button onPress={() => console.log('Pagar com:', selectedCard!.id)} title='pagar com este cartão' />
          </GridItem>

        </Grid>
      </Animated.View>

      <Animated.View
        style={[
          styles.bottomList,
          { opacity: opacityOthers, transform: [{ translateY: bottomTranslateY }] },
        ]}
      >
        {otherCards.map(card => (
          <TouchableOpacity
            key={card.id}
            onPress={handleBackToStack}
          >
            <Card
              type={card.type}
              title={card.title}
              name={card.name}
              number={card.number}
              validity={card.validity}
              disabled
            />
          </TouchableOpacity>
        ))}
      </Animated.View>
    </>
  );

  /* ========================================================
   *  🔹 RENDER ROOT
   * ======================================================== */
  return (
    <View style={styles.container}>
      {cardState.state === CardState.STACKED && renderStacked()}
      {cardState.state === CardState.FOCUSED && renderFocused()}
    </View>
  );
};
