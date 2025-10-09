import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Header } from '../Header';

jest.mock('react-native-vector-icons/Feather', () => {
  const { View } = require('react-native');
  return ({ name }: { name: string }) => (
    <View testID={`icon-${name}`} accessibilityLabel={name} />
  );
});

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }: any) => <>{children}</>,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('../../../core/theme/useThemeColors', () => ({
  useThemeColors: () => ({
    white: '#ffffff',
    transparent: 'transparent',
    blueLight: '#00f',
    blueDark: '#0000aa',
  }),
}));

jest.mock('../../Typography/Typography', () => {
  const { Text } = require('react-native');
  return {
    Typography: ({ children }: any) => <Text>{children}</Text>,
  };
});

jest.mock('../../Grid/Grid', () => ({
  Grid: ({ children }: any) => <>{children}</>,
}));

jest.mock('../../Grid/GridItem/GridItem', () => ({
  GridItem: ({ children }: any) => <>{children}</>,
}));

describe('Header Component', () => {
  it('renderiza corretamente com título (variant: primary)', () => {
    const { getByText } = render(<Header title="Dashboard" />);
    expect(getByText('Dashboard')).toBeTruthy();
  });

  it('renderiza subtítulo quando fornecido', () => {
    const { getByText } = render(
      <Header title="Dashboard" subtitle="Resumo financeiro" />
    );

    expect(getByText('Dashboard')).toBeTruthy();
    expect(getByText('Resumo financeiro')).toBeTruthy();
  });

  it('não renderiza subtítulo quando não é passado', () => {
    const { queryByText } = render(<Header title="Sem Subtítulo" />);
    expect(queryByText('Sem Subtítulo')).toBeTruthy();
    expect(queryByText('Resumo financeiro')).toBeNull();
  });

  it('executa onBack quando pressionado (primary)', () => {
    const mockBack = jest.fn();

    const { getByTestId } = render(
      <Header title="Voltar" onBack={mockBack} />
    );

    fireEvent.press(getByTestId('icon-arrow-left'));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it('executa onAction quando pressionado e actionIcon="plus" (primary)', () => {
    const mockAction = jest.fn();

    const { getByTestId } = render(
      <Header title="Adicionar" onAction={mockAction} actionIcon="plus" />
    );

    fireEvent.press(getByTestId('icon-plus'));
    expect(mockAction).toHaveBeenCalledTimes(1);
  });

  it('renderiza corretamente no modo secondary', () => {
    const { getByText } = render(
      <Header variant="secondary" title="Secundário" />
    );

    expect(getByText('Secundário')).toBeTruthy();
  });

  it('executa onBack no modo secondary', () => {
    const mockBack = jest.fn();

    const { getByTestId } = render(
      <Header variant="secondary" title="Voltar" onBack={mockBack} />
    );

    fireEvent.press(getByTestId('icon-arrow-left'));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it('executa onAction no modo secondary quando actionIcon="plus"', () => {
    const mockAction = jest.fn();

    const { getByTestId } = render(
      <Header
        variant="secondary"
        title="Ação"
        onAction={mockAction}
        actionIcon="plus"
      />
    );

    fireEvent.press(getByTestId('icon-plus'));
    expect(mockAction).toHaveBeenCalledTimes(1);
  });
});
