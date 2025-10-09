import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Container } from '../Container';
import { Text } from 'react-native';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: jest.fn(() => ({
    top: 10,
    bottom: 20,
    left: 0,
    right: 0,
  })),
}));

describe('Container Component', () => {
  it('renderiza corretamente com filhos', () => {
    const { getByText } = render(
      <Container>
        <>{<Text>Conteúdo</Text>}</>
      </Container>
    );

    expect(getByText('Conteúdo')).toBeTruthy();
  });

  it('aplica alinhamento center corretamente', () => {
    const { getByTestId } = render(
      <Container align="center" testID="container" />
    );

    const view = getByTestId('container');
    expect(view.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          justifyContent: 'center',
          alignItems: 'stretch',
        }),
      ])
    );
  });

  it('aplica alinhamento top corretamente', () => {
    const { getByTestId } = render(
      <Container align="top" testID="container" />
    );

    const view = getByTestId('container');
    expect(view.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          justifyContent: 'flex-start',
          alignItems: 'stretch',
        }),
      ])
    );
  });

  it('aplica alinhamento bottom corretamente', () => {
    const { getByTestId } = render(
      <Container align="bottom" testID="container" />
    );

    const view = getByTestId('container');
    expect(view.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          justifyContent: 'flex-end',
          alignItems: 'stretch',
        }),
      ])
    );
  });

  it('calcula padding com base no safe area + spacing', () => {
    const { getByTestId } = render(
      <Container spacing={30} testID="container" />
    );

    const view = getByTestId('container');
    const appliedStyle = view.props.style.find(
      (s: any) => s.paddingTop !== undefined
    );

    expect(appliedStyle.paddingTop).toBe(10 + 30);
    expect(appliedStyle.paddingBottom).toBe(20 + 30);
  });

  it('chama o callback onMeasureWidth ao medir o layout', () => {
    const onMeasureWidth = jest.fn();

    const { getByTestId } = render(
      <Container onMeasureWidth={onMeasureWidth} testID="container" />
    );

    const view = getByTestId('container');

    fireEvent(view, 'layout', {
      nativeEvent: { layout: { width: 200, height: 100, x: 0, y: 0 } },
    });

    expect(onMeasureWidth).toHaveBeenCalledWith(200);
  });
});
