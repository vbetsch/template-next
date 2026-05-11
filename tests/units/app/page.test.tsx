import Home from '@/app/page';
import { render, screen } from '@testing-library/react';

describe('Home Page', () => {
  it('renders the hello world message', () => {
    render(<Home />);

    const element = screen.getByText(/hello world/i);
    expect(element).toBeInTheDocument();
  });
});
