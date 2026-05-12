import { RequestService } from '@/lib/services/request.service';

class TestRequestService extends RequestService {
  public async callFetch(url: string, options: RequestInit): Promise<Response> {
    return await this._fetch(url, options);
  }
}

describe('RequestService', () => {
  let service: TestRequestService;

  beforeEach(() => {
    service = new TestRequestService();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Verbes HTTP (Public)', () => {
    it('should call GET request', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => await { success: true },
      });
      const res = await service.get('/test');
      expect(res).toEqual({ success: true });
      expect(global.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({ method: 'GET' })
      );
    });

    it('should call POST request with body', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => await { id: 1 },
      });
      await service.post('/test', { name: 'foo' });
      expect(global.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ name: 'foo' }),
        })
      );
    });

    it('should call PUT request with body', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => await { updated: true },
      });
      await service.put('/test', { id: 1 });
      expect(global.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({ method: 'PUT' })
      );
    });

    it('should call DELETE request', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => await { deleted: true },
      });
      await service.delete('/test');
      expect(global.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({ method: 'DELETE' })
      );
    });
  });

  describe('Gestion des erreurs (Coverage focus)', () => {
    it('should handle error with JSON response (error field)', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: false,
        json: async () => await { error: 'Custom API Error' },
      });

      await expect(service.get('/fail')).rejects.toThrow('Custom API Error');
    });

    it('should handle error with plain text response (catch block)', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: false,
        json: () => Promise.reject('Not JSON'),
        text: async () => await 'Server Error Text',
      });

      await expect(service.get('/fail')).rejects.toThrow('Server Error Text');
    });

    it('should use default error message if JSON has no error field', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: false,
        json: async () => await {},
      });

      await expect(service.get('/fail')).rejects.toThrow('Unexpected error');
    });
  });

  describe('Headers & Internal', () => {
    it('should merge custom headers with default JSON header', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => await {},
      });

      await service.callFetch('/url', { headers: { Authorization: 'Bearer 123' } });

      expect(global.fetch).toHaveBeenCalledWith(
        '/url',
        expect.objectContaining({
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer 123',
          },
        })
      );
    });
  });
});
