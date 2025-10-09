import React from 'react';
import { Animated, View } from 'react-native';
import { Background } from '../../theme/WalletBackground';
import { Container } from '../../../../components/Container/Container';
import { Grid } from '../../../../components/Grid/Grid';
import { GridItem } from '../../../../components/Grid/GridItem/GridItem';

import WalletBlue from '../../../../assets/icons/wallet_blue_light_icon.svg';
import WalletGreen from '../../../../assets/icons/wallet_green_light_icon.svg';
import { useSplash } from './Splash.hook';

const Splash = () => {
  const { width, scaleAnim, blueOpacity, greenOpacity } = useSplash();

  return (
    <Background variant="default" animated>
      <Container>
        <Grid align="center" justify="center">
          <GridItem col={12}>
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Animated.View
                style={{
                  position: 'absolute',
                  opacity: blueOpacity,
                  transform: [{ scale: scaleAnim }],
                }}
              >
                <WalletBlue width={width * 0.2} height={width * 0.4} />
              </Animated.View>

              <Animated.View
                style={{
                  opacity: greenOpacity,
                  transform: [{ scale: scaleAnim }],
                }}
              >
                <WalletGreen width={width * 0.2} height={width * 0.4} />
              </Animated.View>
            </View>
          </GridItem>
        </Grid>
      </Container>
    </Background>
  );
};

export default Splash;
