import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Container } from '../../../../components/Container/Container';
import { Background } from '../../theme/WalletBackground';
import { Header } from '../../../../components/Header';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { getAllCards } from '../../store/wallet.thunks';
import { WALLET_SCREENS } from '../../routes/Wallet.routes';

import { Typography } from '../../../../components/Typography/Typography';
import { ChooseCard } from '../../components/ChooseCard/ChooseCard';
import { useCardList } from './CardList.hook';
import { colors } from '../../../../core/theme/colors';

const CardList = () => {
  const dispatch = useAppDispatch();
  const { cards, loading } = useAppSelector(state => state.wallet);
  const { navigation } = useCardList();

  useEffect(() => {
    dispatch(getAllCards());
  }, [dispatch]);

const TYPES = ['green', 'black'] as const;

const uiCards = cards.map((c, i) => ({
  id: c.id,
  type: TYPES[i % 2],
  title: `${TYPES[i % 2][0].toUpperCase()}${TYPES[i % 2].slice(1)} Card`,
  name: c.name,
  number: c.number,
  validity: c.validate,
}));

  return (
    <Background variant="clean">
      <Header
        title="Wallet Test"
        subtitle="Meus cartões"
        actionIcon="plus"
        onBack={() => navigation.goBack()}
        onAction={() => navigation.navigate(WALLET_SCREENS.ADD_CARD)}
      />

      <Container align='center'>
        {loading ? (
          <ActivityIndicator size="large" color={colors.blueLight} />
        ) : uiCards.length > 0 ? (
          <ChooseCard
            cards={uiCards}
            onSelect={id => console.log('Selecionado:', id)}
          />
        ) : (
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Typography variant="p" color={colors.white}>
              Nenhum cartão cadastrado
            </Typography>
          </View>
        )}
      </Container>
    </Background>
  );
};

export default CardList;
