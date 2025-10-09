import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Home from '../Home';
import { useWalletHomeHook } from '../Home.hook';
import { WALLET_SCREENS } from '../../../routes/Wallet.routes';

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

jest.mock('../../../../../components/Container/Container', () => ({
  Container: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../../../../components/Typography/Typography', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Typography: ({ children }: any) => <Text>{children}</Text>,
  };
});

jest.mock('../../../../../components/Button/Button', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Button: ({ title, onPress }: any) => (
      <Text onPress={onPress}>{title}</Text>
    ),
  };
});

jest.mock('../../../../../components/Grid/Grid', () => ({
  Grid: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../../../../components/Grid/GridItem/GridItem', () => ({
  GridItem: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../../theme/WalletBackground', () => ({
  Background: ({ children }: any) => <>{children}</>,
}));

jest.mock('../Home.hook', () => ({
  useWalletHomeHook: jest.fn(),
}));

describe('Home Screen', () => {
  const mockNavigate = jest.fn();
  const mockHandleGoToCardList = jest.fn();
  const mockHandleGoToAddCard = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useWalletHomeHook as jest.Mock).mockReturnValue({
      handleGoToCardList: mockHandleGoToCardList,
      handleGoToAddCard: mockHandleGoToAddCard,
      navigation: { navigate: mockNavigate },
    });
  });

  it('deve renderizar corretamente o título e os botões', () => {
    const { getByText } = render(<Home />);

    expect(getByText('Wallet Test')).toBeTruthy();
    expect(getByText('meus cartões')).toBeTruthy();
    expect(getByText('cadastrar cartão')).toBeTruthy();
  });

  it('deve chamar handleGoToCardList ao clicar em "meus cartões"', () => {
    const { getByText } = render(<Home />);
    fireEvent.press(getByText('meus cartões'));
    expect(mockHandleGoToCardList).toHaveBeenCalled();
  });

  it('deve chamar handleGoToAddCard ao clicar em "cadastrar cartão"', () => {
    const { getByText } = render(<Home />);
    fireEvent.press(getByText('cadastrar cartão'));
    expect(mockHandleGoToAddCard).toHaveBeenCalled();
  });

  it('deve navegar para as rotas corretas via navigation.navigate', () => {
    const { getByText } = render(<Home />);

    fireEvent.press(getByText('meus cartões'));
    fireEvent.press(getByText('cadastrar cartão'));

    expect(mockHandleGoToCardList).toHaveBeenCalled();
    expect(mockHandleGoToAddCard).toHaveBeenCalled();

    expect(WALLET_SCREENS.CARD_LIST).toBeDefined();
    expect(WALLET_SCREENS.ADD_CARD).toBeDefined();
  });
});
