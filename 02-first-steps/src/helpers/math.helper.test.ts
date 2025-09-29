import { describe, expect, test } from 'vitest';
import { add, multiply, substract } from './math.helper';

describe('add', () => {
  test('should add two positive numbers correctly', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = add(a, b);

    // Assert
    expect(result).toBe(5);
  });

  test('should add a positive and a negative number correctly', () => {
    // Arrange
    const a = 2;
    const b = -3;

    // Act
    const result = add(a, b);

    // Assert
    expect(result).toBe(-1);
  });
});

describe('substract', () => {
  test('should substract two positive numbers correctly', () => {
    // Arrange
    const a = 3;
    const b = 2;

    // Act
    const result = substract(a, b);

    // Assert
    expect(result).toBe(1);
  });

  test('should substract a larger number from a smaller one', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = substract(a, b);

    // Assert
    expect(result).toBe(-1);
  });
});

describe('multiply', () => {
  test('should multiply two positive numbers correctly', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = multiply(a, b);

    // Assert
    expect(result).toBe(6);
  });

  test('should multiply a positive and a negative number correctly', () => {
    // Arrange
    const a = 2;
    const b = -3;

    // Act
    const result = multiply(a, b);

    // Assert
    expect(result).toBe(-6);
  });
});
