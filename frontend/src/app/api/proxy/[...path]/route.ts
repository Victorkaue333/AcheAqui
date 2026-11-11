import { NextRequest, NextResponse } from 'next/server';
async function proxy(req:NextRequest,context:{params:Promise<{path:string[]}>}){
 const {path}=await context.params;
 const allowed=['profile','jobs','searches','stats','matches'];
 if(path.length!==1||!allowed.includes(path[0]))return NextResponse.json({error:'Rota inválida'},{status:404});
 const upstream=new URL(`/api/${path[0]}`,process.env.BACKEND_INTERNAL_URL||'http://localhost:3001');
 upstream.search=req.nextUrl.search;
 try{const response=await fetch(upstream,{method:req.method,headers:{'content-type':'application/json','x-api-token':process.env.API_TOKEN||''},body:['GET','HEAD'].includes(req.method)?undefined:await req.text(),cache:'no-store'});return new NextResponse(await response.text(),{status:response.status,headers:{'content-type':'application/json'}})}catch{return NextResponse.json({error:'API indisponível'},{status:502})}
}
export const GET=proxy;export const POST=proxy;export const PUT=proxy;export const DELETE=proxy;
