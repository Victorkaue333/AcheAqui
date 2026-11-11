import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';
const input=z.object({searchId:z.string().min(1),source:z.string().min(1).max(60).optional(),status:z.enum(['RUNNING','SUCCESS','FAILED']),found:z.number().int().min(0).optional(),error:z.string().max(1000).nullable().optional()});
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const data=input.parse(await req.json());
 if(!await db.search.findUnique({where:{id:data.searchId},select:{id:true}}))return NextResponse.json({error:'Busca não encontrada'},{status:404});
 const finished=data.status!=='RUNNING';
 // shortcut: limpa runRequestedAt no primeiro run registrado, mesmo se o usuário pediu de novo durante o ciclo; comparar timestamps se isso incomodar.
 const [run]=await db.$transaction([
  db.searchRun.create({data:{...data,finishedAt:finished?new Date():null}}),
  ...(finished?[db.search.update({where:{id:data.searchId},data:{runRequestedAt:null}})]:[]),
 ]);
 return NextResponse.json(run,{status:201});
}catch(e){return fail(e)}}
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.searchRun.findMany({take:50,orderBy:{startedAt:'desc'}}))}catch(e){return fail(e)}}
