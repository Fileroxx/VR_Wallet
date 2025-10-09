import React from 'react';
import { Container } from '../../../../components/Container/Container';
import { Typography } from '../../../../components/Typography/Typography';
import { Button } from '../../../../components/Button/Button';
import { Grid } from '../../../../components/Grid/Grid';
import { GridItem } from '../../../../components/Grid/GridItem/GridItem';
import { Input } from '../../../../components/Input/Input';
import { Background } from '../../theme/WalletBackground';
import { useAddCard } from './AddCard.hook';
import { InputMaskType } from '../../../../components/Input/Input.hook';
import { Card as WalletCard } from '../../components/Card/Card';
import { Header } from '../../../../components/Header';
import { WALLET_SCREENS } from '../../routes/Wallet.routes';
import CameraCircle from '../../../../assets/icons/camera_circle_blue_icon.svg';


const AddCard = () => {
  const {
    step,
    createdCard,
    nameInput,
    numberInput,
    cvvInput,
    dateInput,
    handleSubmit,
    loading,
    isValid,
    navigation
  } = useAddCard();
  if (step === 'success' && createdCard) {
    return (
      <Background>
        <Header
          variant="secondary"
          title="cadastro"
          onBack={() => navigation.goBack()}
        />

        <Container>
          <Grid gap={20}>
            <GridItem>
              <Typography variant="h1">Wallet Test</Typography>
            </GridItem>

            <GridItem>
              <Typography variant="h4">Cartão cadastrado com sucesso!</Typography>
            </GridItem>

            <GridItem>
              <WalletCard
                type="black"
                title="Black Card"
                name={createdCard.name}
                number={createdCard.number}
                validity={createdCard.validate}
              />
            </GridItem>

            <GridItem>
              <Button
                title="avançar"
                variant="default"
                onPress={() => navigation.navigate(WALLET_SCREENS.CARD_LIST)}
              />
            </GridItem>
          </Grid>
        </Container>
      </Background>
    );
  }

  return (
    <Background>

      <Header
        variant="secondary"
        title="cadastro"
        onBack={() => navigation.goBack()}
      />

      <Container>
        <Grid gap={20}>
          <GridItem>
            <Typography variant="h1">Wallet Test</Typography>
          </GridItem>

          <GridItem>
            <Input
              label="número do cartão"
              mask={InputMaskType.CARD_NUMBER}
              placeholder="0000 0000 0000 0000"
              value={numberInput.text}
              onChangeText={numberInput.handleChange}
              leftIcon={CameraCircle}
            />
          </GridItem>

          <GridItem>
            <Input
              label="nome do titular"
              mask={InputMaskType.NONE}
              placeholder="Nome impresso no cartão"
              value={nameInput.text}
              onChangeText={nameInput.handleChange}
            />
          </GridItem>

          <GridItem col={6}>
            <Input
              label="validade"
              mask={InputMaskType.DATE}
              placeholder="00/00"
              value={dateInput.text}
              onChangeText={dateInput.handleChange}
            />
          </GridItem>

          <GridItem col={6}>
            <Input
              label="código de segurança"
              mask={InputMaskType.CVV}
              placeholder="000"
              value={cvvInput.text}
              onChangeText={cvvInput.handleChange}
            />
          </GridItem>

          <GridItem>
            <Button
              title="avançar"
              variant={isValid && !loading ? 'default' : 'disabled'}
              onPress={handleSubmit}
            />
          </GridItem>
        </Grid>
      </Container>
    </Background>
  );
};

export default AddCard;
