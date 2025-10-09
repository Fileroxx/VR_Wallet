import React from 'react';
import { render } from '@testing-library/react-native';
import { Card } from '../Card';

jest.mock('../../../../../components/Typography/Typography', () => {
  const { Text } = require('react-native');
  return {
    Typography: ({ children, color }: any) => (
      <Text style={{ color }}>{children}</Text>
    ),
  };
});


jest.mock('../Card.hook', () => {
  return {
    useCard: jest.fn((type: string, number: string, disabled: boolean) => ({
      backgroundColor: type === 'green' ? '#00FF00' : '#000000',
      textColor: type === 'green' ? '#111111' : '#FFFFFF',
      opacity: disabled ? 0.75 : 1,
      maskedNumber: `**** ${number.slice(-4)}`,
    })),
  };
});

describe('Card Component', () => {
  it('renderiza corretamente os dados básicos', () => {
    const { getByText } = render(
      <Card
        type="green"
        title="Cartão Nubank"
        name="Igor Cesari"
        number="1234567812345678"
        validity="12/28"
      />
    );

    expect(getByText('Cartão Nubank')).toBeTruthy();
    expect(getByText('Igor Cesari')).toBeTruthy();
    expect(getByText('**** 5678')).toBeTruthy();
    expect(getByText('Validade 12/28')).toBeTruthy();
  });

  it('aplica corretamente o tipo "green"', () => {
    const { getByText } = render(
      <Card
        type="green"
        title="Verde"
        name="User"
        number="9999888877776666"
        validity="11/29"
      />
    );

    const title = getByText('Verde');
    expect(title.props.style.color).toBe('#111111');
  });

  it('aplica corretamente o tipo "black"', () => {
    const { getByText } = render(
      <Card
        type="black"
        title="Preto"
        name="User"
        number="9999888877776666"
        validity="11/29"
      />
    );

    const title = getByText('Preto');
    expect(title.props.style.color).toBe('#FFFFFF');
  });

  it('aplica opacidade reduzida quando está desabilitado', () => {
    const { UNSAFE_getByType } = render(
      <Card
        type="green"
        title="Desabilitado"
        name="User"
        number="1111222233334444"
        validity="10/25"
        disabled
      />
    );

    const view = UNSAFE_getByType(require('react-native').View);
    expect(view.props.style[1].opacity).toBe(0.75);
  });

  it('mantém opacidade normal quando habilitado', () => {
    const { UNSAFE_getByType } = render(
      <Card
        type="green"
        title="Habilitado"
        name="User"
        number="1111222233334444"
        validity="10/25"
      />
    );

    const view = UNSAFE_getByType(require('react-native').View);
    expect(view.props.style[1].opacity).toBe(1);
  });
});
