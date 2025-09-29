import { describe, expect, test, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import { MyCounterApp } from './MyCounterApp';

const handleAddMock = vi.fn();
const handleResetMock = vi.fn();
const handleSubstractMock = vi.fn();

vi.mock('../hooks/useCounter', () => ({
  useCounter: () => ({
    counter: 20,
    handleAdd: handleAddMock,
    handleReset: handleResetMock,
    handleSubstract: handleSubstractMock,
  }),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe('MyCounterApp', () => {
  test('should create', () => {
    render(<MyCounterApp />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.innerHTML).toBe('counter: 20');

    expect(screen.getByRole('button', { name: '+1' })).toBeDefined();
    expect(screen.getByRole('button', { name: '-1' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Reset' })).toBeDefined();
  });

  test('should call handleAdd if button is clicked', () => {
    render(<MyCounterApp />);
    const addButton = screen.getByRole('button', { name: '+1' });

    fireEvent.click(addButton);

    expect(handleAddMock).toHaveBeenCalledTimes(1);
    expect(handleSubstractMock).not.toHaveBeenCalled();
    expect(handleResetMock).not.toHaveBeenCalled();
  });

  test('should call handleSubstract if button is clicked', () => {
    render(<MyCounterApp />);
    const substractButton = screen.getByRole('button', { name: '-1' });

    fireEvent.click(substractButton);

    expect(handleSubstractMock).toHaveBeenCalledTimes(1);
    expect(handleAddMock).not.toHaveBeenCalled();
    expect(handleResetMock).not.toHaveBeenCalled();
  });

  test('should call handleReset if button is clicked', () => {
    render(<MyCounterApp />);
    const resetButton = screen.getByRole('button', { name: 'Reset' });

    fireEvent.click(resetButton);

    expect(handleResetMock).toHaveBeenCalledTimes(1);
    expect(handleAddMock).not.toHaveBeenCalled();
    expect(handleSubstractMock).not.toHaveBeenCalled();
  });
});
