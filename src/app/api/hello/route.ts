import { NextResponse } from 'next/server';

type HelloWorldDataDto = {
  foo: string;
};

export function GET(): NextResponse<HelloWorldDataDto> {
  return NextResponse.json({
    foo: 'bar',
  });
}
