import { Controller } from 'react-hook-form';
import { Input } from '../../../../components/Input/Input';
import { Button } from '../../../../components/Button/Button';
import { Background } from '../../theme/WalletBackground';
import { Header } from '../../../../components/Header';
import { Container } from '../../../../components/Container/Container';
import { Typography } from '../../../../components/Typography/Typography';
import { Grid } from '../../../../components/Grid/Grid';
import { WALLET_SCREENS } from '../../routes/Wallet.routes';
import { useAddCard } from './AddCard.hook';
import CameraCircle from '../../../../assets/icons/camera_circle_blue_icon.svg';
import { Card as WalletCard } from '../../components/Card/Card';
import { InputMaskType } from '../../../../components/Input/Input.hook';
import { GridItem } from '../../../../components/Grid/GridItem/GridItem';
import { AddCardStep } from '../../types/Wallet.types';

const AddCard = () => {
  const { 
    control, 
    handleSubmit, 
    onSubmit, 
    step,
    createdCard, 
    loading, 
    isValid, 
    navigation 
  } = useAddCard();

  switch (step) {
    case AddCardStep.SUCCESS:
      return (
        <Background>
          <Header variant="secondary" title="cadastro" onBack={() => navigation.goBack()} />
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
                  name={createdCard?.name ?? ''}
                  number={createdCard?.number ?? ''}
                  validity={createdCard?.validate ?? ''}
                />
              </GridItem>
              <GridItem>
                <Button title="avançar" variant="default" onPress={() => navigation.navigate(WALLET_SCREENS.CARD_LIST)} />
              </GridItem>
            </Grid>
          </Container>
        </Background>
      );

    case AddCardStep.ERROR:
      return (
        <Background>
          <Header variant="secondary" title="erro" onBack={() => navigation.goBack()} />
          <Container>
            <Grid gap={20}>
              <GridItem>
                <Typography variant="h1">Erro ao cadastrar</Typography>
              </GridItem>
              <GridItem>
                <Typography variant="h4">Tente novamente em instantes.</Typography>
              </GridItem>
              <GridItem>
                <Button
                  title="voltar"
                  variant="default"
                  onPress={() => navigation.goBack()}
                />
              </GridItem>
            </Grid>
          </Container>
        </Background>
      );

    case AddCardStep.FORM:
    default:
      return (
        <Background>
          <Header variant="secondary" title="cadastro" onBack={() => navigation.goBack()} />
          <Container>
            <Grid gap={20}>
              <GridItem>
                <Typography variant="h1">Wallet Test</Typography>
              </GridItem>

              <GridItem>
                <Controller
                  control={control}
                  name="number"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="número do cartão"
                      mask={InputMaskType.CARD_NUMBER}
                      placeholder="0000 0000 0000 0000"
                      value={value}
                      onChangeText={onChange}
                      leftIcon={CameraCircle}
                    />
                  )}
                />
              </GridItem>

              <GridItem>
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="nome do titular"
                      placeholder="Nome impresso no cartão"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
              </GridItem>

              <GridItem col={6}>
                <Controller
                  control={control}
                  name="validate"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="validade"
                      mask={InputMaskType.DATE}
                      placeholder="00/00"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
              </GridItem>

              <GridItem col={6}>
                <Controller
                  control={control}
                  name="cvv"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="código de segurança"
                      mask={InputMaskType.CVV}
                      placeholder="000"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
              </GridItem>

              <GridItem>
                <Button
                  title="avançar"
                  variant={isValid && !loading ? 'default' : 'disabled'}
                  onPress={handleSubmit(onSubmit)}
                />
              </GridItem>
            </Grid>
          </Container>
        </Background>
      );
  }
};

export default AddCard;