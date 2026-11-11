import { NextRequest, NextResponse } from 'next/server';
// Allowlist explícita: só estas rotas do backend ficam acessíveis pelo navegador.
const ALLOWED=['profile','jobs','searches','stats','matches','matches/recompute','resume/import','resume-variants','applications'];
async function proxy(req:NextRequest,context:{params:Promise<{path:string[]}>}){
 const {path}=await context.params;const route=path.join('/');
 if(!ALLOWED.includes(route))return NextResponse.json({error:'Rota inválida'},{status:404});
 const upstream=new URL(`/api/${route}`,process.env.BACKEND_INTERNAL_URL||'http://localhost:3001');
 upstream.search=req.nextUrl.search;
 const headers:Record<string,string>={'x-api-token':process.env.API_TOKEN||''};
 const type=req.headers.get('content-type');if(type)headers['content-type']=type; // multipart precisa do boundary original
 try{
  const body=['GET','HEAD'].includes(req.method)?undefined:Buffer.from(await req.arrayBuffer());
  const response=await fetch(upstream,{method:req.method,headers,body,cache:'no-store'});
  return new NextResponse(await response.text(),{status:response.status,headers:{'content-type':'application/json'}});
 }catch{return NextResponse.json({error:'API indisponível'},{status:502})}
}
export const GET=proxy;export const POST=proxy;export const PUT=proxy;export const PATCH=proxy;export const DELETE=proxy;
