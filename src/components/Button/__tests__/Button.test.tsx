import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';

jest.mock('../../../core/theme/useThemeColors', () => ({
  useThemeColors: () => ({
    blueLight: '#007bff',
    greenLight: '#b2f5ea',
    greyLight: '#d3d3d3',
    grey: '#777',
    white: '#fff',
    blueDark: '#003366',
    transparent: 'transparent',
  }),
}));

describe('Button Component', () => {
  it('renderiza o título corretamente', () => {
    const { getByText } = render(<Button title="Enviar" />);
    expect(getByText('Enviar')).toBeTruthy();
  });

  it('chama o onPress quando clicado', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Salvar" onPress={onPressMock} />);
    fireEvent.press(getByText('Salvar'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('não chama onPress quando está desabilitado', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <Button title="Desabilitado" variant="disabled" onPress={onPressMock} />
    );
    fireEvent.press(getByText('Desabilitado'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('aplica a cor correta no variant default', () => {
    const { getByRole } = render(<Button title="Default" />);
    const button = getByRole('button');
    expect(button.props.style.backgroundColor).toBe('#007bff');
  });

  it('aplica a cor correta no variant secondary', () => {
    const { getByRole } = render(<Button title="Secundário" variant="secondary" />);
    const button = getByRole('button');
    expect(button.props.style.backgroundColor).toBe('#b2f5ea');
  });

  it('aplica a cor correta no variant link', () => {
    const { getByRole } = render(<Button title="Link" variant="link" />);
    const button = getByRole('button');
    expect(button.props.style.backgroundColor).toBe('transparent');
  });

  it('preenche a largura total quando fullWidth é true', () => {
    const { getByRole } = render(<Button title="FullWidth" fullWidth />);
    const button = getByRole('button');
    expect(button.props.style.width).toBe('100%');
    expect(button.props.style.alignSelf).toBe('stretch');
  });

  it('centraliza quando fullWidth é false', () => {
    const { getByRole } = render(<Button title="Center" fullWidth={false} />);
    const button = getByRole('button');
    expect(button.props.style.alignSelf).toBe('center');
  });

  it('desativa o toque quando o variant é disabled', () => {
    const { getByRole } = render(<Button title="Disabled" variant="disabled" />);
    const button = getByRole('button');
    expect(button.props.accessibilityState.disabled).toBe(true);
  });
});
