import { NextResponse } from 'next/server';
import type { HelloWorldDataDto } from '@/lib/dto/hello-world.data.dto';

export function GET(): NextResponse<HelloWorldDataDto> {
  return NextResponse.json({
    foo: 'bar',
  });
}
