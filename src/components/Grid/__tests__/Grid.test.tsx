import React from 'react';
import { render } from '@testing-library/react-native';
import { View, Text } from 'react-native';
import { Grid } from '../Grid';

describe('Grid Component', () => {
  it('renderiza corretamente com filhos', () => {
    const { getByText } = render(
      <Grid>
        <Text>Item 1</Text>
        <Text>Item 2</Text>
      </Grid>
    );

    expect(getByText('Item 1')).toBeTruthy();
    expect(getByText('Item 2')).toBeTruthy();
  });

  it('aplica corretamente o gap nos filhos', () => {
    const { UNSAFE_getAllByType } = render(
      <Grid gap={16}>
        <View testID="child" />
        <View testID="child" />
      </Grid>
    );

    const children = UNSAFE_getAllByType(View).filter(
      v => v.props.testID === 'child'
    );

    children.forEach(child => {
      const styleArray = Array.isArray(child.props.style)
        ? child.props.style
        : [child.props.style];
      const merged = Object.assign({}, ...styleArray);

      expect(merged.paddingHorizontal).toBe(8);
      expect(merged.paddingVertical).toBe(8);
    });
  });

  it('aplica corretamente align e justify na View principal', () => {
    const { getByTestId } = render(
      <Grid align="center" justify="space-between" testID="grid">
        <View />
      </Grid>
    );

    const grid = getByTestId('grid');
    const gridStyle = grid.props.style.find(
      (s: any) => s.alignItems !== undefined
    );

    expect(gridStyle.alignItems).toBe('center');
    expect(gridStyle.justifyContent).toBe('space-between');
  });

  it('mantém estilos personalizados dos filhos ao aplicar o gap', () => {
    const { UNSAFE_getAllByType } = render(
      <Grid gap={12}>
        <View testID="child" style={{ backgroundColor: 'red' }} />
      </Grid>
    );

    const child = UNSAFE_getAllByType(View).find(
      v => v.props.testID === 'child'
    );

    const styleArray = Array.isArray(child?.props.style)
      ? child?.props.style
      : [child?.props.style];
    const merged = Object.assign({}, ...styleArray);

    expect(merged.paddingHorizontal).toBe(6); // gap / 2
    expect(merged.backgroundColor).toBe('red');
  });

  it('gera margin negativa proporcional ao gap no container', () => {
    const { getByTestId } = render(
      <Grid gap={20} testID="grid">
        <View />
      </Grid>
    );

    const grid = getByTestId('grid');
    const gridStyle = grid.props.style.find(
      (s: any) => s.marginHorizontal !== undefined
    );

    expect(gridStyle.marginHorizontal).toBe(-10);
    expect(gridStyle.marginVertical).toBe(-10);
  });
});
