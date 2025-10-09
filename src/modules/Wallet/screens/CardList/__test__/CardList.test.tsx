import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import CardList from '../CardList';
import { useCardList } from '../CardList.hook';
import Splash from '../../../screens/Splash/Splash';
import { Header } from '../../../../../components/Header';
import { ChooseCard } from '../../../components/ChooseCard/ChooseCard';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useTheme: () => ({
    colors: {
      background: '#000000',
      primary: '#1FF240',
      text: '#FFFFFF',
      card: '#121212',
      border: '#222222',
      notification: '#FF0000',
    },
  }),
}));

jest.mock('../CardList.hook');
jest.mock('../../../screens/Splash/Splash', () => jest.fn(() => <></>));
jest.mock('../../../components/ChooseCard/ChooseCard', () => ({
  ChooseCard: jest.fn(() => <></>),
}));
jest.mock('../../../../../components/Header', () => ({
  Header: jest.fn(() => <></>),
}));
jest.mock('../../../../../components/Typography/Typography', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Typography: jest.fn(({ children }) => <Text>{children}</Text>),
  };
});

describe('CardList Component', () => {
  const mockUseCardList = useCardList as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve renderizar o Splash quando showSplash for true', () => {
    mockUseCardList.mockReturnValue({
      showSplash: true,
      uiCards: [],
      loading: false,
      onBack: jest.fn(),
      onAddCard: jest.fn(),
    });

    render(<CardList />);
    expect(Splash).toHaveBeenCalled();
  });

  it('deve renderizar o loader quando loading for true', () => {
    mockUseCardList.mockReturnValue({
      showSplash: false,
      uiCards: [],
      loading: true,
      onBack: jest.fn(),
      onAddCard: jest.fn(),
    });

    render(<CardList />);
    expect(screen.UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
  });

it('deve renderizar ChooseCard quando houver cartões', () => {
  const mockCards = [
    { id: '1', name: 'Igor', number: '****1234', validity: '12/25', type: 'green', title: 'Green Card' },
  ];

  mockUseCardList.mockReturnValue({
    showSplash: false,
    uiCards: mockCards,
    loading: false,
    onBack: jest.fn(),
    onAddCard: jest.fn(),
  });

  render(<CardList />);

  expect(ChooseCard).toHaveBeenCalledTimes(1);

  const firstCallArgs = ((ChooseCard as unknown) as jest.Mock).mock.calls[0][0];

  expect(firstCallArgs).toEqual(
    expect.objectContaining({
      cards: mockCards,
      onSelect: expect.any(Function),
    })
  );
});

  it('deve renderizar a mensagem "Nenhum cartão cadastrado" quando não houver cartões', () => {
    mockUseCardList.mockReturnValue({
      showSplash: false,
      uiCards: [],
      loading: false,
      onBack: jest.fn(),
      onAddCard: jest.fn(),
    });

    render(<CardList />);
    expect(screen.queryByText('Nenhum cartão cadastrado')).not.toBeNull();
  });

  it('deve chamar as funções onBack e onAddCard do Header', () => {
    const mockOnBack = jest.fn();
    const mockOnAddCard = jest.fn();

    mockUseCardList.mockReturnValue({
      showSplash: false,
      uiCards: [],
      loading: false,
      onBack: mockOnBack,
      onAddCard: mockOnAddCard,
    });

    (Header as jest.Mock).mockImplementation(({ onBack, onAction }) => (
      <>
        <TouchableOpacity testID="back-btn" onPress={onBack}>
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity testID="add-btn" onPress={onAction}>
          <Text>Add</Text>
        </TouchableOpacity>
      </>
    ));

    render(<CardList />);

    fireEvent.press(screen.getByTestId('back-btn'));
    fireEvent.press(screen.getByTestId('add-btn'));

    expect(mockOnBack).toHaveBeenCalled();
    expect(mockOnAddCard).toHaveBeenCalled();
  });
});
