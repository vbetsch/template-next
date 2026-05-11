import Home from '@/app/page';
import { render, screen } from '@testing-library/react';

describe('Home Page', () => {
  it('renders the hello world message', () => {
    render(Home());

    const message = screen.getByText(/hello world ! foo is bar \(from \/api\/hello\)/i);
    expect(message).toBeInTheDocument();
  });
});
