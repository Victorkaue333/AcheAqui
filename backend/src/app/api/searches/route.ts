import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
const schema=z.object({name:z.string().trim().min(1),query:z.string().trim().min(1),location:z.string().optional(),modality:z.enum(['REMOTE','HYBRID','ONSITE']).default('REMOTE'),seniority:z.string().optional(),technologies:z.array(z.string()).default([]),intervalHours:z.number().int().min(1).max(168).default(24),enabled:z.boolean().default(true)});
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.search.findMany({orderBy:{createdAt:'desc'},take:100}))}catch(e){return fail(e)}}
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.search.create({data:schema.parse(await req.json())}),{status:201})}catch(e){return fail(e)}}
export async function DELETE(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const id=new URL(req.url).searchParams.get('id');if(!id)return NextResponse.json({error:'id obrigatório'},{status:400});await db.search.delete({where:{id}});return NextResponse.json({ok:true})}catch(e){return fail(e)}}
export async function PATCH(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const {id,enabled}=z.object({id:z.string().min(1),enabled:z.boolean()}).parse(await req.json());if(!await db.search.findUnique({where:{id},select:{id:true}}))return NextResponse.json({error:'Busca não encontrada'},{status:404});return NextResponse.json(await db.search.update({where:{id},data:{enabled}}))}catch(e){return fail(e)}}
