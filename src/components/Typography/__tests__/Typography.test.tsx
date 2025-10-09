import React from 'react';
import { render } from '@testing-library/react-native';
import { Typography } from '../Typography';
import { getTypographyStyle } from '../Typography.styles';

jest.mock('../Typography.styles', () => ({
  getTypographyStyle: jest.fn(() => ({
    fontSize: 20,
    fontWeight: 'bold',
  })),
}));

describe('Typography Component', () => {
  beforeEach(() => jest.clearAllMocks());

  it('renderiza o texto corretamente', () => {
    const { getByText } = render(<Typography>Olá mundo</Typography>);
    expect(getByText('Olá mundo')).toBeTruthy();
  });

  it('chama getTypographyStyle com o variant padrão (p)', () => {
    render(<Typography>Teste</Typography>);
    expect(getTypographyStyle).toHaveBeenCalledWith('p');
  });

  it('chama getTypographyStyle com o variant especificado', () => {
    render(<Typography variant="h3">Título</Typography>);
    expect(getTypographyStyle).toHaveBeenCalledWith('h3');
  });

  it('aplica corretamente cor e alinhamento', () => {
    const { getByText } = render(
      <Typography color="#FF0000" align="right">
        Texto colorido
      </Typography>
    );

    const text = getByText('Texto colorido');
    const merged = Object.assign({}, ...(Array.isArray(text.props.style) ? text.props.style : [text.props.style]));

    expect(merged.color).toBe('#FF0000');
    expect(merged.textAlign).toBe('right');
  });

  it('combina estilo adicional via prop style', () => {
    const { getByText } = render(
      <Typography style={{ fontSize: 28 }}>Customizado</Typography>
    );

    const text = getByText('Customizado');
    const merged = Object.assign({}, ...(Array.isArray(text.props.style) ? text.props.style : [text.props.style]));

    expect(merged.fontSize).toBe(28);
    expect(merged.fontWeight).toBe('bold');
  });

  it('usa cor padrão e alinhamento central quando não definidos', () => {
    const { getByText } = render(<Typography>Texto padrão</Typography>);

    const text = getByText('Texto padrão');
    const merged = Object.assign({}, ...(Array.isArray(text.props.style) ? text.props.style : [text.props.style]));

    expect(merged.color).toBe('#FFFFFF');
    expect(merged.textAlign).toBe('center');
  });
});
