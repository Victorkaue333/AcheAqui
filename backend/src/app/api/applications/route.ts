import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
// Status do funil de candidatura: docs/spec/spec-driven-development.md §3.7
const STATUS=z.enum(['SAVED','APPLIED','SCREENING','INTERVIEW','OFFER','REJECTED','WITHDRAWN']);
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const raw=new URL(req.url).searchParams.get('status');const status=raw?STATUS.parse(raw):undefined;
 return NextResponse.json(await db.application.findMany({where:status?{status}:{},include:{job:true},orderBy:{createdAt:'desc'},take:200}));
}catch(e){return fail(e)}}
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {jobId}=z.object({jobId:z.string().min(1)}).parse(await req.json());
 const existing=await db.application.findFirst({where:{jobId}});if(existing)return NextResponse.json(existing);
 if(!await db.job.findUnique({where:{id:jobId},select:{id:true}}))return NextResponse.json({error:'Vaga não encontrada'},{status:404});
 return NextResponse.json(await db.application.create({data:{jobId,status:'SAVED'}}),{status:201});
}catch(e){return fail(e)}}
export async function PATCH(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {id,status}=z.object({id:z.string().min(1),status:STATUS}).parse(await req.json());
 if(!await db.application.findUnique({where:{id},select:{id:true}}))return NextResponse.json({error:'Candidatura não encontrada'},{status:404});
 return NextResponse.json(await db.application.update({where:{id},data:{status}}));
}catch(e){return fail(e)}}
export async function DELETE(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const id=new URL(req.url).searchParams.get('id');if(!id)return NextResponse.json({error:'id obrigatório'},{status:400});
 await db.application.deleteMany({where:{id}});return NextResponse.json({ok:true});
}catch(e){return fail(e)}}
