import type { JSX } from 'react';

type HelloWorldProps = {
  name: string;
};

export default function HelloWorld(props: HelloWorldProps): JSX.Element {
  return <div>{props.name}</div>;
}
