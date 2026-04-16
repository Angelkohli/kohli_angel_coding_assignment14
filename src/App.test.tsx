import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio header', () => {
  render(<App />);
  // The text "Angel Kohli" appears in both navbar and footer – use getAllByText
  const elements = screen.getAllByText(/Angel Kohli/i);
  expect(elements.length).toBeGreaterThan(0);
});
