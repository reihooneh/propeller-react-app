import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the DirtMate link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn about dirtmate/i);
  expect(linkElement).toBeInTheDocument();
  expect(linkElement).toHaveAttribute('href', 'https://www.propelleraero.com/dirtmate/');
});
