import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';
const input=z.object({searchId:z.string(),status:z.enum(['RUNNING','SUCCESS','FAILED']),found:z.number().int().min(0).optional(),error:z.string().max(1000).optional()});
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const data=input.parse(await req.json());const run=await db.searchRun.create({data:{...data,finishedAt:data.status==='RUNNING'?null:new Date()}});return NextResponse.json(run,{status:201})}catch(e){return fail(e)}}
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.searchRun.findMany({take:50,orderBy:{startedAt:'desc'}}))}catch(e){return fail(e)}}
