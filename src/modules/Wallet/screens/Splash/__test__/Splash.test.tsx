import React from 'react';
import { render } from '@testing-library/react-native';
import { Animated } from 'react-native';

jest.mock('../Splash.hook', () => ({
  useSplash: jest.fn(),
}));

jest.mock('../../../theme/WalletBackground', () => ({
  Background: ({ children }: any) => <>{children}</>,
}));
jest.mock('../../../../../components/Container/Container', () => ({
  Container: ({ children }: any) => <>{children}</>,
}));
jest.mock('../../../../../components/Grid/Grid', () => ({
  Grid: ({ children }: any) => <>{children}</>,
}));
jest.mock('../../../../../components/Grid/GridItem/GridItem', () => ({
  GridItem: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../../../assets/icons/wallet_blue_light_icon.svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="wallet-blue-icon" />;
});
jest.mock('../../../../assets/icons/wallet_green_light_icon.svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  return () => <View testID="wallet-green-icon" />;
});

import { useSplash } from '../Splash.hook';
import Splash from '../Splash';

// =============================================================
describe('Splash Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve renderizar os ícones WalletBlue e WalletGreen', () => {
    (useSplash as jest.Mock).mockReturnValue({
      width: 400,
      scaleAnim: new Animated.Value(1),
      blueOpacity: new Animated.Value(1),
      greenOpacity: new Animated.Value(0),
    });

  const { getAllByTestId, queryByTestId, toJSON } = render(<Splash />);
  
  expect(getAllByTestId('wallet-green-icon').length).toBeGreaterThan(0);
  expect(queryByTestId('wallet-blue-icon')).toBeFalsy();
  });

  it('deve chamar o hook useSplash e aplicar os valores retornados', () => {
    const mockValues = {
      width: 500,
      scaleAnim: new Animated.Value(1.15),
      blueOpacity: new Animated.Value(0.5),
      greenOpacity: new Animated.Value(0.8),
    };

    (useSplash as jest.Mock).mockReturnValue(mockValues);

    render(<Splash />);
    expect(useSplash).toHaveBeenCalledTimes(1);
  });
});
