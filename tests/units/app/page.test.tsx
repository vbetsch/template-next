import Home, { dynamic } from '@/app/page';
import { render, screen } from '@testing-library/react';
import type { JSX } from 'react';

jest.mock('@components/HelloWorld', () => {
  return function MockHelloWorld({ name }: { name: string }): JSX.Element {
    return <div data-testid="mock-hw">{name}</div>;
  };
});

describe('Home Page', () => {
  it('should be force-dynamic', () => {
    expect(dynamic).toBe('force-dynamic');
  });
  it('renders the hello world message', async () => {
    render(await Home());

    const message = screen.getByText(/hello world/i);
    expect(message).toBeInTheDocument();
  });
});
