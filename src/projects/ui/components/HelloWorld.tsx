import type { JSX } from 'react';
import type { HelloWorldDto } from '@dto/hello-world.dto';

type HelloWorldProps = {
  name: string;
};

export default async function HelloWorld(props: HelloWorldProps): Promise<JSX.Element> {
  const response = await fetch('http://localhost:3000/api/hello');
  const data: HelloWorldDto = await response.json();

  return (
    <div>
      {props.name} foo is {data.foo} (from /api/hello)
    </div>
  );
}
