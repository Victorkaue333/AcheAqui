import { NextRequest, NextResponse } from 'next/server';
import { ZodError } from 'zod';
export function guard(request: NextRequest) {
  const token = process.env.API_TOKEN;
  if (!token || request.headers.get('x-api-token') !== token) return NextResponse.json({error:'Não autorizado'}, {status:401});
  return null;
}
export function fail(error:unknown) {
  if (error instanceof ZodError) return NextResponse.json({error:'Dados inválidos',issues:error.flatten()}, {status:400});
  console.error('Erro na operação', error instanceof Error ? error.message : 'unknown');
  return NextResponse.json({error:'Não foi possível completar a operação'}, {status:500});
}
