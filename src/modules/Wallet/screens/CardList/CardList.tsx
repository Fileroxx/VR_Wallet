import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Container } from '../../../../components/Container/Container';
import { Background } from '../../theme/WalletBackground';
import { Header } from '../../../../components/Header';
import { Typography } from '../../../../components/Typography/Typography';
import { ChooseCard } from '../../components/ChooseCard/ChooseCard';
import { colors } from '../../../../core/theme/colors';
import { useCardList } from './CardList.hook';
import Splash from '../Splash/Splash';

const CardList = () => {
  const { showSplash, uiCards, loading, onBack, onAddCard } = useCardList();

  if (showSplash) return <Splash />;

  return (
    <Background variant="clean">
      <Header
        title="Wallet Test"
        subtitle="Meus cartões"
        actionIcon="plus"
        onBack={onBack}
        onAction={onAddCard}
      />

      <Container align="center">
        {loading ? (
          <ActivityIndicator size="large" color={colors.blueLight} />
        ) : uiCards.length > 0 ? (
          <ChooseCard cards={uiCards} onSelect={id => console.log('Selecionado:', id)} />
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