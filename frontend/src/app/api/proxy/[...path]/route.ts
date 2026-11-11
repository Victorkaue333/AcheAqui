import { NextRequest, NextResponse } from 'next/server';
// Allowlist explícita: só estas rotas do backend ficam acessíveis pelo navegador.
const ALLOWED=['profile','profile/extract','profile/export','jobs','searches','searches/run','searches/from-profile','stats','matches','matches/recompute','resume/import','resume-variants','resume-variants/ai','resume-variants/export','applications','ats','pipeline/plan','pipeline/today','ai/status'];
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
  // Repassa o tipo de resposta: JSON na maioria, binário em exports (DOCX).
  const out:Record<string,string>={'content-type':response.headers.get('content-type')||'application/json'};
  const disposition=response.headers.get('content-disposition');if(disposition)out['content-disposition']=disposition;
  return new NextResponse(Buffer.from(await response.arrayBuffer()),{status:response.status,headers:out});
 }catch{return NextResponse.json({error:'API indisponível'},{status:502})}
}
export const GET=proxy;export const POST=proxy;export const PUT=proxy;export const PATCH=proxy;export const DELETE=proxy;
