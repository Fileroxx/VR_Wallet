import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { View } from 'react-native';
import { Input } from '../Input';
import { InputMaskType } from '../Input.hook';

jest.mock('react-native-svg', () => ({
  __esModule: true,
  default: 'SvgMock',
  SvgProps: {},
}));

jest.mock('../../../core/theme/useThemeColors', () => ({
  useThemeColors: () => ({
    white: '#ffffff',
    grey: '#999999',
    greyLight: '#cccccc',
    greyDark: '#666666',
    black: '#000000',
  }),
}));

jest.mock('../../Typography/Typography', () => {
  const { Text } = require('react-native');
  return {
    Typography: ({ children }: any) => <Text>{children}</Text>,
  };
});

jest.mock('../Input.hook', () => {
  const original = jest.requireActual('../Input.hook');
  return {
    ...original,
  };
});

const MockLeftIcon = () => <View testID="left-icon" />;
const MockRightIcon = () => <View testID="right-icon" />;

describe('Input Component', () => {
  it('renderiza com label e sem ícones', () => {
    const { getByText, queryByTestId } = render(
      <Input label="Nome completo" />
    );

    expect(getByText('Nome completo')).toBeTruthy();
    expect(queryByTestId('left-icon')).toBeNull();
    expect(queryByTestId('right-icon')).toBeNull();
  });

  it('renderiza ícones esquerdo e direito', () => {
    const { getByTestId } = render(
      <Input leftIcon={MockLeftIcon} rightIcon={MockRightIcon} />
    );

    expect(getByTestId('left-icon')).toBeTruthy();
    expect(getByTestId('right-icon')).toBeTruthy();
  });

  it('chama onChangeText corretamente com máscara NONE', () => {
    const mockChange = jest.fn();

    const { getByPlaceholderText, rerender } = render(
      <Input
        placeholder="Digite algo"
        value=""
        onChangeText={mockChange}
        mask={InputMaskType.NONE}
      />
    );

    const input = getByPlaceholderText('Digite algo');
    fireEvent.changeText(input, 'abc123');
    expect(mockChange).toHaveBeenCalledWith('abc123');

    rerender(<Input value="abc123" mask={InputMaskType.NONE} />);
    expect(input.props.value).toBe('abc123');
  });

  it('aplica máscara de data (DATE)', () => {
    const mockChange = jest.fn();

    const { getByPlaceholderText } = render(
      <Input
        placeholder="Data"
        mask={InputMaskType.DATE}
        onChangeText={mockChange}
      />
    );

    const input = getByPlaceholderText('Data');
    fireEvent.changeText(input, '2310');
    expect(mockChange).toHaveBeenCalledWith('23/10');
  });

  it('aplica máscara de CVV (somente números, 3 dígitos)', () => {
    const mockChange = jest.fn();

    const { getByPlaceholderText } = render(
      <Input
        placeholder="CVV"
        mask={InputMaskType.CVV}
        onChangeText={mockChange}
      />
    );

    const input = getByPlaceholderText('CVV');
    fireEvent.changeText(input, '12a45');
    expect(mockChange).toHaveBeenCalledWith('124');
  });

  it('aplica máscara de CARD_NUMBER e limita a 16 dígitos', () => {
    const mockChange = jest.fn();

    const { getByPlaceholderText } = render(
      <Input
        placeholder="Número do cartão"
        mask={InputMaskType.CARD_NUMBER}
        onChangeText={mockChange}
      />
    );

    const input = getByPlaceholderText('Número do cartão');
    fireEvent.changeText(input, '12345678901234567890');

    expect(mockChange).toHaveBeenCalledWith('1234 5678 9012 3456');
  });

  it('usa keyboardType "numeric" para CARD_NUMBER e CVV', () => {
    const { getByPlaceholderText, rerender } = render(
      <Input placeholder="Campo" mask={InputMaskType.CARD_NUMBER} />
    );

    const input = getByPlaceholderText('Campo');
    expect(input.props.keyboardType).toBe('numeric');

    rerender(<Input placeholder="Campo" mask={InputMaskType.CVV} />);
    expect(getByPlaceholderText('Campo').props.keyboardType).toBe('numeric');
  });

  it('usa keyboardType "default" para NONE e DATE', () => {
    const { getByPlaceholderText, rerender } = render(
      <Input placeholder="Campo" mask={InputMaskType.NONE} />
    );

    const input = getByPlaceholderText('Campo');
    expect(input.props.keyboardType).toBe('default');

    rerender(<Input placeholder="Campo" mask={InputMaskType.DATE} />);
    expect(getByPlaceholderText('Campo').props.keyboardType).toBe('default');
  });
});
