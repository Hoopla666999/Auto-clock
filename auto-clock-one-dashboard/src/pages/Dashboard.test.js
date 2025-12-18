import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

test('renders Dashboard with MapView and ShiftTable', () => {
  render(<Dashboard />);
  expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
  expect(screen.getByTestId('mapview')).toBeInTheDocument();
  expect(screen.getByTestId('shifttable')).toBeInTheDocument();
});
