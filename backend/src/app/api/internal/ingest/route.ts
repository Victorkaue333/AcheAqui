import {NextRequest,NextResponse} from 'next/server';
import {z} from 'zod';
import {db} from '@/lib/db';
import {guard,fail} from '@/lib/http';
const job=z.object({title:z.string().min(1).max(300),company:z.string().min(1).max(300),description:z.string().min(1),url:z.string().url(),location:z.string().nullable().optional(),modality:z.string().nullable().optional(),salary:z.string().nullable().optional(),source:z.string().min(1),sourceId:z.string().nullable().optional()});
const schema=z.object({searchId:z.string().min(1),jobs:z.array(job).max(100)});
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const input=schema.parse(await req.json());
 const search=await db.search.findUnique({where:{id:input.searchId}});if(!search)return NextResponse.json({error:'Busca não encontrada'},{status:404});
 let created=0,updated=0;
 for(const item of input.jobs){
  const url=new URL(item.url);if(!['http:','https:'].includes(url.protocol))continue;
  url.hash='';const canonical=url.toString();
  const existing=await db.job.findUnique({where:{url:canonical},select:{id:true}});
  await db.job.upsert({where:{url:canonical},create:{...item,url:canonical},update:{...item,url:canonical}});
  existing?updated++:created++;
 }
 return NextResponse.json({created,updated});
}catch(e){return fail(e)}}
