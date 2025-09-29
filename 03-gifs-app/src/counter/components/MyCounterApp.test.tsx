import { describe, expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import { MyCounterApp } from './MyCounterApp';

describe('MyCounterApp', () => {
  test('should create MyCounterApp', () => {
    render(<MyCounterApp />);

    expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain(
      `counter: 10`,
    );
    expect(screen.getByRole('button', { name: '+1' }).innerHTML).toBeDefined();
    expect(screen.getByRole('button', { name: '-1' }).innerHTML).toBeDefined();
    expect(
      screen.getByRole('button', { name: 'Reset' }).innerHTML,
    ).toBeDefined();
  });

  test('should increment the counter', () => {
    render(<MyCounterApp />);
    const labelH1 = screen.getByRole('heading', { level: 1 });
    const button = screen.getByRole('button', { name: '+1' });

    fireEvent.click(button);

    expect(labelH1.innerHTML).toContain('counter: 11');
  });

  test('should decrement the counter', () => {
    render(<MyCounterApp />);
    const labelH1 = screen.getByRole('heading', { level: 1 });
    const button = screen.getByRole('button', { name: '-1' });

    fireEvent.click(button);

    expect(labelH1.innerHTML).toContain('counter: 9');
  });
});
