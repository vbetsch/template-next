import { NextResponse } from 'next/server';
import type { HelloWorldDto } from '@/lib/dto/hello-world.dto';

export function GET(): NextResponse<HelloWorldDto> {
  return NextResponse.json({
    foo: 'bar',
  });
}
