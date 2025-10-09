import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { Text } from 'react-native';
import { ChooseCard, type ChooseCardProps } from '../ChooseCard';
import { CardState, useChooseCard } from '../ChooseCard.hook';

jest.mock('../ChooseCard.hook');
const mockUseChooseCard = useChooseCard as jest.Mock;

jest.mock('../../../../../core/theme/useThemeColors', () => ({
  useThemeColors: () => ({
    white: '#fff',
    black: '#000',
  }),
}));


jest.mock('../../Card/Card', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Card: ({ title }: any) => <Text>{title}</Text>,
  };
});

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

describe('ChooseCard Component', () => {
  const mockCards: ChooseCardProps['cards'] = [
    {
      id: '1',
      type: 'green',
      title: 'Cartão Verde',
      name: 'Igor Cesari',
      number: '1234 5678 9012 3456',
      validity: '12/25',
    },
    {
      id: '2',
      type: 'black',
      title: 'Cartão Preto',
      name: 'Igor Cesari',
      number: '9876 5432 1098 7654',
      validity: '11/28',
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve renderizar a pilha de cartões inicialmente (STACKED)', () => {
    mockUseChooseCard.mockReturnValue({
      CardState,
      cardState: { state: CardState.STACKED, selectedId: null },
      selectedCard: null,
      otherCards: [],
      handleSelect: jest.fn(),
      handleBackToStack: jest.fn(),
      translateY: 0,
      scale: 1,
      opacityOthers: 1,
      bottomTranslateY: 0,
      bounce: 0,
    });

    const { getByText } = render(<ChooseCard cards={mockCards} />);
    expect(getByText('Cartão Verde')).toBeTruthy();
    expect(getByText('Cartão Preto')).toBeTruthy();
    expect(getByText('usar esse cartão')).toBeTruthy();
  });

  it('deve chamar handleSelect ao clicar em um cartão', () => {
    const handleSelect = jest.fn();
    mockUseChooseCard.mockReturnValue({
      CardState,
      cardState: { state: CardState.STACKED, selectedId: null },
      selectedCard: null,
      otherCards: [],
      handleSelect,
      handleBackToStack: jest.fn(),
      translateY: 0,
      scale: 1,
      opacityOthers: 1,
      bottomTranslateY: 0,
      bounce: 0,
    });

    const { getByText } = render(<ChooseCard cards={mockCards} />);
    fireEvent.press(getByText('Cartão Verde'));
    expect(handleSelect).toHaveBeenCalledWith('1');
  });

  it('deve renderizar o cartão selecionado quando estado for FOCUSED', () => {
    mockUseChooseCard.mockReturnValue({
      CardState,
      cardState: { state: CardState.FOCUSED, selectedId: '1' },
      selectedCard: mockCards[0],
      otherCards: [mockCards[1]],
      handleSelect: jest.fn(),
      handleBackToStack: jest.fn(),
      translateY: 0,
      scale: 1.05,
      opacityOthers: 0.8,
      bottomTranslateY: 0,
      bounce: 0,
    });

    const { getByText } = render(<ChooseCard cards={mockCards} />);
    expect(getByText('Cartão Verde')).toBeTruthy();
    expect(getByText('pagar com este cartão')).toBeTruthy();
  });

  it('deve chamar handleBackToStack ao clicar em "voltar para lista"', async () => {
    const handleBackToStack = jest.fn();

    const cardsWith3: ChooseCardProps['cards'] = [
      {
        id: '1',
        type: 'green',
        title: 'Cartão Verde',
        name: 'Igor Cesari',
        number: '1234 5678 9012 3456',
        validity: '12/25',
      },
      {
        id: '2',
        type: 'black',
        title: 'Cartão Preto',
        name: 'Igor Cesari',
        number: '9876 5432 1098 7654',
        validity: '11/28',
      },
      {
        id: '3',
        type: 'green',
        title: 'Cartão Extra',
        name: 'Teste',
        number: '1111 2222 3333 4444',
        validity: '10/30',
      },
    ];

    mockUseChooseCard.mockReturnValue({
      CardState,
      cardState: { state: CardState.FOCUSED, selectedId: '1' },
      selectedCard: cardsWith3[0],
      otherCards: [cardsWith3[1], cardsWith3[2]],
      handleSelect: jest.fn(),
      handleBackToStack,
      translateY: 0,
      scale: 1.05,
      opacityOthers: 0.8,
      bottomTranslateY: 0,
      bounce: 0,
    });

    const { getByText } = render(<ChooseCard cards={cardsWith3} />);
    await act(async () => {
      fireEvent.press(getByText('voltar para lista'));
    });

    expect(handleBackToStack).toHaveBeenCalled();
  });
});
