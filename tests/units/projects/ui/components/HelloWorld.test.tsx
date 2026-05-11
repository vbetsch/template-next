import { render, screen } from '@testing-library/react';
import HelloWorld from '@components/HelloWorld';

global.fetch = jest.fn();

describe('HelloWorld Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with data from the service', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => await { foo: 'bar' },
    });

    const jsx = await HelloWorld({ name: 'Hello' });
    render(jsx);

    const expectedText = /Hello foo is bar \(from \/api\/hello\)/i;
    expect(screen.getByText(expectedText)).toBeInTheDocument();

    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/hello',
      expect.any(Object)
    );
  });

  it('throws an error if the service fails', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: async () => await { error: 'Not Found' },
      status: 404,
    });

    await expect(HelloWorld({ name: 'Hello' })).rejects.toThrow();
  });
});
