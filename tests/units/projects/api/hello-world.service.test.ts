import { HelloWorldService } from '@/projects/api/hello-world.service';

describe('HelloWorldService', () => {
  it('foo should return foo is bar', () => {
    const service = new HelloWorldService();
    expect(service).toBeInstanceOf(HelloWorldService);
    expect(service.foo).toStrictEqual({ foo: 'bar' });
  });
});
