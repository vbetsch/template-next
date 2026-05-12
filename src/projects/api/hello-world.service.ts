import type { HelloWorldDto } from '@dto/hello-world.dto';

export class HelloWorldService {
  public get foo(): HelloWorldDto {
    return {
      foo: 'bar',
    };
  }
}
