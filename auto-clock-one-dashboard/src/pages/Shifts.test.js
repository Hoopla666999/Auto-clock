import React from 'react';
import { render, screen } from '@testing-library/react';
import Shifts from './Shifts';

test('renders Shifts page title or key element', () => {
  render(<Shifts />);
  // Shifts.js should include a heading or element we can assert on.
  // Adjust query to match actual content in Shifts.js
  const heading = screen.queryByText(/shifts/i);
  expect(heading).toBeInTheDocument();
});
