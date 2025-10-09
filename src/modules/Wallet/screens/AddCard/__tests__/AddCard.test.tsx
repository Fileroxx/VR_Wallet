import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import AddCard from '../AddCard';
import { useAddCard } from '../AddCard.hook';
import { WALLET_SCREENS } from '../../../routes/Wallet.routes';

jest.mock('../AddCard.hook');
const mockUseAddCard = useAddCard as jest.Mock;

jest.mock('../../../../../core/theme/useThemeColors', () => ({
  useThemeColors: () => ({
    white: '#fff',
    black: '#000',
  }),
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

jest.mock('../../../../../components/Input/Input', () => {
  const React = require('react');
  const { TextInput } = require('react-native');
  return {
    Input: ({ label, value, onChangeText }: any) => (
      <TextInput
        testID={label}
        value={value}
        onChangeText={onChangeText}
      />
    ),
  };
});

jest.mock('../../../../../components/Header', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Header: ({ title }: any) => <Text>{title}</Text>,
  };
});

jest.mock('../../../../../components/Grid/Grid', () => ({
  Grid: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../../../../components/Grid/GridItem/GridItem', () => ({
  GridItem: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../../components/Card/Card', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Card: ({ title }: any) => <Text>{title}</Text>,
  };
});

jest.mock('../../../../assets/icons/camera_circle_blue_icon.svg', () => 'MockedIcon');

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(fn => fn()),
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
}));

describe('AddCard Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve renderizar o formulário corretamente', () => {
    const mockHandleSubmit = jest.fn();
    mockUseAddCard.mockReturnValue({
      step: 'form',
      createdCard: null,
      nameInput: { text: '', handleChange: jest.fn(), isFilled: false },
      numberInput: { text: '', handleChange: jest.fn(), isFilled: false },
      cvvInput: { text: '', handleChange: jest.fn(), isFilled: false },
      dateInput: { text: '', handleChange: jest.fn(), isFilled: false },
      handleSubmit: mockHandleSubmit,
      loading: false,
      isValid: false,
      navigation: { goBack: jest.fn(), navigate: jest.fn() },
    });

    const { getByText } = render(<AddCard />);

    expect(getByText('Wallet Test')).toBeTruthy();
    expect(getByText('avançar')).toBeTruthy();
    expect(getByText('cadastro')).toBeTruthy();
  });

  it('deve chamar handleSubmit ao pressionar o botão "avançar"', () => {
    const mockHandleSubmit = jest.fn();
    mockUseAddCard.mockReturnValue({
      step: 'form',
      createdCard: null,
      nameInput: { text: '', handleChange: jest.fn(), isFilled: true },
      numberInput: { text: '', handleChange: jest.fn(), isFilled: true },
      cvvInput: { text: '', handleChange: jest.fn(), isFilled: true },
      dateInput: { text: '', handleChange: jest.fn(), isFilled: true },
      handleSubmit: mockHandleSubmit,
      loading: false,
      isValid: true,
      navigation: { goBack: jest.fn(), navigate: jest.fn() },
    });

    const { getByText } = render(<AddCard />);
    fireEvent.press(getByText('avançar'));

    expect(mockHandleSubmit).toHaveBeenCalled();
  });

  it('deve renderizar a tela de sucesso quando o cartão for criado', () => {
    const mockNavigate = jest.fn();
    mockUseAddCard.mockReturnValue({
      step: 'success',
      createdCard: {
        id: '1',
        name: 'Igor Cesari',
        number: '1234 5678 9012 3456',
        validate: '12/25',
      },
      nameInput: {},
      numberInput: {},
      cvvInput: {},
      dateInput: {},
      handleSubmit: jest.fn(),
      loading: false,
      isValid: true,
      navigation: { goBack: jest.fn(), navigate: mockNavigate },
    });

    const { getByText } = render(<AddCard />);
    expect(getByText('Cartão cadastrado com sucesso!')).toBeTruthy();

    fireEvent.press(getByText('avançar'));
    expect(mockNavigate).toHaveBeenCalledWith(WALLET_SCREENS.CARD_LIST);
  });
});