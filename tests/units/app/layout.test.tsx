import { render, screen } from '@testing-library/react';
import RootLayout from '@/app/layout';

type Font = {
  variable: string;
};

jest.mock('next/font/google', () => ({
  Geist: (): Font => ({ variable: '--font-geist-sans' }),
  Geist_Mono: (): Font => ({ variable: '--font-geist-mono' }),
}));

describe('RootLayout', () => {
  it('renders children correctly inside the body', () => {
    render(
      <RootLayout>
        <div data-testid="child-content">Hello World</div>
      </RootLayout>
    );

    const content = screen.getByTestId('child-content');
    expect(content).toBeInTheDocument();
    expect(content).toHaveTextContent('Hello World');
  });
});
