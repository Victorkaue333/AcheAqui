import { NextRequest, NextResponse } from 'next/server';
// Repassa o SSE do backend; o token fica no servidor (fora do /api/proxy porque o proxy bufferiza a resposta).
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function GET(req:NextRequest){
 try{
  const upstream=await fetch(new URL('/api/events',process.env.BACKEND_INTERNAL_URL||'http://localhost:3001'),{headers:{'x-api-token':process.env.API_TOKEN||'',accept:'text/event-stream'},cache:'no-store',signal:req.signal});
  if(!upstream.ok||!upstream.body)return NextResponse.json({error:'Stream indisponível'},{status:502});
  return new Response(upstream.body,{headers:{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no'}});
 }catch{return NextResponse.json({error:'API indisponível'},{status:502})}
}
