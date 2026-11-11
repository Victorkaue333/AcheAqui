import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
import { fingerprint } from '@/lib/dedupe';
const schema=z.object({title:z.string().trim().min(1),company:z.string().trim().min(1),description:z.string().trim().min(1),url:z.string().url(),location:z.string().optional(),modality:z.string().optional(),salary:z.string().optional()});
const ci=(value:string)=>({contains:value,mode:'insensitive' as const});
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const params=new URL(req.url).searchParams;
 const query=params.get('q')?.trim().slice(0,120);const modality=params.get('modality');const source=params.get('source');
 const days=Number(params.get('days'));const page=Math.max(1,Number(params.get('page'))||1);const take=20;const skip=(page-1)*take;
 const where:Prisma.JobWhereInput={
  ...(query?{OR:[{title:ci(query)},{company:ci(query)},{description:ci(query)},{location:ci(query)}]}:{}),
  ...(modality?{modality}:{}),...(source?{source}:{}),
  ...(days>0?{createdAt:{gte:new Date(Date.now()-days*86_400_000)}}:{}),
  // RB-SF-3: por padrão esconde ignoradas e duplicatas; ignored=1 mostra tudo.
  ...(params.get('ignored')==='1'?{}:{ignored:false,duplicateOfId:null}),
 };
 const profile=await db.profile.findFirst({select:{id:true}});
 let ids:string[];
 if(params.get('sort')==='score'&&profile){
  // Com match primeiro (score desc), depois sem match (recentes). Só ids+score em memória.
  const scored=await db.jobMatch.findMany({where:{profileId:profile.id,job:where},orderBy:[{score:'desc'},{job:{createdAt:'desc'}}],select:{jobId:true}});
  ids=scored.slice(skip,skip+take).map(m=>m.jobId);
  if(ids.length<take){const rest=await db.job.findMany({where:{AND:[where,{matches:{none:{profileId:profile.id}}}]},orderBy:{createdAt:'desc'},skip:Math.max(0,skip-scored.length),take:take-ids.length,select:{id:true}});ids=ids.concat(rest.map(j=>j.id))}
 }else ids=(await db.job.findMany({where,orderBy:{createdAt:'desc'},skip,take,select:{id:true}})).map(j=>j.id);
 const [jobs,matches,total,sources]=await Promise.all([
  db.job.findMany({where:{id:{in:ids}}}),
  profile?db.jobMatch.findMany({where:{profileId:profile.id,jobId:{in:ids}},select:{jobId:true,score:true}}):[],
  db.job.count({where}),
  db.job.findMany({distinct:['source'],select:{source:true},orderBy:{source:'asc'}}),
 ]);
 const byId=new Map(jobs.map(j=>[j.id,j]));const scores=new Map(matches.map(m=>[m.jobId,m.score]));
 const items=ids.flatMap(id=>{const job=byId.get(id);return job?[{...job,score:scores.get(id)??null}]:[]});
 return NextResponse.json({items,total,page,pageSize:take,sources:sources.map(s=>s.source)});
}catch(e){return fail(e)}}
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const data=schema.parse(await req.json());const row={...data,fingerprint:fingerprint(data.title,data.company)};const job=await db.job.upsert({where:{url:data.url},create:row,update:row});return NextResponse.json(job,{status:201})}catch(e){return fail(e)}}
export async function PATCH(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {id,ignored}=z.object({id:z.string().min(1),ignored:z.boolean()}).parse(await req.json());
 if(!await db.job.findUnique({where:{id},select:{id:true}}))return NextResponse.json({error:'Vaga não encontrada'},{status:404});
 return NextResponse.json(await db.job.update({where:{id},data:{ignored}}));
}catch(e){return fail(e)}}
