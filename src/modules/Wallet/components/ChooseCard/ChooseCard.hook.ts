import { useReducer, useRef, useMemo, useCallback } from 'react';
import { Animated, Platform, UIManager, Dimensions } from 'react-native';

export enum CardState {
  STACKED = 'STACKED',
  FOCUSED = 'FOCUSED',
}

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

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
      return { state: CardState.FOCUSED, selectedId: action.id };
    case 'RESET':
      return { state: CardState.STACKED, selectedId: null };
    default:
      return state;
  }
}

export const useChooseCard = (
  cards: {
    id: string;
    type: 'green' | 'black';
    title: string;
    name: string;
    number: string;
    validity: string;
  }[],
  onSelect?: (id: string) => void
) => {
  const [cardState, dispatch] = useReducer(cardReducer, initialState);

  const transition = useRef(new Animated.Value(0)).current;
  const bounce = useRef(new Animated.Value(0)).current;

  const selectedCard = useMemo(
    () => cards.find(c => c.id === cardState.selectedId),
    [cards, cardState.selectedId]
  );

  const otherCards = useMemo(
    () => cards.filter(c => c.id !== cardState.selectedId),
    [cards, cardState.selectedId]
  );

  const triggerBounce = useCallback(() => {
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
  }, [bounce]);

  const animateTo = useCallback(
    (toValue: number, after?: () => void) => {
      Animated.spring(transition, {
        toValue,
        useNativeDriver: true,
        friction: 7,
        tension: 60,
      }).start(() => {
        if (toValue === 1) triggerBounce();
        after?.();
      });
    },
    [transition, triggerBounce]
  );

  const handleSelect = useCallback(
    (id: string) => {
      dispatch({ type: 'SELECT_CARD', id });
      onSelect?.(id);
      animateTo(1);
    },
    [onSelect, animateTo]
  );

  const handleBackToStack = useCallback(() => {
    animateTo(0, () => {
      dispatch({ type: 'RESET' });
    });
  }, [animateTo]);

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
    outputRange: [50, 0],
  });

  return {
    CardState,
    cardState,
    selectedCard,
    otherCards,
    handleSelect,
    handleBackToStack,
    translateY,
    scale,
    opacityOthers,
    bottomTranslateY,
    bounce,
  };
};
