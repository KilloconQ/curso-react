import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { MyAwesomeApp } from './MyAwesomeApp';

describe('MyAwesomeApp', () => {
  test('should render firstName and lastNam', () => {
    const { container } = render(<MyAwesomeApp />);

    const h1 = container.querySelector('h1');
    const h3 = container.querySelector('h3');

    expect(h1?.textContent).toContain('Fernando');
    expect(h3?.textContent).toContain('Corrales');
  });

  test('should render firstName and lastName - screen', () => {
    render(<MyAwesomeApp />);

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.innerHTML).toContain('Fernando');
  });

  // test('should match snapshot', () => {
  //   const { container } = render(<MyAwesomeApp />);
  //
  //   expect(container).toMatchSnapshot();
  // });
});
