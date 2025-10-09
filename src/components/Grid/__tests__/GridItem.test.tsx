import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { GridItem } from '../GridItem/GridItem';


describe('GridItem Component', () => {
  it('renderiza corretamente com filhos', () => {
    const { getByText } = render(
      <GridItem>
        <Text>Conteúdo</Text>
      </GridItem>
    );

    expect(getByText('Conteúdo')).toBeTruthy();
  });

  it('define a largura correta baseada na prop col', () => {
    const { getByTestId, rerender } = render(
      <GridItem col={6} testID="item">
        <Text>Item</Text>
      </GridItem>
    );

    const item = getByTestId('item');
    const styleArray = Array.isArray(item.props.style)
      ? item.props.style
      : [item.props.style];
    const merged = Object.assign({}, ...styleArray);

    expect(merged.width).toBe('50%'); 

    rerender(
      <GridItem col={3} testID="item">
        <Text>Item</Text>
      </GridItem>
    );

    const updated = getByTestId('item');
    const updatedMerged = Object.assign({}, ...(Array.isArray(updated.props.style) ? updated.props.style : [updated.props.style]));

    expect(updatedMerged.width).toBe('25%');
  });

  it('mantém flexGrow e flexShrink fixos', () => {
    const { getByTestId } = render(
      <GridItem col={4} testID="item">
        <Text>Item</Text>
      </GridItem>
    );

    const item = getByTestId('item');
    const merged = Object.assign({}, ...(Array.isArray(item.props.style) ? item.props.style : [item.props.style]));

    expect(merged.flexGrow).toBe(0);
    expect(merged.flexShrink).toBe(0);
  });

  it('combina estilos personalizados corretamente', () => {
    const { getByTestId } = render(
      <GridItem col={4} testID="item" style={{ backgroundColor: 'red' }}>
        <Text>Item</Text>
      </GridItem>
    );

    const item = getByTestId('item');
    const merged = Object.assign({}, ...(Array.isArray(item.props.style) ? item.props.style : [item.props.style]));

    expect(merged.width).toBe('33.33333333333333%');
    expect(merged.backgroundColor).toBe('red');
  });
});
