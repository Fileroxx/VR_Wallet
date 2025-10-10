import { useEffect, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { WalletStackParamsList, WALLET_SCREENS } from '../../routes/Wallet.routes';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { getAllCards } from '../../store/wallet.thunks';

export const useCardList = () => {
  const navigation = useNavigation<StackNavigationProp<WalletStackParamsList>>();
  const dispatch = useAppDispatch();
  const { cards, loading } = useAppSelector(state => state.wallet);

  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    dispatch(getAllCards());
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const TYPES = ['green', 'black'] as const;

  const uiCards = useMemo(
    () =>
      cards.map((c, i) => ({
        id: c.id,
        type: TYPES[i % 2],
        title: `${TYPES[i % 2][0].toUpperCase()}${TYPES[i % 2].slice(1)} Card`,
        name: c.name,
        number: c.number,
        validity: c.validate,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cards]
  );

  return {
    navigation,
    showSplash,
    uiCards,
    loading,
    onBack: () => navigation.navigate(WALLET_SCREENS.HOME),
    onAddCard: () => navigation.navigate(WALLET_SCREENS.ADD_CARD),
    setShowSplash,
  };
};