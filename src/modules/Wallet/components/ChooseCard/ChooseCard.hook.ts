import { useReducer, useMemo, useCallback, useState, useEffect } from 'react';
import { Platform, UIManager, Dimensions, LayoutAnimation } from 'react-native';
import {
  Easing,
  useSharedValue,
  withSpring,
  withTiming,
  withSequence,
  interpolate,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';

export interface CardModel {
  id: string;
  type: 'green' | 'black';
  title: string;
  name: string;
  number: string;
  validity: string;
}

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
  cards: CardModel[],
  onSelect?: (id: string) => void
) => {
  const [orderedCards, setOrderedCards] = useState<CardModel[]>(cards);
  const [cardState, dispatch] = useReducer(cardReducer, initialState);

  const transition = useSharedValue(0);
  const bounce = useSharedValue(0);

  useEffect(() => setOrderedCards(cards), [cards]);

  const selectedCard = useMemo<CardModel | undefined>(
    () => cards.find((c: CardModel) => c.id === cardState.selectedId),
    [cards, cardState.selectedId]
  );

  const otherCards = useMemo<CardModel[]>(
    () => cards.filter((c: CardModel) => c.id !== cardState.selectedId),
    [cards, cardState.selectedId]
  );

  const handleSelect = useCallback(
    (id: string) => {
      const isFromBottomList = cardState.state === CardState.STACKED;

      const selectCard = () => {
        dispatch({ type: 'SELECT_CARD', id });
        onSelect?.(id);
      };

      if (isFromBottomList) {
        transition.value = withTiming(
          1,
          { duration: 550, easing: Easing.bezier(0.22, 1, 0.36, 1) },
          () => {
            runOnJS(selectCard)();
            bounce.value = withSequence(
              withTiming(-12, { duration: 180, easing: Easing.out(Easing.quad) }),
              withSpring(3, { damping: 9, stiffness: 120, mass: 0.25 }),
              withSpring(0, { damping: 10, stiffness: 140, mass: 0.3 })
            );
          }
        );
      } else {
        runOnJS(selectCard)();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cardState.state]
  );

  const handleBackToStack = useCallback(() => {
    const resetLayout = () => {
      if (cardState.selectedId) {
        const id = cardState.selectedId;
        LayoutAnimation.configureNext(
          LayoutAnimation.create(
            250,
            LayoutAnimation.Types.easeInEaseOut,
            LayoutAnimation.Properties.opacity
          )
        );
        setOrderedCards((prev: CardModel[]) => {
          const cardToMove = prev.find((c: CardModel) => c.id === id);
          if (!cardToMove) return prev;
          const remaining = prev.filter((c: CardModel) => c.id !== id);
          return [cardToMove, ...remaining];
        });
        dispatch({ type: 'RESET' });
      }
    };

    transition.value = withTiming(
      0,
      { duration: 500, easing: Easing.bezier(0.65, 0, 0.35, 1) },
      (finished?: boolean) => {
        if (finished) {
          bounce.value = withSequence(
            withTiming(8, { duration: 150, easing: Easing.out(Easing.quad) }),
            withSpring(0, { damping: 10, stiffness: 160 })
          );
          runOnJS(resetLayout)();
        }
      }
    );

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardState.selectedId]);

  const animatedTranslateY = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          transition.value,
          [0, 1],
          [0, -(SCREEN_HEIGHT / 4)]
        ),
      },
    ],
  }));

  const animatedScale = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(transition.value, [0, 1], [1, 1.05]) }],
  }));

  const animatedBounce = useAnimatedStyle(() => ({
    transform: [{ translateY: bounce.value }],
  }));

  const animatedOpacityOthers = useAnimatedStyle(() => ({
    opacity: interpolate(transition.value, [0, 1], [1, 0.75]),
  }));

  const animatedBottomTranslate = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(transition.value, [0, 1], [50, 0]) },
    ],
  }));

  return {
    CardState,
    cardState,
    selectedCard,
    otherCards,
    orderedCards,
    handleSelect,
    handleBackToStack,
    animatedTranslateY,
    animatedScale,
    animatedBounce,
    animatedOpacityOthers,
    animatedBottomTranslate,
  };
};