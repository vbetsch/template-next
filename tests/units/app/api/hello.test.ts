/** @jest-environment node */
import { HelloWorldService } from 'src/projects/api/hello-world.service';
import { GET } from 'src/app/api/hello/route';

jest.mock('src/projects/api/hello-world.service');

describe('API Route: GET /hello', () => {
  const mockData = { foo: 'bar' };

  beforeEach(() => {
    jest.clearAllMocks();

    (HelloWorldService as jest.Mock).mockImplementation(() => ({
      foo: mockData,
    }));
  });

  it('should return the data from HelloWorldService with a 200 status', async () => {
    const response = await GET();

    const STATUS_OK: number = 200;
    expect(response.status).toBe(STATUS_OK);
    const json = await response.json();
    expect(json).toEqual(mockData);
  });

  it('should instantiate HelloWorldService correctly', async () => {
    await GET();
    expect(HelloWorldService).toHaveBeenCalledTimes(1);
  });
});
