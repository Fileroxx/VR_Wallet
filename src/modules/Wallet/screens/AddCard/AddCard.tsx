import React from 'react';
import { Container } from '../../../../components/Container/Container';
import { Typography } from '../../../../components/Typography/Typography';
import { Button } from '../../../../components/Button/Button';
import { Grid } from '../../../../components/Grid/Grid';
import { GridItem } from '../../../../components/Grid/GridItem';
import { Input } from '../../../../components/Input/Input';
import { InputMaskType } from '../../../../components/Input/Input.hook';
import { Background } from '../../theme/WalletBackground';

const AddCard = () => {
  return (
    <Background>
      <Container>
        <Grid gap={20}>
            <GridItem>
                <Typography variant='h1'>Wallet Test</Typography>
            </GridItem>

            <GridItem>
              <Input
                label='número do cartão'
                mask={InputMaskType.CARD_NUMBER}
                placeholder=''
              />
            </GridItem>

            <GridItem>
              <Input
                label='nome do titular do cartão'
                mask={InputMaskType.NONE}
                placeholder=''
              />
            </GridItem>

            <GridItem col={6}>
              <Input
                label="Validade"
                mask={InputMaskType.DATE}
                placeholder="00/00"
              />
            </GridItem>

            <GridItem col={6}>
              <Input
                label="código de segurança"
                mask={InputMaskType.CVV}
                placeholder="000"
              />
            </GridItem>

            <GridItem>
                <Button variant='disabled' title='avançar' />
            </GridItem>
        </Grid>
      </Container>
    </Background>

  )
}

export default AddCard;