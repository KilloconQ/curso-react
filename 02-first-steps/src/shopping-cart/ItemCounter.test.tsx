import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { ItemCounter } from './ItemCounter';

describe('ItemCounter', () => {
  test('should render with default values', () => {
    const name = 'Apple';
    const quantity = 10;

    render(<ItemCounter name={name} quantity={quantity} />);

    expect(screen.getByText(name)).toBeDefined();
    expect(screen.getByText(quantity)).toBeDefined();
  });

  test('should render quantity', () => {
    const name = 'Apple';
    const quantity = 10;

    render(<ItemCounter name={name} quantity={quantity} />);

    expect(screen.getByText(quantity)).toBeDefined();
  });

  test('should increment count when +1 button is pressed', () => {
    render(<ItemCounter name="Apple" quantity={10} />);

    const [, buttonAdd] = screen.getAllByRole('button');

    fireEvent.click(buttonAdd);

    expect(screen.getByText('11')).toBeDefined();
  });

  test('should increment count when -1 button is pressed', () => {
    render(<ItemCounter name="Apple" quantity={10} />);

    const [buttonSubstract] = screen.getAllByRole('button');

    fireEvent.click(buttonSubstract);
    expect(screen.getByText('9')).toBeDefined();
  });
});
