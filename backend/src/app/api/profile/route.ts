import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
const schema=z.object({name:z.string().trim().min(1),email:z.union([z.string().email(),z.literal('')]).optional(),headline:z.string().optional(),location:z.string().optional(),bio:z.string().optional(),skills:z.array(z.string()).default([]),resumeText:z.string().optional()});
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.profile.findFirst({orderBy:{createdAt:'asc'}}))}catch(e){return fail(e)}}
export async function PUT(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const data=schema.parse(await req.json());const current=await db.profile.findFirst();const profile=current?await db.profile.update({where:{id:current.id},data:{...data,email:data.email||null}}):await db.profile.create({data:{...data,email:data.email||null}});return NextResponse.json(profile)}catch(e){return fail(e)}}
