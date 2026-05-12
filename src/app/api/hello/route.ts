import { NextResponse } from 'next/server';
import type { HelloWorldDto } from '@dto/hello-world.dto';
import { HelloWorldService } from '@/projects/api/hello-world.service';

export function GET(): NextResponse<HelloWorldDto> {
  const service: HelloWorldService = new HelloWorldService();
  return NextResponse.json(service.foo);
}
