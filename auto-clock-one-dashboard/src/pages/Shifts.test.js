import React from 'react';
import { render, screen } from '@testing-library/react';
import Shifts from './Shifts';

test('renders Shifts page title and description', () => {
  render(<Shifts />);
  const heading = screen.getByRole('heading', { name: /shifts/i });
  expect(heading).toBeInTheDocument();
  const desc = screen.getByText(/Shift list and actions/i);
  expect(desc).toBeInTheDocument();
});
