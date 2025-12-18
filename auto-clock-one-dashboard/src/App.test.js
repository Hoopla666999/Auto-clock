import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Dashboard at root route', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
});
