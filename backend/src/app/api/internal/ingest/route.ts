import {NextRequest,NextResponse} from 'next/server';
import {z} from 'zod';
import {db} from '@/lib/db';
import {guard,fail} from '@/lib/http';
import {fingerprint,duplicateTarget} from '@/lib/dedupe';
const job=z.object({title:z.string().min(1).max(300),company:z.string().min(1).max(300),description:z.string().min(1),url:z.string().url(),location:z.string().nullable().optional(),modality:z.string().nullable().optional(),salary:z.string().nullable().optional(),seniority:z.string().max(60).nullable().optional(),publishedAt:z.string().max(40).nullable().optional(),source:z.string().min(1).max(60),sourceId:z.string().nullable().optional()});
const schema=z.object({searchId:z.string().min(1),source:z.string().min(1).max(60).optional(),jobs:z.array(job).max(100)});
// Data inválida da fonte não derruba o lote inteiro.
const validDate=(v?:string|null)=>{const d=v?new Date(v):null;return d&&!isNaN(d.getTime())?d:null};
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const input=schema.parse(await req.json());
 const search=await db.search.findUnique({where:{id:input.searchId}});if(!search)return NextResponse.json({error:'Busca não encontrada'},{status:404});
 let created=0,updated=0,duplicates=0;
 for(const item of input.jobs){
  const url=new URL(item.url);if(!['http:','https:'].includes(url.protocol))continue;
  url.hash='';const canonical=url.toString();
  const fp=fingerprint(item.title,item.company);
  const existing=await db.job.findUnique({where:{url:canonical},select:{id:true,createdAt:true}});
  // RB-SF-2: mesma vaga com outra URL → aponta para a mais antiga; nada é apagado.
  const original=await db.job.findFirst({where:{fingerprint:fp,url:{not:canonical}},orderBy:{createdAt:'asc'},select:{id:true,duplicateOfId:true,createdAt:true}});
  const duplicateOfId=duplicateTarget(original,existing?.createdAt);
  const data={...item,url:canonical,publishedAt:validDate(item.publishedAt),fingerprint:fp,duplicateOfId};
  await db.job.upsert({where:{url:canonical},create:data,update:data});
  existing?updated++:created++;
  if(duplicateOfId)duplicates++;
 }
 return NextResponse.json({created,updated,duplicates});
}catch(e){return fail(e)}}
