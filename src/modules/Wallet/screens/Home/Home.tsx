import React from 'react';
import { Container } from '../../../../components/Container/Container';
import { Typography } from '../../../../components/Typography/Typography';
import { Button } from '../../../../components/Button/Button';
import { Grid } from '../../../../components/Grid/Grid';
import { GridItem } from '../../../../components/Grid/GridItem';
import { useWalletHomeHook } from './Home.hook';
import { Background } from '../../theme/WalletBackground';
import { Header } from '../../../../components/Header';
import { WALLET_SCREENS } from '../../routes/Wallet.routes';

const Home = () => {
  const { handleGoToCardList, handleGoToAddCard, navigation } = useWalletHomeHook();

  return (
    <Background variant='default'>
      <Container>
        <Grid gap={20}>
          <GridItem>
            <Typography variant="h1" style={{ marginBottom: 10 }}>
              Wallet Test
            </Typography>
          </GridItem>

          <GridItem>
            <Button title="meus cartões" onPress={handleGoToCardList} />
          </GridItem>

          <GridItem>
            <Button
              variant="secondary"
              title="cadastrar cartão"
              onPress={handleGoToAddCard}
            />
          </GridItem>
        </Grid>
      </Container>
    </Background>

  );
};

export default Home;
