import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Авенир site', () => {
  render(<App />);
  const heading = screen.getByText(/Заказная разработка под ваш бизнес/i);
  expect(heading).toBeInTheDocument();
});
