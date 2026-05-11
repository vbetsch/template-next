import type { JSX } from 'react';
import type { HelloWorldDto } from '@dto/hello-world.dto';
import { RequestService } from '@/lib/services/request.service';

type HelloWorldProps = {
  name: string;
};

export default async function HelloWorld(props: HelloWorldProps): Promise<JSX.Element> {
  const requestService: RequestService = new RequestService();
  const data: HelloWorldDto = await requestService.get('http://localhost:3000/api/hello');

  return (
    <div>
      {props.name} foo is {data.foo} (from /api/hello)
    </div>
  );
}
